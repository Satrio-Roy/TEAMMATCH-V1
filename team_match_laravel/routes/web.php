<?php

use Illuminate\Support\Facades\Route;
use App\Livewire\Student\StudentPortal;
use App\Livewire\Admin\AdminPortal;

// Portal Web Mahasiswa (Default Home)
Route::get('/', StudentPortal::class)->name('student.portal');

// Portal Web Admin (Tata Kelola Ekosistem PJBL)
Route::get('/admin', AdminPortal::class)->name('admin.portal');
