<?php

namespace Tests\Feature;

use App\Models\User;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Hash;
use RuntimeException;
use Tests\Support\TeamMatchSchema;
use Tests\TestCase;

class LegacyBcryptAuthenticationTest extends TestCase
{
    protected function setUp(): void
    {
        parent::setUp();
        TeamMatchSchema::create();
    }

    private function makeLegacyBcryptHash(string $plain, string $prefix = '$2a$'): string
    {
        $standardHash = password_hash($plain, PASSWORD_BCRYPT, ['cost' => 4]);

        return $prefix . substr($standardHash, 4);
    }

    private function createStudentWithRawHash(string $email, string $rawHash): int
    {
        $userId = DB::table('users')->insertGetId([
            'nama' => 'Mahasiswa Legacy Hash',
            'email' => $email,
            'password' => $rawHash,
            'status' => 'aktif',
        ]);

        DB::table('mahasiswa')->insert([
            'id' => $userId,
            'nim' => 'M900',
            'jurusan' => 'Informatika',
            'angkatan' => 2024,
        ]);

        return $userId;
    }

    public function test_student_with_2a_bcrypt_hash_can_login_and_gets_rehashed_to_2y(): void
    {
        $legacyHash = $this->makeLegacyBcryptHash('123456789', '$2a$');
        $userId = $this->createStudentWithRawHash('andi.legacy@gmail.com', $legacyHash);

        $this->post('/login', [
            'email' => 'andi.legacy@gmail.com',
            'password' => '123456789',
        ])->assertRedirect('/');

        $this->assertAuthenticatedAs(User::findOrFail($userId));

        $updatedHash = (string) DB::table('users')->where('id', $userId)->value('password');
        $this->assertStringStartsWith('$2y$', $updatedHash);
        $this->assertTrue(Hash::check('123456789', $updatedHash));
    }

    public function test_student_with_2a_bcrypt_hash_rejects_wrong_password_without_crashing(): void
    {
        $legacyHash = $this->makeLegacyBcryptHash('123456789', '$2a$');
        $this->createStudentWithRawHash('wrong.legacy@gmail.com', $legacyHash);

        $this->from('/login')
            ->post('/login', [
                'email' => 'wrong.legacy@gmail.com',
                'password' => 'salah-password',
            ])
            ->assertRedirect('/login')
            ->assertSessionHasErrors('email');

        $this->assertGuest();
    }

    public function test_2b_bcrypt_hash_is_also_accepted_by_hash_check(): void
    {
        $legacy2bHash = $this->makeLegacyBcryptHash('rahasia123', '$2b$');

        $this->assertTrue(Hash::check('rahasia123', $legacy2bHash));
        $this->assertFalse(Hash::check('bukan-rahasia', $legacy2bHash));
    }

    public function test_non_bcrypt_hash_still_throws_runtime_exception(): void
    {
        $this->expectException(RuntimeException::class);

        Hash::check('123456789', md5('123456789'));
    }
}
