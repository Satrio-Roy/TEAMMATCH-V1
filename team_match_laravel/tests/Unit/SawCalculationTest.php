<?php

namespace Tests\Unit;

use Tests\TestCase;
use App\Models\Project;
use App\Models\Student;
use App\Services\SawCalculationService;
use Illuminate\Support\Facades\DB;
use Tests\Support\TeamMatchSchema;

class SawCalculationTest extends TestCase
{
    protected function setUp(): void
    {
        parent::setUp();
        TeamMatchSchema::create();
    }

    public function test_saw_calculation_ranks_candidates_deterministically(): void
    {
        $ownerId = DB::table('users')->insertGetId([
            'nama' => 'Pemilik Proyek',
            'email' => 'owner@example.test',
            'password' => 'password',
        ]);
        $categoryId = DB::table('kategori')->insertGetId(['nama_kategori' => 'Teknologi']);
        $projectId = DB::table('proyek')->insertGetId([
            'pembuat_id' => $ownerId,
            'kategori_id' => $categoryId,
            'nama_proyek' => 'Aplikasi Kampus',
            'deskripsi' => 'Proyek pengujian',
            'status' => 'aktif',
        ]);
        DB::table('kriteria_anggota')->insert([
            'proyek_id' => $projectId,
            'keahlian' => 'PHP',
            'jumlah_anggota' => 1,
        ]);
        DB::table('kriteria_anggota')->insert([
            'proyek_id' => $projectId,
            'keahlian' => 'SQL',
            'jumlah_anggota' => 1,
        ]);
        $project = Project::findOrFail($projectId);

        $matchingUserId = DB::table('users')->insertGetId([
            'nama' => 'Mahasiswa Cocok',
            'email' => 'matching@example.test',
            'password' => 'password',
        ]);
        DB::table('mahasiswa')->insert([
            'id' => $matchingUserId,
            'nim' => 'M001',
            'jurusan' => 'Informatika',
            'angkatan' => 2024,
        ]);
        DB::table('profil')->insert([
            'user_id' => $matchingUserId,
            'keahlian' => 'PHP, SQL',
        ]);

        $otherUserId = DB::table('users')->insertGetId([
            'nama' => 'Mahasiswa Lain',
            'email' => 'other@example.test',
            'password' => 'password',
        ]);
        DB::table('mahasiswa')->insert([
            'id' => $otherUserId,
            'nim' => 'M002',
            'jurusan' => 'Informatika',
            'angkatan' => 2024,
        ]);
        DB::table('profil')->insert([
            'user_id' => $otherUserId,
            'keahlian' => 'Desain',
        ]);

        $students = Student::query()->get();

        $ranks = SawCalculationService::rankCandidates($students, $project);

        $this->assertCount(2, $ranks);
        $this->assertArrayHasKey('score', $ranks[0]);
        $this->assertArrayHasKey('matchPercentage', $ranks[0]);
        $this->assertSame($matchingUserId, $ranks[0]['student']->id);
        $this->assertGreaterThanOrEqual($ranks[1]['score'], $ranks[0]['score']);
    }
}
