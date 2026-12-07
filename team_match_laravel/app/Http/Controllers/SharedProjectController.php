<?php

namespace App\Http\Controllers;

use App\Models\Project;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Response;
use Illuminate\View\View;

class SharedProjectController extends Controller
{
    public const DEFAULT_ANDROID_SHA256 = 'A8:BA:7B:B5:24:13:7A:30:20:E2:78:C9:91:97:AA:AC:13:BA:48:59:65:9A:55:39:F1:B5:87:1A:BE:23:BA:3D';

    public function assetLinks(): JsonResponse
    {
        $extra = array_filter(array_map('trim', explode(',', (string) env('ANDROID_APP_SHA256', ''))));
        $fingerprints = array_values(array_unique(array_merge([self::DEFAULT_ANDROID_SHA256], $extra)));

        return response()->json([
            [
                'relation' => ['delegate_permission/common.handle_all_urls'],
                'target' => [
                    'namespace' => 'android_app',
                    'package_name' => 'com.teammatch.team_match_mobile',
                    'sha256_cert_fingerprints' => $fingerprints,
                ],
            ],
        ]);
    }

    public function launchMobileApp(string $project): View
    {
        $proj = ctype_digit($project)
            ? Project::with(['category'])->find((int) $project)
            : null;

        $appSchemeUrl = 'teammatch://proyek/' . rawurlencode($project);
        $fallbackDownloadUrl = url('/download-aplikasi');
        $androidIntentUrl = 'intent://proyek/' . rawurlencode($project)
            . '#Intent;scheme=teammatch;package=com.teammatch.team_match_mobile;S.browser_fallback_url='
            . rawurlencode($fallbackDownloadUrl)
            . ';end';

        return view('projects.mobile-app-launch', [
            'project' => $proj,
            'projectId' => $project,
            'appSchemeUrl' => $appSchemeUrl,
            'androidIntentUrl' => $androidIntentUrl,
            'downloadUrl' => $fallbackDownloadUrl,
        ]);
    }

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
