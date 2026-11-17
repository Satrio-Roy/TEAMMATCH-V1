<?php

namespace App\Livewire\Mahasiswa;

use App\Models\PortfolioVerification;
use Livewire\Component;

class Profile extends Component
{
    public bool $showSubmitModal = false;
    public string $portTitle = '';
    public string $portLink = '';
    public string $portDescription = '';
    public string $portFileUrl = '';
    public string $flashMessage = '';

    public function mount()
    {
        $verif = auth()->user()->portfolioVerification;
        if ($verif) {
            $this->portTitle = $verif->title ?? '';
            $this->portLink = $verif->link ?? '';
            $this->portDescription = $verif->description ?? '';
            $this->portFileUrl = $verif->file_url ?? '';
        }
    }

    public function openSubmitModal()
    {
        $this->showSubmitModal = true;
    }

    public function closeSubmitModal()
    {
        $this->showSubmitModal = false;
    }

    public function submitPortfolio()
    {
        $this->validate([
            'portTitle' => 'required|min:5',
            'portLink' => 'required|url',
            'portDescription' => 'required|min:10',
        ]);

        $user = auth()->user();
        $verif = PortfolioVerification::updateOrCreate(
            ['user_id' => $user->id],
            [
                'status' => 'pending',
                'title' => $this->portTitle,
                'link' => $this->portLink,
                'description' => $this->portDescription,
                'file_url' => $this->portFileUrl ?: 'https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?w=800',
                'submitted_at' => now(),
            ]
        );

        $this->showSubmitModal = false;
        $this->flashMessage = 'Portofolio berhasil diajukan dan sedang menunggu verifikasi Dosen/Admin!';
    }

    public function render()
    {
        $user = auth()->user();
        $profile = $user->studentProfile;
        $verif = $user->portfolioVerification;

        return view('livewire.mahasiswa.profile', [
            'user' => $user,
            'profile' => $profile,
            'verif' => $verif,
        ])->layout('layouts.app', ['headerTitle' => 'Profil & Portofolio Mahasiswa']);
    }
}
