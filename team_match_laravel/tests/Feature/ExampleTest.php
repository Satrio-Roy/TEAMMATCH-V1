<?php

namespace Tests\Feature;

use Illuminate\Foundation\Testing\RefreshDatabase;
use Database\Seeders\DatabaseSeeder;
use Tests\TestCase;

class ExampleTest extends TestCase
{
    use RefreshDatabase;

    protected function setUp(): void
    {
        parent::setUp();
        $this->seed(DatabaseSeeder::class);
    }

    public function test_student_portal_returns_successful_response(): void
    {
        $response = $this->get('/');
        $response->assertStatus(200);
        $response->assertSee('Selamat Datang');
        $response->assertSee('Pusat Informasi Lomba');
    }

    public function test_admin_portal_returns_successful_response(): void
    {
        $response = $this->get('/admin');
        $response->assertStatus(200);
        $response->assertSee('Portal Tata Kelola');
        $response->assertSee('Pusat Kendali Moderasi');
    }
}
