<?php

namespace Tests\Feature;

use App\Models\User;
use Tests\TestCase;
use Tests\Support\TeamMatchSchema;

class ExampleTest extends TestCase
{
    protected function setUp(): void
    {
        parent::setUp();
        TeamMatchSchema::create();
    }

    public function test_student_portal_redirects_guests_to_login(): void
    {
        $this->get('/')->assertRedirect(route('login'));
    }

    public function test_student_portal_returns_successful_response_after_login(): void
    {
        $userId = TeamMatchSchema::createStudentUser();

        $this->actingAs(User::findOrFail($userId))
            ->get('/')
            ->assertOk()
            ->assertSee('Mahasiswa Pengujian');
    }

    public function test_admin_portal_returns_successful_response_after_login(): void
    {
        $userId = TeamMatchSchema::createAdminUser();

        $this->actingAs(User::findOrFail($userId))
            ->get('/admin')
            ->assertOk()
            ->assertSee('Portal Tata Kelola');
    }
}
