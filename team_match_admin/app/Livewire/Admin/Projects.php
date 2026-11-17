<?php

namespace App\Livewire\Admin;

use App\Models\Project;
use App\Models\User;
use App\Services\SawCalculationService;
use Livewire\Component;

class Projects extends Component
{
    public $search = '';
    public $statusFilter = 'all';

    public $selectedProject = null;
    public $recommendations = [];
    public $showInterventionModal = false;

    public function openIntervention(int $projectId, SawCalculationService $sawService)
    {
        $this->selectedProject = Project::with('members')->find($projectId);
        if ($this->selectedProject) {
            $this->recommendations = $sawService->calculateForProject($this->selectedProject);
            $this->showInterventionModal = true;
        }
    }

    public function assignStudent(int $userId, string $roleName)
    {
        if ($this->selectedProject && $this->selectedProject->filled_slots < $this->selectedProject->total_slots) {
            $user = User::find($userId);
            if ($user) {
                // Add student to project
                $this->selectedProject->members()->create([
                    'user_id' => $user->id,
                    'student_name' => $user->name,
                    'role_name' => $roleName ?: 'Anggota Tim (Intervensi Dosen)',
                ]);
                $this->selectedProject->increment('filled_slots');

                // Recalculate or close modal
                $this->showInterventionModal = false;
                session()->flash('success', 'Mahasiswa ' . $user->name . ' berhasil dimasukkan ke tim ' . $this->selectedProject->title . '.');
            }
        }
    }

    public function render()
    {
        $query = Project::with('members');

        if (!empty($this->search)) {
            $query->where(function ($q) {
                $q->where('title', 'like', '%' . $this->search . '%')
                  ->orWhere('owner_name', 'like', '%' . $this->search . '%')
                  ->orWhere('category', 'like', '%' . $this->search . '%');
            });
        }

        if ($this->statusFilter !== 'all') {
            $query->where('status', $this->statusFilter);
        }

        $projects = $query->latest()->get();

        return view('livewire.admin.projects', [
            'projects' => $projects,
        ])->layout('layouts.admin', ['headerTitle' => 'Monitoring Tim & Intervensi Rekomendasi SAW']);
    }
}
