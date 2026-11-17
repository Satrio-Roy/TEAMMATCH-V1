<?php

namespace App\Livewire\Auth;

use App\Models\User;
use Illuminate\Support\Facades\Auth;
use Livewire\Component;

class Login extends Component
{
    public string $identifier = 'siti.nurhaliza@student.ac.id';
    public string $password = 'demo12345';
    public string $activeRoleTab = 'mahasiswa';
    public string $errorMessage = '';

    public function mount()
    {
        if (Auth::check()) {
            return redirect()->route('mahasiswa.dashboard');
        }
    }

    public function setRoleTab(string $role)
    {
        $this->activeRoleTab = $role;
        $this->errorMessage = '';
        if ($role === 'dosen') {
            $this->errorMessage = 'Portal ini khusus Mahasiswa. Untuk Dosen/Admin, gunakan Portal Admin di team_match_admin.';
        } else {
            $this->identifier = 'siti.nurhaliza@student.ac.id';
            $this->password = 'demo12345';
        }
    }

    public function quickLogin(string $email)
    {
        $user = User::where('email', $email)->first();
        if ($user) {
            if ($user->role !== 'mahasiswa') {
                $this->errorMessage = 'Akun Dosen/Admin harus login melalui Portal Admin (team_match_admin).';
                return;
            }
            Auth::login($user, true);
            return redirect()->route('mahasiswa.dashboard');
        }
    }

    public function submitLogin()
    {
        $this->errorMessage = '';
        $query = trim(strtolower($this->identifier));

        $user = User::where('email', $query)
            ->orWhere('identifier', $query)
            ->orWhere('name', 'like', "%{$query}%")
            ->first();

        if ($user) {
            if ($user->role !== 'mahasiswa') {
                $this->errorMessage = 'Akun Dosen/Admin harus login melalui Portal Admin (team_match_admin).';
                return;
            }
            Auth::login($user, true);
            return redirect()->route('mahasiswa.dashboard');
        }

        $this->errorMessage = 'Pengguna tidak ditemukan. Silakan gunakan tombol demo 1-klik di bawah.';
    }

    public function render()
    {
        return view('livewire.auth.login', [
            'students' => User::where('role', 'mahasiswa')->with('studentProfile')->take(6)->get(),
            'admins' => collect([]),
        ])->layout('layouts.auth', ['title' => 'Masuk ke Portal Mahasiswa - TeamMatch']);
    }
}
