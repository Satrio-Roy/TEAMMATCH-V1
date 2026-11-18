<?php

namespace App\Services;

use App\Models\Student;
use App\Models\Project;
use App\Models\SawWeight;
use Illuminate\Support\Str;

class SawCalculationService
{
    public static function getDefaultCriteria(array $customWeights = []): array
    {
        $storedCriteria = SawWeight::query()->orderBy('id')->get();
        if ($storedCriteria->isNotEmpty()) {
            return $storedCriteria->map(function (SawWeight $criterion) use ($customWeights) {
                $key = self::criterionKey($criterion->nama_kriteria);

                return [
                    'key' => $key,
                    'label' => $criterion->nama_kriteria,
                    'weight' => $customWeights[$key] ?? (float) $criterion->bobot,
                    'type' => strtolower((string) $criterion->jenis) === 'cost' ? 'cost' : 'benefit',
                ];
            })->all();
        }

        $weights = $customWeights ?: [
            'skill_match' => 0.30,
            'interest_match' => 0.20,
            'study_program_match' => 0.15,
            'availability' => 0.15,
            'experience' => 0.10,
            'gpa' => 0.10,
        ];

        return [
            ['key' => 'skill_match', 'label' => 'Kecocokan Keahlian (Skill Match)', 'weight' => $weights['skill_match'] ?? 0.30, 'type' => 'benefit'],
            ['key' => 'interest_match', 'label' => 'Kecocokan Minat / Topik', 'weight' => $weights['interest_match'] ?? 0.20, 'type' => 'benefit'],
            ['key' => 'study_program_match', 'label' => 'Kesesuaian Program Studi', 'weight' => $weights['study_program_match'] ?? 0.15, 'type' => 'benefit'],
            ['key' => 'availability', 'label' => 'Ketersediaan Waktu / Komitmen', 'weight' => $weights['availability'] ?? 0.15, 'type' => 'benefit'],
            ['key' => 'experience', 'label' => 'Pengalaman & Portofolio', 'weight' => $weights['experience'] ?? 0.10, 'type' => 'benefit'],
            ['key' => 'gpa', 'label' => 'Indeks Prestasi Kumulatif (IPK)', 'weight' => $weights['gpa'] ?? 0.10, 'type' => 'benefit'],
        ];
    }

    public static function criterionKey(string $name): string
    {
        $normalized = Str::lower($name);

        return match (true) {
            str_contains($normalized, 'keahlian'), str_contains($normalized, 'skill') => 'skill_match',
            str_contains($normalized, 'minat'), str_contains($normalized, 'interest') => 'interest_match',
            str_contains($normalized, 'prodi'), str_contains($normalized, 'jurusan'), str_contains($normalized, 'program studi') => 'study_program_match',
            str_contains($normalized, 'waktu'), str_contains($normalized, 'komitmen'), str_contains($normalized, 'availability') => 'availability',
            str_contains($normalized, 'pengalaman'), str_contains($normalized, 'portofolio'), str_contains($normalized, 'experience') => 'experience',
            str_contains($normalized, 'ipk'), str_contains($normalized, 'gpa') => 'gpa',
            default => Str::slug($name, '_'),
        };
    }

    public static function computeRawScores(Student $candidate, Project $project): array
    {
        // 1. C1: Skill Match
        $skillScore = 0.0;
        $reqSkills = $project->required_skills ?? [];
        if (empty($reqSkills)) {
            $skillScore = 1.0;
        } else {
            $candidateSkillsLower = array_map(fn($s) => strtolower(trim($s)), $candidate->skills ?? []);
            $matchedCount = 0;
            foreach ($reqSkills as $req) {
                if (in_array(strtolower(trim($req)), $candidateSkillsLower)) {
                    $matchedCount++;
                }
            }
            $skillScore = count($reqSkills) > 0 ? $matchedCount / count($reqSkills) : 0.0;
        }

        // 2. C2: Interest Match
        $interestScore = 0.2;
        $projectKeywords = array_merge(
            [strtolower($project->category)],
            explode(' ', strtolower($project->title))
        );
        foreach ($candidate->interests ?? [] as $interest) {
            $intLower = strtolower($interest);
            foreach ($projectKeywords as $kw) {
                if (!empty($kw) && (str_contains($kw, $intLower) || str_contains($intLower, $kw))) {
                    $interestScore += 0.4;
                    break;
                }
            }
        }
        $interestScore = min(1.0, $interestScore);

        // 3. C3: Study Program Match
        $programScore = 0.3;
        $candidateProgram = strtolower(trim($candidate->prodi));
        $targetProgs = array_map(fn($p) => strtolower(trim($p)), $project->target_programs ?? []);
        if (in_array($candidateProgram, $targetProgs)) {
            $programScore = 1.0;
        }

        // 4. C4: Availability
        $avail = strtolower($candidate->availability ?? 'tersedia');
        $availabilityScore = match ($avail) {
            'tersedia' => 1.0,
            'terbatas' => 0.6,
            'sibuk' => 0.2,
            default => 0.5,
        };

        // 5. C5: Experience
        $experienceScore = min(1.0, 0.2 + (($candidate->project_count ?? 0) * 0.2));

        // 6. C6: GPA
        $gpaScore = min(1.0, max(0.0, ($candidate->gpa ?? 0.0) / 4.0));

        return [
            'skill_match' => $skillScore,
            'interest_match' => $interestScore,
            'study_program_match' => $programScore,
            'availability' => $availabilityScore,
            'experience' => $experienceScore,
            'gpa' => $gpaScore,
        ];
    }

    public static function rankCandidates(iterable $candidates, Project $project, array $customWeights = []): array
    {
        $candidateList = is_array($candidates) ? $candidates : iterator_to_array($candidates);
        if (empty($candidateList)) {
            return [];
        }

        $criteria = self::getDefaultCriteria($customWeights);

        $rawMatrix = [];
        foreach ($candidateList as $candidate) {
            $rawMatrix[$candidate->id] = self::computeRawScores($candidate, $project);
        }

        // Find max & min per criterion
        $maxPerCriterion = [];
        $minPerCriterion = [];

        foreach ($criteria as $crit) {
            $maxVal = 0.0;
            $minVal = INF;

            foreach ($candidateList as $candidate) {
                $val = $rawMatrix[$candidate->id][$crit['key']] ?? 0.0;
                if ($val > $maxVal) $maxVal = $val;
                if ($val < $minVal) $minVal = $val;
            }

            $maxPerCriterion[$crit['key']] = $maxVal == 0 ? 1.0 : $maxVal;
            $minPerCriterion[$crit['key']] = $minVal == INF ? 0.0 : $minVal;
        }

        $results = [];

        foreach ($candidateList as $candidate) {
            $raw = $rawMatrix[$candidate->id];
            $normalized = [];
            $contributions = [];
            $totalScore = 0.0;

            foreach ($criteria as $crit) {
                $x = $raw[$crit['key']] ?? 0.0;
                $r = 0.0;
                if ($crit['type'] === 'benefit') {
                    $max = $maxPerCriterion[$crit['key']];
                    $r = $max > 0 ? $x / $max : 0.0;
                } else {
                    $min = $minPerCriterion[$crit['key']];
                    $r = $x > 0 ? $min / $x : 0.0;
                }

                $normalized[$crit['key']] = $r;
                $weighted = $r * $crit['weight'];
                $contributions[$crit['key']] = $weighted;
                $totalScore += $weighted;
            }

            $matchedSkills = array_values(array_filter($candidate->skills ?? [], function ($skill) use ($project) {
                $reqSkillsLower = array_map(fn($r) => strtolower(trim($r)), $project->required_skills ?? []);
                return in_array(strtolower(trim($skill)), $reqSkillsLower);
            }));

            $results[] = [
                'student' => $candidate,
                'score' => round($totalScore, 4),
                'matchPercentage' => min(100, (int) round($totalScore * 100)),
                'criterionContributions' => $contributions,
                'rawValues' => $raw,
                'normalizedValues' => $normalized,
                'matchedSkills' => $matchedSkills,
            ];
        }

        usort($results, fn($a, $b) => $b['score'] <=> $a['score']);

        return $results;
    }
}
