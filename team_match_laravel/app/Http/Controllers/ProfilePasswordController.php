<?php

namespace App\Http\Controllers;

use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\Hash;
use Illuminate\Validation\ValidationException;

class ProfilePasswordController extends Controller
{
    /**
     * Minimum password length constant.
     */
    public const PASSWORD_MIN_LENGTH = 3;

    /**
     * Change user password.
     */
    public function update(Request $request): JsonResponse
    {
        /** @var \App\Models\User $user */
        $user = Auth::user();

        if (!$user) {
            return response()->json([
                'success' => false,
                'message' => 'Sesi autentikasi tidak valid. Silakan login kembali.',
            ], 401);
        }

        $minLen = self::PASSWORD_MIN_LENGTH;

        $validated = $request->validate([
            'current_password' => ['required', 'string'],
            'new_password' => ['required', 'string', 'min:' . $minLen],
            'new_password_confirmation' => ['required', 'string', 'same:new_password'],
        ], [
            'current_password.required' => 'Kata sandi saat ini wajib diisi.',
            'new_password.required' => 'Kata sandi baru wajib diisi.',
            'new_password.min' => "Kata sandi baru minimal {$minLen} karakter.",
            'new_password_confirmation.required' => 'Konfirmasi kata sandi baru wajib diisi.',
            'new_password_confirmation.same' => 'Konfirmasi kata sandi tidak cocok dengan kata sandi baru.',
        ]);

        // Cek password lama dengan Hash::check
        if (!Hash::check($validated['current_password'], $user->password)) {
            throw ValidationException::withMessages([
                'current_password' => ['Kata sandi saat ini tidak sesuai.'],
            ]);
        }

        // Tolak jika password baru sama dengan password lama
        if (Hash::check($validated['new_password'], $user->password)) {
            throw ValidationException::withMessages([
                'new_password' => ['Kata sandi baru tidak boleh sama dengan kata sandi lama.'],
            ]);
        }

        // Simpan Hash::make(baru) ke database dan pastikan tersimpan
        $user->password = Hash::make($validated['new_password']);
        $user->save();

        // Regenerasi session untuk keamanan
        $request->session()->regenerate();

        return response()->json([
            'success' => true,
            'message' => 'Kata sandi berhasil diperbarui.',
        ]);
    }
}
