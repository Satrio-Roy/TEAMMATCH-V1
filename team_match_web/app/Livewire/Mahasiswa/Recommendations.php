<?php

namespace App\Livewire\Mahasiswa;

use App\Models\Project;
use App\Models\Invitation;
use App\Services\SawCalculationService;
use Livewire\Component;

class Recommendations extends Component
{
    public int $selectedProjectId = 1;
    public string $inviteSuccessMessage = '';

    public function selectProject(int $id)
    {
        $this->selectedProjectId = $id;
        $this->inviteSuccessMessage = '';
    }

    public function inviteCandidate(int $targetUserId, string $candidateName)
    {
        $proj = Project::find($this->selectedProjectId);
        if ($proj) {
            Invitation::create([
                'project_id' => $proj->id,
                'inviter_id' => auth()->id(),
                'invited_user_id' => $targetUserId,
                'role_offered' => 'Anggota Tim Pengembang',
                'message' => 'Halo ' . $candidateName . ', profil dan portofolio Anda sangat cocok dengan kebutuhan proyek kami berdasarkan rekomendasi SPK SAW.',
                'status' => 'pending',
            ]);
            $this->inviteSuccessMessage = 'Undangan berhasil dikirim ke ' . $candidateName . '!';
        }
    }

    public function render(SawCalculationService $sawService)
    {
        $projects = Project::where('status', 'open')->orWhere('status', 'approved')->get();
        $targetProject = Project::find($this->selectedProjectId) ?? $projects->first();

        $rankings = [];
        if ($targetProject) {
            $rankings = $sawService->calculateRankings($targetProject);
        }

        return view('livewire.mahasiswa.recommendations', [
            'projects' => $projects,
            'targetProject' => $targetProject,
            'rankings' => $rankings,
            'weights' => $sawService->getActiveWeights(),
        ])->layout('layouts.app', ['headerTitle' => 'Rekomendasi Rekan Tim (SPK SAW)']);
    }
}
