<?php

namespace Tests\Support;

use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Hash;
use Illuminate\Support\Facades\Schema;

final class TeamMatchSchema
{
    public static function create(): void
    {
        Schema::create('users', function (Blueprint $table): void {
            $table->id();
            $table->string('nama');
            $table->string('email')->unique();
            $table->string('password');
            $table->string('foto_profil')->nullable();
            $table->string('status')->nullable();
        });

        Schema::create('admin', function (Blueprint $table): void {
            $table->id();
            $table->string('nip')->nullable();
        });

        Schema::create('dosen', function (Blueprint $table): void {
            $table->id();
            $table->string('nidn')->nullable();
        });

        Schema::create('mahasiswa', function (Blueprint $table): void {
            $table->unsignedBigInteger('id')->primary();
            $table->string('nim')->nullable();
            $table->string('jurusan')->nullable();
            $table->integer('angkatan')->nullable();
        });

        Schema::create('profil', function (Blueprint $table): void {
            $table->id();
            $table->unsignedBigInteger('user_id');
            $table->text('bio')->nullable();
            $table->text('keahlian')->nullable();
            $table->text('portofolio')->nullable();
            $table->text('pengalaman')->nullable();
        });

        Schema::create('kategori', function (Blueprint $table): void {
            $table->id();
            $table->string('nama_kategori')->nullable();
        });

        Schema::create('proyek', function (Blueprint $table): void {
            $table->id();
            $table->unsignedBigInteger('pembuat_id')->nullable();
            $table->unsignedBigInteger('kategori_id')->nullable();
            $table->string('nama_proyek')->nullable();
            $table->text('deskripsi')->nullable();
            $table->string('status')->nullable();
            $table->timestamp('tanggal_buat')->nullable();
        });

        Schema::create('kriteria_saw', function (Blueprint $table): void {
            $table->id();
            $table->string('nama_kriteria')->nullable();
            $table->decimal('bobot', 8, 4)->nullable();
            $table->string('jenis')->nullable();
        });

        Schema::create('kriteria_anggota', function (Blueprint $table): void {
            $table->id();
            $table->unsignedBigInteger('proyek_id');
            $table->string('keahlian')->nullable();
            $table->integer('jumlah_anggota')->nullable();
        });

        Schema::create('project_criteria', function (Blueprint $table): void {
            $table->id();
            $table->unsignedBigInteger('proyek_id');
            $table->unsignedBigInteger('kriteria_id');
            $table->decimal('bobot', 8, 4)->nullable();
        });

        Schema::create('tim', function (Blueprint $table): void {
            $table->id();
            $table->unsignedBigInteger('proyek_id');
            $table->string('nama_tim')->nullable();
            $table->text('deskripsi')->nullable();
            $table->integer('jumlah_anggota')->nullable();
            $table->string('status')->nullable();
        });

        Schema::create('hasil_matching', function (Blueprint $table): void {
            $table->id();
            $table->unsignedBigInteger('proyek_id');
            $table->unsignedBigInteger('tim_id');
            $table->decimal('nilai', 8, 4)->nullable();
            $table->integer('peringkat')->nullable();
        });

        Schema::create('rekomendasi_proyek', function (Blueprint $table): void {
            $table->id();
            $table->unsignedBigInteger('proyek_id');
            $table->unsignedBigInteger('user_id');
            $table->text('alasan')->nullable();
        });

        Schema::create('laporan', function (Blueprint $table): void {
            $table->id();
            $table->unsignedBigInteger('user_id')->nullable();
            $table->string('jenis_laporan')->nullable();
            $table->text('deskripsi')->nullable();
            $table->date('tanggal')->nullable();
            $table->string('status')->nullable();
        });

        Schema::create('pengajuan', function (Blueprint $table): void {
            $table->id();
            $table->unsignedBigInteger('user_id');
            $table->unsignedBigInteger('proyek_id');
            $table->string('jenis_pengajuan')->nullable();
            $table->text('deskripsi')->nullable();
            $table->timestamp('tanggal')->nullable();
            $table->string('status')->nullable();
        });

        Schema::create('chat', function (Blueprint $table): void {
            $table->id();
            $table->unsignedBigInteger('pengirim_id');
            $table->unsignedBigInteger('penerima_id');
            $table->text('pesan')->nullable();
            $table->timestamp('waktu')->nullable();
        });

        Schema::create('notifikasi', function (Blueprint $table): void {
            $table->id();
            $table->unsignedBigInteger('user_id');
            $table->text('pesan')->nullable();
            $table->string('tipe')->nullable();
            $table->string('status')->nullable();
            $table->timestamp('waktu')->nullable();
        });
    }

    public static function createStudentUser(string $email = 'student@example.test'): int
    {
        $userId = DB::table('users')->insertGetId([
            'nama' => 'Mahasiswa Pengujian',
            'email' => $email,
            'password' => Hash::make('password'),
            'status' => 'aktif',
        ]);

        DB::table('mahasiswa')->insert([
            'id' => $userId,
            'nim' => 'M001',
            'jurusan' => 'Informatika',
            'angkatan' => 2024,
        ]);

        return $userId;
    }

    public static function createAdminUser(string $email = 'admin@example.test'): int
    {
        $userId = DB::table('users')->insertGetId([
            'nama' => 'Admin Pengujian',
            'email' => $email,
            'password' => Hash::make('password'),
            'status' => 'aktif',
        ]);

        DB::table('admin')->insert([
            'id' => $userId,
            'nip' => 'A001',
        ]);

        return $userId;
    }
}
