<?php

namespace Tests\Feature;

use App\Models\User;
use Illuminate\Support\Facades\Hash;
use Tests\Support\TeamMatchSchema;
use Tests\TestCase;

class ChangePasswordTest extends TestCase
{
    protected function setUp(): void
    {
        parent::setUp();
        TeamMatchSchema::create();
    }

    /**
     * Test 1: Password lama benar + baru valid -> hash di DB berubah, login dengan password baru berhasil, password lama gagal.
     */
    public function test_change_password_successfully_updates_hash_and_allows_login(): void
    {
        $userId = TeamMatchSchema::createStudentUser([
            'email' => 'andi_test@kampus.ac.id',
            'password' => Hash::make('123456789'),
        ]);

        $user = User::findOrFail($userId);
        $oldHash = $user->password;

        // Login sebagai user
        $this->actingAs($user);

        // Ganti password dari 123456789 menjadi 123
        $response = $this->postJson('/profil/ganti-password', [
            'current_password' => '123456789',
            'new_password' => '123',
            'new_password_confirmation' => '123',
        ]);

        $response->assertOk()
            ->assertJson([
                'success' => true,
                'message' => 'Kata sandi berhasil diperbarui.',
            ]);

        // Pastikan hash di database berubah
        $user->refresh();
        $this->assertNotEquals($oldHash, $user->password);
        $this->assertTrue(Hash::check('123', $user->password));
        $this->assertFalse(Hash::check('123456789', $user->password));

        // Logout dan tes login kembali
        $this->post('/logout');
        $this->assertGuest();

        // Login dengan password lama (123456789) harus gagal
        $loginOld = $this->from('/login')->post('/login', [
            'email' => 'andi_test@kampus.ac.id',
            'password' => '123456789',
        ]);
        $loginOld->assertRedirect('/login')
            ->assertSessionHasErrors('email');
        $this->assertGuest();

        // Login dengan password baru (123) harus berhasil
        $loginNew = $this->post('/login', [
            'email' => 'andi_test@kampus.ac.id',
            'password' => '123',
        ]);
        $loginNew->assertRedirect(route('student.portal'));
        $this->assertAuthenticatedAs($user);
    }

    /**
     * Test 2: Password lama salah, konfirmasi tidak cocok, atau baru sama dengan lama -> ditolak, DB tidak berubah.
     */
    public function test_change_password_fails_with_invalid_inputs_and_keeps_hash_unchanged(): void
    {
        $userId = TeamMatchSchema::createStudentUser([
            'email' => 'test_invalid@kampus.ac.id',
            'password' => Hash::make('123456789'),
        ]);

        $user = User::findOrFail($userId);
        $initialHash = $user->password;

        $this->actingAs($user);

        // Kasus A: Password lama salah
        $resWrongCurrent = $this->postJson('/profil/ganti-password', [
            'current_password' => 'wrongpassword',
            'new_password' => 'new123',
            'new_password_confirmation' => 'new123',
        ]);
        $resWrongCurrent->assertStatus(422)
            ->assertJsonValidationErrors(['current_password']);

        // Kasus B: Konfirmasi password tidak cocok
        $resMismatch = $this->postJson('/profil/ganti-password', [
            'current_password' => '123456789',
            'new_password' => 'new123',
            'new_password_confirmation' => 'different123',
        ]);
        $resMismatch->assertStatus(422)
            ->assertJsonValidationErrors(['new_password_confirmation']);

        // Kasus C: Password baru sama dengan password lama
        $resSame = $this->postJson('/profil/ganti-password', [
            'current_password' => '123456789',
            'new_password' => '123456789',
            'new_password_confirmation' => '123456789',
        ]);
        $resSame->assertStatus(422)
            ->assertJsonValidationErrors(['new_password']);

        // Kasus D: Password baru kurang dari PASSWORD_MIN_LENGTH (misal 2 karakter)
        $resTooShort = $this->postJson('/profil/ganti-password', [
            'current_password' => '123456789',
            'new_password' => '12',
            'new_password_confirmation' => '12',
        ]);
        $resTooShort->assertStatus(422)
            ->assertJsonValidationErrors(['new_password']);

        // Pastikan hash di database sama sekali tidak berubah
        $user->refresh();
        $this->assertEquals($initialHash, $user->password);
    }

    /**
     * Test 3: User A tidak bisa mengubah password user B.
     */
    public function test_user_cannot_change_another_user_password(): void
    {
        $userAId = TeamMatchSchema::createStudentUser([
            'email' => 'user_a@kampus.ac.id',
            'password' => Hash::make('passwordA'),
        ]);
        $userBId = TeamMatchSchema::createStudentUser([
            'email' => 'user_b@kampus.ac.id',
            'password' => Hash::make('passwordB'),
        ]);

        $userA = User::findOrFail($userAId);
        $userB = User::findOrFail($userBId);
        $hashBBefore = $userB->password;

        // Login sebagai User A
        $this->actingAs($userA);

        // Kirim request ganti password (meskipun mencoba mengirim id / email User B di payload)
        $response = $this->postJson('/profil/ganti-password', [
            'user_id' => $userBId,
            'email' => 'user_b@kampus.ac.id',
            'current_password' => 'passwordA',
            'new_password' => 'hacked123',
            'new_password_confirmation' => 'hacked123',
        ]);

        $response->assertOk();

        // Pastikan password User A yang berubah ke hacked123
        $userA->refresh();
        $this->assertTrue(Hash::check('hacked123', $userA->password));

        // Pastikan password User B TETAP UTUH dan tidak tersentuh sama sekali
        $userB->refresh();
        $this->assertEquals($hashBBefore, $userB->password);
        $this->assertTrue(Hash::check('passwordB', $userB->password));
        $this->assertFalse(Hash::check('hacked123', $userB->password));
    }
}
