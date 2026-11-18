<?php

use Illuminate\Support\Facades\Route;
use App\Livewire\Student\StudentPortal;
use App\Livewire\Admin\AdminPortal;

// Portal Web Mahasiswa (Default Home)
Route::get('/', StudentPortal::class)->name('student.portal');

// Portal Web Admin (Tata Kelola Ekosistem PJBL)
Route::get('/admin', AdminPortal::class)->name('admin.portal');

// Route Aliases & Fallbacks to prevent RouteNotFoundException
Route::get('/dashboard', function () {
    return redirect()->route('admin.portal');
})->name('admin.dashboard');

Route::get('/mahasiswa/dashboard', function () {
    return redirect()->route('student.portal');
})->name('mahasiswa.dashboard');

Route::get('/mahasiswa', function () {
    return redirect()->route('student.portal');
})->name('mahasiswa');

Route::get('/login', function () {
    return redirect()->route('student.portal');
})->name('login');

Route::get('/register', function () {
    return redirect()->route('student.portal');
})->name('register');

