<?php

namespace App\Services;

use App\Models\User;
use App\Http\Requests\RegisterRequest;
use App\Http\Requests\LoginRequest;
use Illuminate\Support\Facades\Hash;
use Illuminate\Validation\ValidationException;

class AuthService
{
    /**
     * Register a new user and return an API token.
     *
     * @return array{user: User, token: string}
     * @throws \Exception
     */
    public function register(RegisterRequest $request): array
    {
        $user = User::create([
            'name'     => $request->name,
            'email'    => $request->email,
            'password' => $request->password, // Cast 'hashed' handles bcrypt
            'role'     => $request->role ?? 'buyer',
        ]);

        $token = $user->createToken('auth_token')->plainTextToken;

        return compact('user', 'token');
    }

    /**
     * Authenticate an existing user and return an API token.
     *
     * @return array{user: User, token: string}
     * @throws ValidationException
     */
    public function login(LoginRequest $request): array
    {
        $user = User::where('email', $request->email)->first();

        // Verify credentials
        if (! $user || ! Hash::check($request->password, $user->password)) {
            throw ValidationException::withMessages([
                'email' => ['The provided credentials are incorrect.'],
            ]);
        }

        // Ensure account is active
        if (! $user->is_active) {
            throw ValidationException::withMessages([
                'email' => ['This account has been deactivated.'],
            ]);
        }

        // Revoke old tokens to keep sessions clean (optional: remove for multi-device support)
        $user->tokens()->delete();

        $token = $user->createToken('auth_token')->plainTextToken;

        return compact('user', 'token');
    }

    /**
     * Revoke the current user's active API token (logout).
     */
    public function logout(User $user): void
    {
        $user->currentAccessToken()?->delete();
    }
}
