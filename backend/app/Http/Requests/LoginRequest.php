<?php

namespace App\Http\Requests;

use Illuminate\Foundation\Http\FormRequest;

class LoginRequest extends FormRequest
{
    /**
     * Any unauthenticated user may attempt login.
     */
    public function authorize(): bool
    {
        return true;
    }

    /**
     * Validation rules for login credentials.
     */
    public function rules(): array
    {
        return [
            'email'    => ['required', 'email'],
            'password' => ['required', 'string'],
        ];
    }

    /**
     * Human-readable error messages.
     */
    public function messages(): array
    {
        return [
            'email.required'    => 'An email address is required to log in.',
            'password.required' => 'A password is required to log in.',
        ];
    }
}
