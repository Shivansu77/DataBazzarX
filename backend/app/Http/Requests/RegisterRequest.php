<?php

namespace App\Http\Requests;

use Illuminate\Foundation\Http\FormRequest;

class RegisterRequest extends FormRequest
{
    /**
     * Any authenticated user may attempt registration.
     */
    public function authorize(): bool
    {
        return true;
    }

    /**
     * Validation rules for new user registration.
     */
    public function rules(): array
    {
        return [
            'name'     => ['required', 'string', 'min:2', 'max:100'],
            'email'    => ['required', 'email', 'unique:users,email'],
            'password' => ['required', 'string', 'min:8', 'confirmed'],
            'role'     => ['sometimes', 'in:buyer,seller'],
        ];
    }

    /**
     * Human-readable error messages.
     */
    public function messages(): array
    {
        return [
            'name.required'      => 'Your full name is required.',
            'email.unique'       => 'This email address is already registered.',
            'password.min'       => 'Password must be at least 8 characters long.',
            'password.confirmed' => 'Password confirmation does not match.',
        ];
    }
}
