<?php

use Illuminate\Support\Facades\Route;
use Illuminate\Support\Facades\Auth;

use App\Livewire\Auth\Login;
use App\Livewire\Admin\Dashboard;
use App\Livewire\Admin\Notifications;
use App\Livewire\Admin\Projects;
use App\Livewire\Admin\Students;
use App\Livewire\Admin\SawConfig;

// Root redirect
Route::get('/', function () {
    if (Auth::check()) {
        return redirect()->route('admin.dashboard');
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

// Admin & Dosen Pembina Portal Routes
Route::middleware(['auth', 'role:dosen_admin'])->group(function () {
    Route::get('/dashboard', Dashboard::class)->name('admin.dashboard');
    Route::get('/notifications', Notifications::class)->name('admin.notifications');
    Route::get('/projects', Projects::class)->name('admin.projects');
    Route::get('/students', Students::class)->name('admin.students');
    Route::get('/saw-config', SawConfig::class)->name('admin.saw-config');
});
