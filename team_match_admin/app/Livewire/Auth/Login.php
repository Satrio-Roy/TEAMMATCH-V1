<?php

namespace App\Livewire\Auth;

use App\Models\User;
use Illuminate\Support\Facades\Auth;
use Livewire\Component;

class Login extends Component
{
    public string $identifier = 'hendra@dosen.ac.id';
    public string $password = 'admin12345';
    public string $activeRoleTab = 'dosen';
    public string $errorMessage = '';

    public function mount()
    {
        if (Auth::check()) {
            return redirect()->route('admin.dashboard');
        }
    }

    public function setRoleTab(string $role)
    {
        $this->activeRoleTab = $role;
        $this->errorMessage = '';
        if ($role === 'mahasiswa') {
            $this->errorMessage = 'Portal ini khusus Dosen & Admin PJBL. Untuk Mahasiswa, gunakan Portal Mahasiswa di team_match_web.';
        } else {
            $this->identifier = 'hendra@dosen.ac.id';
            $this->password = 'admin12345';
        }
    }

    public function quickLogin(string $email)
    {
        $user = User::where('email', $email)->first();
        if ($user) {
            if ($user->role !== 'dosen_admin') {
                $this->errorMessage = 'Akun Mahasiswa harus login melalui Portal Mahasiswa (team_match_web).';
                return;
            }
            Auth::login($user, true);
            return redirect()->route('admin.dashboard');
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
            if ($user->role !== 'dosen_admin') {
                $this->errorMessage = 'Akun Mahasiswa harus login melalui Portal Mahasiswa (team_match_web).';
                return;
            }
            Auth::login($user, true);
            return redirect()->route('admin.dashboard');
        }

        $this->errorMessage = 'Akun Dosen tidak ditemukan. Silakan gunakan tombol demo 1-klik di bawah.';
    }

    public function render()
    {
        return view('livewire.auth.login', [
            'students' => collect([]),
            'admins' => User::where('role', 'dosen_admin')->get(),
        ])->layout('layouts.auth', ['title' => 'Masuk ke Portal Admin & Dosen PJBL - TeamMatch']);
    }
}
