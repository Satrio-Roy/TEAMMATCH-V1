<?php

namespace App\Http\Controllers;

use App\Models\Project;
use Illuminate\Http\Response;
use Illuminate\View\View;

class SharedProjectController extends Controller
{
    public function show(int $project): View|Response
    {
        $proj = Project::with(['owner.student', 'category', 'memberCriteria', 'members'])
            ->withCount([
                'joinRequests as filled_slots_count' => fn ($q) => $q->whereIn('status', ['diterima', 'accepted']),
            ])
            ->find($project);

        $rawStatus = $proj ? strtolower((string) $proj->getRawOriginal('status')) : '';

        if (!$proj || in_array($rawStatus, ['ditolak', 'rejected'], true)) {
            return response()->view('projects.share-not-found', [], 404);
        }

        $shareUrl = route('projects.share', ['project' => $proj->id]);
        $portalUrl = url('/?activeTab=discovery&project=' . $proj->id);
        $shareMessage = self::buildShareMessage($proj, $shareUrl);

        return view('projects.share', [
            'project' => $proj,
            'shareUrl' => $shareUrl,
            'portalUrl' => $portalUrl,
            'shareMessage' => $shareMessage,
        ]);
    }

    public static function buildShareMessage(Project $project, string $shareUrl): string
    {
        $category = $project->category ?: 'Kolaborasi Proyek';
        $remaining = max(0, (int) $project->member_slots - (int) $project->filled_slots);
        $slotInfo = $remaining > 0
            ? "Sisa {$remaining} dari {$project->member_slots} slot"
            : 'Kuota penuh';
        $skills = !empty($project->required_skills)
            ? implode(', ', $project->required_skills)
            : 'Terbuka untuk berbagai keahlian';
        $deadline = $project->deadline ?: 'Fleksibel';

        return implode("\n", [
            "Lowongan Proyek TeamMatch: {$project->title}",
            "Kategori: {$category} ({$slotInfo})",
            "Keahlian dibutuhkan: {$skills}",
            "Batas pendaftaran: {$deadline}",
            "Lihat detail & ajukan bergabung: {$shareUrl}",
        ]);
    }
}
