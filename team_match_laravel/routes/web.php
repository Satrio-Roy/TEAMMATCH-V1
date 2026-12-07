<?php

use Illuminate\Support\Facades\Route;
use App\Livewire\Student\StudentPortal;
use App\Livewire\Admin\AdminPortal;
use App\Http\Controllers\Auth\AuthenticatedSessionController;

Route::get('/login', [AuthenticatedSessionController::class, 'create'])->name('login');
Route::post('/login', [AuthenticatedSessionController::class, 'store'])->middleware('throttle:5,1');
Route::post('/logout', [AuthenticatedSessionController::class, 'destroy'])
    ->middleware('auth')
    ->name('logout');

Route::get('/', StudentPortal::class)
    ->middleware(['auth', 'portal:student'])
    ->name('student.portal');

Route::get('/admin', AdminPortal::class)
    ->middleware(['auth', 'portal:admin'])
    ->name('admin.portal');

Route::middleware(['auth'])->group(function (): void {
    Route::post('/profil/ganti-password', [\App\Http\Controllers\ProfilePasswordController::class, 'update'])
        ->middleware('throttle:5,1')
        ->name('profile.change-password');

    Route::get('/dashboard', fn () => redirect()->route('admin.portal'))
        ->middleware('portal:admin')
        ->name('admin.dashboard');

    Route::get('/mahasiswa/dashboard', fn () => redirect()->route('student.portal'))
        ->middleware('portal:student')
        ->name('mahasiswa.dashboard');

    Route::get('/mahasiswa', fn () => redirect()->route('student.portal'))
        ->middleware('portal:student')
        ->name('mahasiswa');
});

Route::get('/register', function () {
    return redirect()->route('login');
})->name('register');

Route::get('/proyek/{project}', [\App\Http\Controllers\SharedProjectController::class, 'show'])
    ->whereNumber('project')
    ->name('projects.share');

Route::get('/app/proyek/{project}', [\App\Http\Controllers\SharedProjectController::class, 'launchMobileApp'])
    ->where('project', '[A-Za-z0-9_-]+')
    ->name('projects.mobile-launch');

Route::get('/.well-known/assetlinks.json', [\App\Http\Controllers\SharedProjectController::class, 'assetLinks'])
    ->name('android.assetlinks');

Route::view('/ketentuan-layanan', 'legal.terms')->name('terms');
Route::view('/kebijakan-privasi', 'legal.privacy')->name('privacy');

Route::get('/download-aplikasi', function () {
    $path = public_path('downloads/teammatch-mobile.apk');
    if (!file_exists($path)) {
        abort(404, 'File aplikasi belum tersedia.');
    }

    return response()->download($path, 'TeamMatch-Mobile.apk', [
        'Content-Type' => 'application/vnd.android.package-archive',
        'Cache-Control' => 'no-store, no-cache, must-revalidate, max-age=0',
        'Pragma' => 'no-cache',
        'Expires' => '0',
    ]);
})->name('download.apk');

