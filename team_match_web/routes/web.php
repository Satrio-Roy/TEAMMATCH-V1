<?php

use Illuminate\Support\Facades\Route;
use Illuminate\Support\Facades\Auth;

use App\Livewire\Auth\Login;
use App\Livewire\Mahasiswa\Dashboard;
use App\Livewire\Mahasiswa\Discovery;
use App\Livewire\Mahasiswa\Recommendations;
use App\Livewire\Mahasiswa\Profile;
use App\Livewire\Mahasiswa\MyProjects;
use App\Livewire\Mahasiswa\Competitions;

// Root redirect
Route::get('/', function () {
    if (Auth::check()) {
        return redirect()->route('mahasiswa.dashboard');
    }
    return redirect()->route('login');
});

// Authentication routes
Route::get('/login', Login::class)->name('login')->middleware('guest');

Route::post('/logout', function () {
    Auth::logout();
    request()->session()->invalidate();
    request()->session()->regenerateToken();
    return redirect()->route('login');
})->name('logout')->middleware('auth');

// Mahasiswa Portal Routes
Route::middleware(['auth', 'role:mahasiswa'])->group(function () {
    Route::get('/dashboard', Dashboard::class)->name('mahasiswa.dashboard');
    Route::get('/discovery', Discovery::class)->name('mahasiswa.discovery');
    Route::get('/recommendations', Recommendations::class)->name('mahasiswa.recommendations');
    Route::get('/profile', Profile::class)->name('mahasiswa.profile');
    Route::get('/my-projects', MyProjects::class)->name('mahasiswa.my-projects');
    Route::get('/competitions', Competitions::class)->name('mahasiswa.competitions');
});
