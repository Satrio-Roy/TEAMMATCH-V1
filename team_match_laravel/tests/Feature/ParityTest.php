<?php

namespace Tests\Feature;

use App\Models\User;
use Tests\Support\TeamMatchSchema;
use Tests\TestCase;

class ParityTest extends TestCase
{
    protected function setUp(): void
    {
        parent::setUp();
        TeamMatchSchema::create();
    }

    public function test_all_student_portal_tabs_render_against_the_erd_schema(): void
    {
        $userId = TeamMatchSchema::createStudentUser();
        $this->actingAs(User::findOrFail($userId));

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
            $this->get('/?activeTab=' . $tab)->assertOk();
        }
    }

    public function test_all_admin_portal_tabs_render_against_the_erd_schema(): void
    {
        $userId = TeamMatchSchema::createAdminUser();
        $this->actingAs(User::findOrFail($userId));

        $tabs = [
            'dashboard',
            'projects',
            'students',
            'competitions',
            'saw',
            'reports',
        ];

        foreach ($tabs as $tab) {
            $this->get('/admin?activeTab=' . $tab)->assertOk();
        }
    }
}
