<?php

namespace App\Livewire\Auth;

use App\Models\User;
use Illuminate\Support\Facades\Auth;
use Livewire\Component;

class Login extends Component
{
    public string $identifier = 'siti.nurhaliza@student.ac.id';
    public string $password = 'demo12345';
    public string $activeRoleTab = 'mahasiswa'; // 'mahasiswa' | 'dosen'
    public string $errorMessage = '';

    public function mount()
    {
        if (Auth::check()) {
            if (Auth::user()->role === 'dosen_admin') {
                return redirect()->route('admin.dashboard');
            }
            return redirect()->route('mahasiswa.dashboard');
        }
    }

    public function setRoleTab(string $role)
    {
        $this->activeRoleTab = $role;
        $this->errorMessage = '';
        if ($role === 'dosen') {
            $this->identifier = 'hendra@dosen.ac.id';
            $this->password = 'admin12345';
        } else {
            $this->identifier = 'siti.nurhaliza@student.ac.id';
            $this->password = 'demo12345';
        }
    }

    public function quickLogin(string $email)
    {
        $user = User::where('email', $email)->first();
        if ($user) {
            Auth::login($user, true);
            if ($user->role === 'dosen_admin') {
                return redirect()->route('admin.dashboard');
            }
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
            Auth::login($user, true);
            if ($user->role === 'dosen_admin') {
                return redirect()->route('admin.dashboard');
            }
            return redirect()->route('mahasiswa.dashboard');
        }

        $this->errorMessage = 'Pengguna tidak ditemukan. Silakan gunakan tombol demo 1-klik di bawah.';
    }

    public function render()
    {
        return view('livewire.auth.login', [
            'students' => User::where('role', 'mahasiswa')->with('studentProfile')->take(4)->get(),
            'admins' => User::where('role', 'dosen_admin')->take(2)->get(),
        ])->layout('layouts.auth', ['title' => 'Masuk ke TeamMatch']);
    }
}
