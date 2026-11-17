<?php

namespace App\Livewire\Admin;

use App\Models\User;
use App\Models\Project;
use App\Models\PortfolioVerification;
use App\Models\Competition;
use App\Models\ActivityLog;
use Livewire\Component;

class Dashboard extends Component
{
    public function render()
    {
        $totalStudents = User::where('role', 'mahasiswa')->count();
        $totalProjects = Project::count();
        $pendingPortfolios = PortfolioVerification::where('status', 'pending')->count();
        $totalCompetitions = Competition::count();

        // Urgent teams: recruiting projects where deadline is near (< 14 days) and slots not filled
        $urgentProjects = Project::where('status', 'recruiting')
            ->whereColumn('filled_slots', '<', 'total_slots')
            ->orderBy('deadline', 'asc')
            ->take(5)
            ->get();

        $recentVerifications = PortfolioVerification::with('user.studentProfile')
            ->latest('submitted_at')
            ->take(5)
            ->get();

        return view('livewire.admin.dashboard', [
            'totalStudents' => $totalStudents,
            'totalProjects' => $totalProjects,
            'pendingPortfolios' => $pendingPortfolios,
            'totalCompetitions' => $totalCompetitions,
            'urgentProjects' => $urgentProjects,
            'recentVerifications' => $recentVerifications,
        ])->layout('layouts.admin', ['headerTitle' => 'Dashboard Dosen Pembina & Admin PJBL']);
    }
}
