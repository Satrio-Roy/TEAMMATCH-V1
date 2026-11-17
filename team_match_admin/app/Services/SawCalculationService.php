<?php

namespace App\Services;

use App\Models\Project;
use App\Models\StudentProfile;
use App\Models\SawCriteriaWeight;

class SawCalculationService
{
    /**
     * Compute SPK SAW Rankings for candidates against a given project.
     *
     * @param int|Project $project
     * @param array|null $customWeights
     * @return array
     */
    public function calculateRankings($project, ?array $customWeights = null): array
    {
        if (is_numeric($project)) {
            $project = Project::with('owner')->findOrFail($project);
        }

        $weights = $customWeights ?? $this->getActiveWeights();
        $candidates = StudentProfile::with(['user', 'portfolioVerification'])->get();

        if ($candidates->isEmpty()) {
            return [];
        }

        // 1. Calculate Raw Scores for each candidate
        $rawScores = [];
        $maxValues = [
            'c1' => 0.01,
            'c2' => 0.01,
            'c3' => 0.01,
            'c4' => 0.01,
            'c5' => 0.01,
            'c6' => 0.01,
        ];

        $projectSkills = array_map('strtolower', $project->required_skills ?? []);
        $projectCategory = strtolower($project->category ?? '');
        $projectProdi = strtolower(trim($project->prodi ?? ''));

        foreach ($candidates as $cand) {
            // C1: Skill Match (0.0 - 1.0)
            $candSkills = array_map('strtolower', $cand->skills ?? []);
            $matchedCount = 0;
            if (!empty($projectSkills)) {
                foreach ($candSkills as $cs) {
                    if (in_array($cs, $projectSkills, true)) {
                        $matchedCount++;
                    }
                }
                $c1 = min(1.0, $matchedCount / max(1, count($projectSkills)));
            } else {
                $c1 = 0.5;
            }

            // C2: Interest Match (0.0 - 1.0)
            $candInterests = array_map('strtolower', $cand->interests ?? []);
            $c2 = 0.2;
            foreach ($candInterests as $ci) {
                if (str_contains($ci, $projectCategory) || str_contains($projectCategory, $ci)) {
                    $c2 += 0.5;
                }
            }
            $c2 = min(1.0, $c2);

            // C3: Study Program Match (0.0 - 1.0)
            $candProdi = strtolower(trim($cand->study_program ?? ''));
            $c3 = ($candProdi === $projectProdi) ? 1.0 : 0.6;

            // C4: Availability
            $c4 = match (strtolower($cand->availability ?? '')) {
                'tersedia' => 1.0,
                'terbatas' => 0.6,
                'sibuk' => 0.2,
                default => 0.5,
            };

            // C5: Experience & Verified Portfolio Boost
            $isVerified = ($cand->portfolioVerification && $cand->portfolioVerification->status === 'verified');
            if ($isVerified) {
                $c5 = 1.0; // Full score boost for ACC portfolio
            } else {
                $c5 = min(1.0, 0.2 + ($cand->project_count * 0.16));
            }

            // C6: GPA (Normalized to 4.0)
            $c6 = min(1.0, max(0.0, ($cand->gpa ?? 0) / 4.0));

            // Track max values for benefit normalization
            $maxValues['c1'] = max($maxValues['c1'], $c1);
            $maxValues['c2'] = max($maxValues['c2'], $c2);
            $maxValues['c3'] = max($maxValues['c3'], $c3);
            $maxValues['c4'] = max($maxValues['c4'], $c4);
            $maxValues['c5'] = max($maxValues['c5'], $c5);
            $maxValues['c6'] = max($maxValues['c6'], $c6);

            $rawScores[] = [
                'candidate' => $cand,
                'raw' => compact('c1', 'c2', 'c3', 'c4', 'c5', 'c6'),
            ];
        }

        // 2. Normalization: r_ij = x_ij / max(x_j) & Preference: V_i = sum(w_j * r_ij)
        $ranked = [];
        foreach ($rawScores as $item) {
            $r = [
                'c1' => $item['raw']['c1'] / $maxValues['c1'],
                'c2' => $item['raw']['c2'] / $maxValues['c2'],
                'c3' => $item['raw']['c3'] / $maxValues['c3'],
                'c4' => $item['raw']['c4'] / $maxValues['c4'],
                'c5' => $item['raw']['c5'] / $maxValues['c5'],
                'c6' => $item['raw']['c6'] / $maxValues['c6'],
            ];

            $finalScore = (
                ($r['c1'] * ($weights['skill_match'] ?? 0.30)) +
                ($r['c2'] * ($weights['interest_match'] ?? 0.20)) +
                ($r['c3'] * ($weights['study_program_match'] ?? 0.15)) +
                ($r['c4'] * ($weights['availability'] ?? 0.15)) +
                ($r['c5'] * ($weights['experience'] ?? 0.10)) +
                ($r['c6'] * ($weights['gpa'] ?? 0.10))
            );

            $ranked[] = [
                'candidate' => $item['candidate'],
                'normalized' => $r,
                'raw' => $item['raw'],
                'score' => round($finalScore, 3),
                'scorePercent' => round($finalScore * 100),
            ];
        }

        usort($ranked, fn($a, $b) => $b['score'] <=> $a['score']);
        return $ranked;
    }

    public function getActiveWeights(): array
    {
        $weightModel = SawCriteriaWeight::first();
        if ($weightModel) {
            return [
                'skill_match' => $weightModel->skill_match,
                'interest_match' => $weightModel->interest_match,
                'study_program_match' => $weightModel->study_program_match,
                'availability' => $weightModel->availability,
                'experience' => $weightModel->experience,
                'gpa' => $weightModel->gpa,
            ];
        }

        return [
            'skill_match' => 0.30,
            'interest_match' => 0.20,
            'study_program_match' => 0.15,
            'availability' => 0.15,
            'experience' => 0.10,
            'gpa' => 0.10,
        ];
    }
}
