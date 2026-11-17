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

        $projects = Project::latest()->take(6)->get();
        $competitions = Competition::latest()->take(3)->get();

        return view('livewire.mahasiswa.dashboard', [
            'user' => $user,
            'profile' => $profile,
            'verif' => $verif,
            'projects' => $projects,
            'competitions' => $competitions,
        ])->layout('layouts.app', ['headerTitle' => 'Beranda Mahasiswa']);
    }
}
