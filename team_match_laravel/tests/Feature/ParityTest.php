<?php

namespace Tests\Feature;

use App\Models\Student;
use App\Models\Project;
use App\Models\Competition;
use App\Models\JoinRequest;
use App\Models\ProjectInvitation;
use App\Models\Message;
use App\Livewire\Student\StudentPortal;
use App\Livewire\Admin\AdminPortal;
use Livewire\Livewire;
use Tests\TestCase;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Database\Seeders\DatabaseSeeder;

class ParityTest extends TestCase
{
    use RefreshDatabase;

    protected function setUp(): void
    {
        parent::setUp();
        $this->seed(DatabaseSeeder::class);
    }

    public function test_all_student_portal_tabs_render_successfully(): void
    {
        $tabs = [
            'home',
            'discovery',
            'recommendations',
            'competitions',
            'my-projects',
            'join-requests',
            'invitations',
            'chat',
            'profile',
            'settings',
            'notifications',
        ];

        foreach ($tabs as $tab) {
            $response = $this->get('/?activeTab=' . $tab);
            $response->assertStatus(200);
        }
    }

    public function test_all_admin_portal_tabs_render_successfully(): void
    {
        $tabs = [
            'dashboard',
            'projects',
            'students',
            'competitions',
            'saw',
            'reports',
        ];

        foreach ($tabs as $tab) {
            $response = $this->get('/admin?activeTab=' . $tab);
            $response->assertStatus(200);
        }
    }

    public function test_student_chat_interaction(): void
    {
        Livewire::test(StudentPortal::class)
            ->set('currentStudentId', 'student-1')
            ->set('activeChatPartnerId', 'student-2')
            ->set('messageText', 'Halo Siti, ini pesan pengujian Livewire.')
            ->call('sendMessage');

        $this->assertDatabaseHas('messages', [
            'sender_id' => 'student-1',
            'receiver_id' => 'student-2',
            'body' => 'Halo Siti, ini pesan pengujian Livewire.',
        ]);
    }

    public function test_student_apply_to_project(): void
    {
        Livewire::test(StudentPortal::class)
            ->set('currentStudentId', 'student-4')
            ->set('applyRole', 'UI/UX Designer')
            ->set('applyMessage', 'Saya ingin berkontribusi merancang UI.')
            ->call('submitApply', 'proj-1');

        $this->assertDatabaseHas('join_requests', [
            'project_id' => 'proj-1',
            'student_id' => 'student-4',
            'role_applied' => 'UI/UX Designer',
        ]);
    }

    public function test_student_accept_invitation(): void
    {
        $inv = ProjectInvitation::where('invited_student_id', 'student-1')->where('status', 'pending')->first();
        $this->assertNotNull($inv);

        Livewire::test(StudentPortal::class)
            ->set('currentStudentId', 'student-1')
            ->call('acceptInvitation', $inv->id);

        $inv->refresh();
        $this->assertEquals('accepted', $inv->status);
    }

    public function test_admin_saw_preset_selection(): void
    {
        Livewire::test(AdminPortal::class)
            ->call('setSawPreset', 'teknis')
            ->assertSet('sawWeights.skill_match', 0.40)
            ->assertSet('sawWeights.interest_match', 0.20)
            ->call('saveSawWeights');

        $this->assertDatabaseHas('saw_weights', [
            'is_active' => true,
            'skill_match' => 0.40,
        ]);
    }

    public function test_student_account_switcher(): void
    {
        Livewire::test(StudentPortal::class)
            ->call('switchAccount', 'student-2')
            ->assertSet('currentStudentId', 'student-2');
    }

    public function test_home_tab_renders_quick_action_stadium_pills(): void
    {
        Livewire::test(StudentPortal::class)
            ->set('activeTab', 'home')
            ->assertSee('Buat Proyek')
            ->assertSee('Proyek Saya')
            ->assertSee('Undangan Bergabung')
            ->assertSee('Permintaan Bergabung')
            ->assertSee('Aplikasi Manajemen PJBL & Matching Tim Kampus')
            ->assertSee('UI/UX (1 Org)')
            ->assertSee('Frontend (1 Org)')
            ->assertSee('Backend (1 Org)')
            ->assertSee('Siti Nurhaliza')
            ->assertSee('Batas 2026-12-15');
    }
}
