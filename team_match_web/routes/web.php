<?php

use Illuminate\Support\Facades\Route;
use Illuminate\Support\Facades\Auth;
use Illuminate\Http\Request;

use App\Models\User;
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
        $user = User::where('role', 'mahasiswa')->first();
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
    $user = User::find($id) ?: User::where('role', 'mahasiswa')->first();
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

// Mahasiswa Portal Routes
Route::middleware(['auth'])->group(function () {
    // Primary Mahasiswa routes
    Route::get('/dashboard', Dashboard::class)->name('mahasiswa.dashboard');
    Route::get('/discovery', Discovery::class)->name('mahasiswa.discovery');
    Route::get('/recommendations', Recommendations::class)->name('mahasiswa.recommendations');
    Route::get('/profile', Profile::class)->name('mahasiswa.profile');
    Route::get('/my-projects', MyProjects::class)->name('mahasiswa.my-projects');
    Route::get('/competitions', Competitions::class)->name('mahasiswa.competitions');

    // Direct aliases without prefix
    Route::get('/mahasiswa/dashboard', Dashboard::class)->name('dashboard');
    Route::get('/mahasiswa/discovery', Discovery::class)->name('discovery');
    Route::get('/mahasiswa/recommendations', Recommendations::class)->name('recommendations');
    Route::get('/mahasiswa/profile', Profile::class)->name('profile');
    Route::get('/mahasiswa/my-projects', MyProjects::class)->name('my-projects');
    Route::get('/mahasiswa/competitions', Competitions::class)->name('competitions');

    // Cross-portal bridging routes (redirects to Admin portal at port 8001)
    Route::get('/portal-admin', function () {
        return redirect('http://localhost:8001/dashboard');
    })->name('admin.dashboard');

    Route::get('/portal-admin/notifications', function () {
        return redirect('http://localhost:8001/notifications');
    })->name('admin.notifications');

    Route::get('/portal-admin/projects', function () {
        return redirect('http://localhost:8001/projects');
    })->name('admin.projects');

    Route::get('/portal-admin/students', function () {
        return redirect('http://localhost:8001/students');
    })->name('admin.students');

    Route::get('/portal-admin/saw-config', function () {
        return redirect('http://localhost:8001/saw-config');
    })->name('admin.saw-config');
});
