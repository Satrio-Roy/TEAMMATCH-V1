<?php

namespace App\Livewire\Mahasiswa;

use App\Models\Project;
use App\Models\JoinRequest;
use Livewire\Component;

class Discovery extends Component
{
    public string $search = '';
    public string $selectedCategory = 'all';

    // New Project Modal State
    public bool $showCreateModal = false;
    public string $newTitle = '';
    public string $newDescription = '';
    public string $newCategory = 'IoT & Lingkungan';
    public string $newProdi = 'Teknik Informatika';
    public int $newMemberSlots = 4;
    public string $newDeadline = '2026-12-31';
    public string $newSkills = 'Flutter, Python, UI/UX';

    // Flash Message
    public string $successMessage = '';

    public function openCreateModal()
    {
        $this->showCreateModal = true;
    }

    public function closeCreateModal()
    {
        $this->showCreateModal = false;
    }

    public function createProject()
    {
        $this->validate([
            'newTitle' => 'required|min:5',
            'newDescription' => 'required|min:10',
            'newCategory' => 'required',
            'newDeadline' => 'required|date',
        ]);

        $skillsArray = array_map('trim', explode(',', $this->newSkills));

        $project = Project::create([
            'owner_id' => auth()->id(),
            'owner_name' => auth()->user()->name,
            'title' => $this->newTitle,
            'description' => $this->newDescription,
            'category' => $this->newCategory,
            'prodi' => $this->newProdi,
            'member_slots' => $this->newMemberSlots,
            'filled_slots' => 1,
            'deadline' => $this->newDeadline,
            'status' => 'open',
            'urgency' => 'medium',
            'required_skills' => $skillsArray,
            'target_programs' => [$this->newProdi],
        ]);

        $this->showCreateModal = false;
        $this->reset(['newTitle', 'newDescription', 'newSkills']);
        $this->successMessage = 'Proyek "' . $project->title . '" berhasil dibuat & dipublikasikan!';
    }

    public function applyToProject(int $projectId)
    {
        $proj = Project::find($projectId);
        if ($proj) {
            JoinRequest::create([
                'project_id' => $projectId,
                'user_id' => auth()->id(),
                'role_applied' => 'Anggota Tim Pengembang',
                'message' => 'Saya tertarik bergabung dalam proyek ini dan siap berkontribusi!',
                'status' => 'pending',
            ]);
            $this->successMessage = 'Lamaran berhasil dikirimkan ke ketua tim ' . $proj->owner_name . '!';
        }
    }

    public function render()
    {
        $query = Project::query();

        if ($this->selectedCategory !== 'all') {
            $query->where('category', 'like', "%{$this->selectedCategory}%");
        }

        if ($this->search) {
            $s = strtolower($this->search);
            $query->where(function ($q) use ($s) {
                $q->where('title', 'like', "%{$s}%")
                  ->orWhere('description', 'like', "%{$s}%")
                  ->orWhere('owner_name', 'like', "%{$s}%");
            });
        }

        $projects = $query->latest()->get();

        return view('livewire.mahasiswa.discovery', [
            'projects' => $projects,
        ])->layout('layouts.app', ['headerTitle' => 'Jelajah Proyek Kolaborasi']);
    }
}
