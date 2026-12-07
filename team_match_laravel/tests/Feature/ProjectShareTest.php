<?php

namespace Tests\Feature;

use App\Livewire\Student\StudentPortal;
use App\Models\User;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Schema;
use Livewire\Livewire;
use Tests\Support\TeamMatchSchema;
use Tests\TestCase;

class ProjectShareTest extends TestCase
{
    private int $studentId;
    private int $ownerId;
    private int $projectId;

    protected function setUp(): void
    {
        parent::setUp();
        TeamMatchSchema::create();

        Schema::table('proyek', function (Blueprint $table): void {
            $table->integer('member_slots')->nullable();
            $table->string('jurusan')->nullable();
            $table->string('preset_rekomendasi')->nullable();
            $table->text('poster_url')->nullable();
            $table->string('deadline')->nullable();
        });

        Schema::table('mahasiswa', function (Blueprint $table): void {
            $table->string('ketersediaan')->nullable();
            $table->decimal('ipk', 4, 2)->nullable();
        });

        Schema::table('chat', function (Blueprint $table): void {
            $table->boolean('dibaca')->default(false);
        });

        Schema::create('student_bookmarks', function (Blueprint $table): void {
            $table->id();
            $table->unsignedBigInteger('user_id');
            $table->unsignedBigInteger('proyek_id');
            $table->timestamp('created_at')->nullable();
        });

        $this->studentId = TeamMatchSchema::createStudentUser('pencari@example.test');
        $this->ownerId = TeamMatchSchema::createStudentUser('inisiator@example.test');

        $categoryId = DB::table('kategori')->insertGetId([
            'nama_kategori' => 'IoT & Lingkungan',
        ]);

        $this->projectId = DB::table('proyek')->insertGetId([
            'pembuat_id' => $this->ownerId,
            'kategori_id' => $categoryId,
            'nama_proyek' => 'Smart Farming Sensor IoT',
            'deskripsi' => 'Membangun sistem monitoring kelembapan tanah berbasis IoT.',
            'status' => 'aktif',
            'member_slots' => 4,
            'jurusan' => 'TRPL, TRI',
            'deadline' => '2026-12-30',
            'tanggal_buat' => now(),
        ]);

        DB::table('kriteria_anggota')->insert([
            [
                'proyek_id' => $this->projectId,
                'keahlian' => 'Flutter',
                'jumlah_anggota' => 2,
            ],
            [
                'proyek_id' => $this->projectId,
                'keahlian' => 'IoT',
                'jumlah_anggota' => 2,
            ],
        ]);
    }

    public function test_public_share_page_renders_project_metadata_and_portal_cta(): void
    {
        $response = $this->get('/proyek/' . $this->projectId);

        $response->assertOk();
        $response->assertSee('Smart Farming Sensor IoT');
        $response->assertSee('IoT & Lingkungan');
        $response->assertSee('Flutter (2 Org)');
        $response->assertSee('og:title', false);
        $response->assertSee('?activeTab=discovery&amp;project=' . $this->projectId, false);
        $response->assertSee('Buka & Lamar di TeamMatch', false);
    }

    public function test_public_share_page_returns_404_for_missing_project(): void
    {
        $this->get('/proyek/999999')->assertNotFound();
    }

    public function test_home_recommended_projects_hide_share_button_while_discovery_keeps_it(): void
    {
        $this->actingAs(User::findOrFail($this->studentId));

        $homeResponse = $this->get('/?activeTab=home');
        $homeResponse->assertOk();
        $homeResponse->assertSee('Smart Farming Sensor IoT');
        $homeResponse->assertDontSee('title="Bagikan Lowongan Proyek"', false);

        $discoveryResponse = $this->get('/?activeTab=discovery');
        $discoveryResponse->assertOk();
        $discoveryResponse->assertSee('Smart Farming Sensor IoT');
        $discoveryResponse->assertSee('title="Bagikan Lowongan Proyek"', false);
    }

    public function test_discovery_deep_link_opens_project_detail_modal_with_share_button(): void
    {
        $this->actingAs(User::findOrFail($this->studentId));

        $response = $this->get('/?activeTab=discovery&project=' . $this->projectId);

        $response->assertOk();
        $response->assertSee('Deskripsi & Sasaran Proyek', false);
        $response->assertSee('Smart Farming Sensor IoT');
        $response->assertSee('wire:click="shareProject(\'' . $this->projectId . '\')"', false);
    }

    public function test_livewire_share_project_opens_share_modal_with_real_links(): void
    {
        $this->actingAs(User::findOrFail($this->studentId));

        Livewire::test(StudentPortal::class)
            ->call('shareProject', (string) $this->projectId)
            ->assertSet('shareProjectId', (string) $this->projectId)
            ->assertSee('Bagikan Lowongan Proyek')
            ->assertSee('/proyek/' . $this->projectId, false)
            ->assertSee('Salin Link')
            ->assertSee('Salin Pesan')
            ->assertSee('WhatsApp')
            ->assertSee('Telegram')
            ->call('closeShareModal')
            ->assertSet('shareProjectId', null);
    }

    public function test_android_assetlinks_and_mobile_app_launcher_target_mobile_app_only(): void
    {
        $assetLinks = $this->get('/.well-known/assetlinks.json');
        $assetLinks->assertOk();
        $assetLinks->assertJsonFragment([
            'namespace' => 'android_app',
            'package_name' => 'com.teammatch.team_match_mobile',
        ]);

        $launcher = $this->get('/app/proyek/' . $this->projectId);
        $launcher->assertOk();
        $launcher->assertSee('Smart Farming Sensor IoT');
        $launcher->assertSee('intent://proyek/' . $this->projectId . '#Intent;scheme=teammatch;package=com.teammatch.team_match_mobile;', false);
        $launcher->assertSee('teammatch:\/\/proyek\/' . $this->projectId, false);
        $launcher->assertDontSee('activeTab=discovery', false);
    }
}
