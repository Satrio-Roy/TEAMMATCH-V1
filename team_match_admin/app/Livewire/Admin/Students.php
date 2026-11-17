<?php

namespace App\Livewire\Admin;

use App\Models\User;
use App\Models\PortfolioVerification;
use Livewire\Component;

class Students extends Component
{
    public $search = '';
    public $statusFilter = 'all';

    public $selectedStudent = null;
    public $selectedVerification = null;
    public $showReviewModal = false;
    public $revisionNotes = '';

    public function openReview(int $userId)
    {
        $this->selectedStudent = User::with('studentProfile', 'portfolioVerification')->find($userId);
        $this->selectedVerification = $this->selectedStudent ? $this->selectedStudent->portfolioVerification : null;
        $this->revisionNotes = $this->selectedVerification ? ($this->selectedVerification->rejection_notes ?? '') : '';
        $this->showReviewModal = true;
    }

    public function approveVerification()
    {
        if ($this->selectedVerification) {
            $this->selectedVerification->update([
                'status' => 'verified',
                'verified_by' => auth()->id(),
                'verified_at' => now(),
                'rejection_notes' => null,
            ]);
            $this->showReviewModal = false;
            session()->flash('success', 'Portofolio mahasiswa ' . $this->selectedStudent->name . ' berhasil disetujui (ACC). Skor SAW kriteria C5 telah dimaksimalkan.');
        }
    }

    public function requestRevision()
    {
        $this->validate([
            'revisionNotes' => 'required|min:5',
        ], [
            'revisionNotes.required' => 'Catatan revisi wajib diisi agar mahasiswa tahu bagian apa yang harus diperbaiki.',
        ]);

        if ($this->selectedVerification) {
            $this->selectedVerification->update([
                'status' => 'rejected',
                'verified_by' => auth()->id(),
                'verified_at' => now(),
                'rejection_notes' => $this->revisionNotes,
            ]);
            $this->showReviewModal = false;
            session()->flash('info', 'Catatan perbaikan telah dikirim ke mahasiswa ' . $this->selectedStudent->name . '.');
        }
    }

    public function render()
    {
        $query = User::where('role', 'mahasiswa')->with(['studentProfile', 'portfolioVerification']);

        if (!empty($this->search)) {
            $query->where(function ($q) {
                $q->where('name', 'like', '%' . $this->search . '%')
                  ->orWhere('identifier', 'like', '%' . $this->search . '%')
                  ->orWhere('email', 'like', '%' . $this->search . '%');
            });
        }

        if ($this->statusFilter !== 'all') {
            $query->whereHas('portfolioVerification', function ($q) {
                $q->where('status', $this->statusFilter);
            });
        }

        $students = $query->orderBy('name', 'asc')->get();

        return view('livewire.admin.students', [
            'students' => $students,
        ])->layout('layouts.admin', ['headerTitle' => 'Manajemen Data Mahasiswa & Verifikasi Portofolio']);
    }
}
