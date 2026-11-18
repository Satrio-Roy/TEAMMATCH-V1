<?php

namespace Tests\Feature;

use App\Models\User;
use Tests\Support\TeamMatchSchema;
use Tests\TestCase;

class AuthenticationTest extends TestCase
{
    protected function setUp(): void
    {
        parent::setUp();
        TeamMatchSchema::create();
    }

    public function test_login_page_is_the_first_entry_point(): void
    {
        $this->get('/login')
            ->assertOk()
            ->assertSee('Masuk ke akun Anda')
            ->assertSee('Masukkan email dan password akun')
            ->assertSee('nama@kampus.ac.id')
            ->assertSee('name="email"', false)
            ->assertSee('name="password"', false);

        $this->get('/')->assertRedirect(route('login'));
    }

    public function test_student_is_sent_to_the_student_portal_after_login(): void
    {
        $userId = TeamMatchSchema::createStudentUser();

        $this->post('/login', [
            'email' => 'student@example.test',
            'password' => 'password',
        ])->assertRedirect(route('student.portal'));

        $this->assertAuthenticatedAs(User::findOrFail($userId));
        $this->get('/')->assertOk();
    }

    public function test_admin_is_sent_to_the_admin_portal_after_login(): void
    {
        $userId = TeamMatchSchema::createAdminUser();

        $this->post('/login', [
            'email' => 'admin@example.test',
            'password' => 'password',
        ])->assertRedirect(route('admin.portal'));

        $this->assertAuthenticatedAs(User::findOrFail($userId));
        $this->get('/admin')->assertOk();
        $this->get('/')->assertRedirect(route('admin.portal'));
    }

    public function test_wrong_credentials_do_not_authenticate(): void
    {
        TeamMatchSchema::createStudentUser();

        $this->from('/login')
            ->post('/login', [
                'email' => 'student@example.test',
                'password' => 'wrong-password',
            ])
            ->assertRedirect('/login')
            ->assertSessionHasErrors('email');

        $this->assertGuest();
    }

    public function test_student_nim_is_not_accepted_instead_of_password(): void
    {
        TeamMatchSchema::createStudentUser();

        $this->from('/login')
            ->post('/login', [
                'email' => 'student@example.test',
                'password' => 'M001',
            ])
            ->assertRedirect('/login')
            ->assertSessionHasErrors('email');

        $this->assertGuest();
    }

    public function test_student_cannot_open_admin_portal(): void
    {
        $userId = TeamMatchSchema::createStudentUser();

        $this->actingAs(User::findOrFail($userId))
            ->get('/admin')
            ->assertRedirect(route('student.portal'));
    }

    public function test_logout_ends_the_authenticated_session(): void
    {
        $userId = TeamMatchSchema::createStudentUser();

        $this->actingAs(User::findOrFail($userId))
            ->post('/logout')
            ->assertRedirect(route('login'));

        $this->assertGuest();
        $this->get('/')->assertRedirect(route('login'));
    }
}
