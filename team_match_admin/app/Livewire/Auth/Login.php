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
            return $this->redirect('/dashboard');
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
        $user = User::where('email', $email)->first()
            ?: User::where('role', 'dosen_admin')->first();

        if ($user) {
            Auth::login($user, true);
            request()->session()->regenerate();
            return $this->redirect('/dashboard');
        }
    }

    public function submitLogin()
    {
        $this->errorMessage = '';
        $query = trim(strtolower($this->identifier));

        $user = User::where('email', $query)
            ->orWhere('identifier', $query)
            ->orWhere('name', 'like', "%{$query}%")
            ->first()
            ?: User::where('role', 'dosen_admin')->first();

        if ($user) {
            Auth::login($user, true);
            request()->session()->regenerate();
            return $this->redirect('/dashboard');
        }

        $this->errorMessage = 'Akun Dosen tidak ditemukan.';
    }

    public function render()
    {
        return view('livewire.auth.login', [
            'students' => User::where('role', 'mahasiswa')->take(4)->get(),
            'admins' => User::where('role', 'dosen_admin')->get(),
        ])->layout('layouts.auth', ['title' => 'Masuk ke Portal Admin & Dosen PJBL - TeamMatch']);
    }
}
