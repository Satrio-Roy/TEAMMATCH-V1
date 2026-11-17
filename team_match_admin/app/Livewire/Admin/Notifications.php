<?php

namespace App\Livewire\Admin;

use App\Models\Broadcast;
use Livewire\Component;

class Notifications extends Component
{
    public $title = '';
    public $message = '';
    public $type = 'info';
    public $target_role = 'all';

    protected $rules = [
        'title' => 'required|min:4|max:150',
        'message' => 'required|min:10',
        'type' => 'required|in:info,warning,urgent',
        'target_role' => 'required|in:all,mahasiswa,leader',
    ];

    public function sendBroadcast()
    {
        $this->validate();

        Broadcast::create([
            'title' => $this->title,
            'message' => $this->message,
            'target' => $this->target_role === 'leader' ? 'Ketua Tim Saja' : 'Semua Mahasiswa',
            'priority' => $this->type,
            'sender_name' => auth()->user()->name ?? 'Dr. Hendra, M.T.',
            'read_count' => 0,
        ]);

        $this->reset(['title', 'message', 'type', 'target_role']);
        session()->flash('success', 'Pengumuman siaran berhasil dikirimkan ke seluruh mahasiswa!');
    }

    public function deleteBroadcast(int $id)
    {
        $b = Broadcast::find($id);
        if ($b) {
            $b->delete();
            session()->flash('info', 'Siaran berhasil dihapus.');
        }
    }

    public function render()
    {
        $broadcasts = Broadcast::latest()->get();

        return view('livewire.admin.notifications', [
            'broadcasts' => $broadcasts,
        ])->layout('layouts.admin', ['headerTitle' => 'Siaran Pengumuman & Notifikasi Terpusat']);
    }
}
