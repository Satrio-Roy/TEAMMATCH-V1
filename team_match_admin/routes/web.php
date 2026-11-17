<?php

use Illuminate\Support\Facades\Route;
use Illuminate\Support\Facades\Auth;
use Illuminate\Http\Request;

use App\Models\User;
use App\Livewire\Auth\Login;
use App\Livewire\Admin\Dashboard;
use App\Livewire\Admin\Notifications;
use App\Livewire\Admin\Projects;
use App\Livewire\Admin\Students;
use App\Livewire\Admin\SawConfig;

// Root redirect
Route::get('/', function () {
    if (Auth::check()) {
        return redirect('/dashboard');
    }
    return redirect('/login');
});

// Authentication routes
Route::get('/login', function () {
    if (Auth::check()) {
        return redirect('/dashboard');
    }
    return app(Login::class)();
})->name('login');

Route::get('/register', function () {
    return redirect('/login');
})->name('register');

// Form POST login: langsung redirect ke /dashboard
Route::post('/login', function (Request $request) {
    $identifier = trim($request->input('identifier', ''));
    $user = User::where('email', $identifier)
        ->orWhere('identifier', $identifier)
        ->orWhere('name', 'like', "%{$identifier}%")
        ->first();

    if (!$user) {
        $user = User::where('role', 'dosen_admin')->first();
    }

    if ($user) {
        Auth::login($user, true);
        $request->session()->regenerate();
        return redirect('/dashboard');
    }

    return redirect('/login');
})->name('login.post');

// Direct 1-Click Demo Login Route
Route::get('/demo-login/{id}', function ($id) {
    $user = User::find($id) ?: User::where('role', 'dosen_admin')->first();
    if ($user) {
        Auth::login($user, true);
        request()->session()->regenerate();
        return redirect('/dashboard');
    }
    return redirect('/login');
})->name('demo.login');

// Logout route
Route::match(['get', 'post'], '/logout', function () {
    Auth::logout();
    request()->session()->invalidate();
    request()->session()->regenerateToken();
    return redirect('/login');
})->name('logout');

// Admin & Dosen Pembina Portal Routes
Route::middleware(['auth'])->group(function () {
    // Primary Admin routes
    Route::get('/dashboard', Dashboard::class)->name('admin.dashboard');
    Route::get('/notifications', Notifications::class)->name('admin.notifications');
    Route::get('/projects', Projects::class)->name('admin.projects');
    Route::get('/students', Students::class)->name('admin.students');
    Route::get('/saw-config', SawConfig::class)->name('admin.saw-config');

    // Direct aliases without prefix
    Route::get('/admin/dashboard', Dashboard::class)->name('dashboard');
    Route::get('/admin/notifications', Notifications::class)->name('notifications');
    Route::get('/admin/projects', Projects::class)->name('projects');
    Route::get('/admin/students', Students::class)->name('students');
    Route::get('/admin/saw-config', SawConfig::class)->name('saw-config');

    // Cross-portal bridging routes (redirects to Mahasiswa portal at port 8000)
    Route::get('/portal-mahasiswa', function () {
        return redirect('http://localhost:8000/dashboard');
    })->name('mahasiswa.dashboard');

    Route::get('/portal-mahasiswa/discovery', function () {
        return redirect('http://localhost:8000/discovery');
    })->name('mahasiswa.discovery');

    Route::get('/portal-mahasiswa/recommendations', function () {
        return redirect('http://localhost:8000/recommendations');
    })->name('mahasiswa.recommendations');

    Route::get('/portal-mahasiswa/my-projects', function () {
        return redirect('http://localhost:8000/my-projects');
    })->name('mahasiswa.my-projects');

    Route::get('/portal-mahasiswa/competitions', function () {
        return redirect('http://localhost:8000/competitions');
    })->name('mahasiswa.competitions');

    Route::get('/portal-mahasiswa/profile', function () {
        return redirect('http://localhost:8000/profile');
    })->name('mahasiswa.profile');
});
