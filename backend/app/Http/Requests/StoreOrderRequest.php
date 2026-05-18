<?php

namespace App\Http\Requests;

use Illuminate\Foundation\Http\FormRequest;

class StoreOrderRequest extends FormRequest
{
    /**
     * Only authenticated buyers may place orders.
     */
    public function authorize(): bool
    {
        return true; // Further gate via controller
    }

    /**
     * Validation rules for placing an order.
     */
    public function rules(): array
    {
        return [
            'product_id'        => ['required', 'integer', 'exists:products,id'],
            'payment_method'    => ['required', 'in:card,paypal,crypto,free'],
            'payment_reference' => ['sometimes', 'string', 'max:255'],
            'notes'             => ['sometimes', 'string', 'max:500'],
        ];
    }

    /**
     * Human-readable error messages.
     */
    public function messages(): array
    {
        return [
            'product_id.required'     => 'A product must be selected to place an order.',
            'payment_method.in'       => 'Accepted payment methods: card, paypal, crypto, free.',
        ];
    }
}
