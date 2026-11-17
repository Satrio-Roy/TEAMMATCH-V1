<?php

namespace App\Livewire\Mahasiswa;

use App\Models\Project;
use App\Models\Competition;
use App\Services\SawCalculationService;
use Livewire\Component;

class Dashboard extends Component
{
    public function render(SawCalculationService $sawService)
    {
        $user = auth()->user();
        $profile = $user->studentProfile;
        $verif = $user->portfolioVerification;

        $projects = Project::where('status', 'open')->orWhere('status', 'approved')->latest()->take(3)->get();
        $competitions = Competition::where('status', 'Buka')->latest()->take(3)->get();

        // Calculate SAW top recommendation if any project exists
        $topRecommendations = [];
        $sampleProject = Project::first();
        if ($sampleProject) {
            $topRecommendations = array_slice($sawService->calculateRankings($sampleProject), 0, 3);
        }

        return view('livewire.mahasiswa.dashboard', [
            'user' => $user,
            'profile' => $profile,
            'verif' => $verif,
            'projects' => $projects,
            'competitions' => $competitions,
            'topRecommendations' => $topRecommendations,
        ])->layout('layouts.app', ['headerTitle' => 'Beranda Mahasiswa']);
    }
}
