
<?php

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Route;
use Illuminate\Support\Facades\DB;

// Endpoint untuk mengecek user yang sedang login
Route::get('/user', function (Request $request) {
    return $request->user();
})->middleware('auth:sanctum');

// Endpoint untuk menguji koneksi API
Route::get('/test', function () {
    return response()->json([
        'success' => true,
        'message' => 'Laravel API berhasil terhubung!',
    ]);
});

// Endpoint untuk mengambil data mahasiswa
Route::get('/mahasiswa', function () {
    $mahasiswa = DB::table('mahasiswa as m')
        ->leftJoin('users as u', 'm.id', '=', 'u.id')
        ->select(
            'm.id',
            'm.nim',
            'm.jurusan',
            'm.angkatan',
            'u.nama',
            'u.email'
        )
        ->orderBy('m.id')
        ->get();

    return response()->json([
        'success' => true,
        'data' => $mahasiswa,
    ]);
});

// Endpoint untuk mengambil data proyek
Route::get('/proyek', function () {
    $proyek = DB::table('proyek as p')
        ->leftJoin('users as u', 'p.pembuat_id', '=', 'u.id')
        ->leftJoin('kategori as k', 'p.kategori_id', '=', 'k.id')
        ->select(
            'p.id',
            'p.pembuat_id',
            'p.kategori_id',
            'p.nama_proyek',
            'p.deskripsi',
            'p.status',
            'p.tanggal_buat',
            'u.nama as nama_pembuat',
            'u.email as email_pembuat'
        )
        ->orderByDesc('p.tanggal_buat')
        ->get();

    return response()->json([
        'success' => true,
        'data' => $proyek,
    ]);
});
