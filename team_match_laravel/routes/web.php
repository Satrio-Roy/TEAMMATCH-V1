<?php

use Illuminate\Support\Facades\Route;
use Illuminate\Support\Facades\Auth;

use App\Livewire\Auth\Login;
use App\Livewire\Mahasiswa\Dashboard as MahasiswaDashboard;
use App\Livewire\Mahasiswa\Discovery as MahasiswaDiscovery;
use App\Livewire\Mahasiswa\Recommendations as MahasiswaRecommendations;
use App\Livewire\Mahasiswa\Profile as MahasiswaProfile;
use App\Livewire\Mahasiswa\MyProjects as MahasiswaMyProjects;
use App\Livewire\Mahasiswa\Competitions as MahasiswaCompetitions;

use App\Livewire\Admin\Dashboard as AdminDashboard;
use App\Livewire\Admin\Notifications as AdminNotifications;
use App\Livewire\Admin\Projects as AdminProjects;
use App\Livewire\Admin\Students as AdminStudents;
use App\Livewire\Admin\SawConfig as AdminSawConfig;

// Root redirect
Route::get('/', function () {
    if (Auth::check()) {
        return Auth::user()->role === 'dosen_admin'
            ? redirect()->route('admin.dashboard')
            : redirect()->route('mahasiswa.dashboard');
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
Route::middleware(['auth', 'role:mahasiswa'])
    ->prefix('mahasiswa')
    ->name('mahasiswa.')
    ->group(function () {
        Route::get('/dashboard', MahasiswaDashboard::class)->name('dashboard');
        Route::get('/discovery', MahasiswaDiscovery::class)->name('discovery');
        Route::get('/recommendations', MahasiswaRecommendations::class)->name('recommendations');
        Route::get('/profile', MahasiswaProfile::class)->name('profile');
        Route::get('/my-projects', MahasiswaMyProjects::class)->name('my-projects');
        Route::get('/competitions', MahasiswaCompetitions::class)->name('competitions');
    });

// Admin & Dosen Pembina Portal Routes
Route::middleware(['auth', 'role:dosen_admin'])
    ->prefix('admin')
    ->name('admin.')
    ->group(function () {
        Route::get('/dashboard', AdminDashboard::class)->name('dashboard');
        Route::get('/notifications', AdminNotifications::class)->name('notifications');
        Route::get('/projects', AdminProjects::class)->name('projects');
        Route::get('/students', AdminStudents::class)->name('students');
        Route::get('/saw-config', AdminSawConfig::class)->name('saw-config');
    });
