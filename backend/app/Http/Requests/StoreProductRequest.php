<?php

namespace App\Http\Requests;

use Illuminate\Foundation\Http\FormRequest;

class StoreProductRequest extends FormRequest
{
    /**
     * Only authenticated sellers/admins may create products.
     */
    public function authorize(): bool
    {
        return true; // Further gate via controller policy
    }

    /**
     * Validation rules for creating or updating a product.
     */
    public function rules(): array
    {
        return [
            'title'       => ['required', 'string', 'min:2', 'max:120'],
            'description' => ['required', 'string', 'min:10'],
            'category'    => ['required', 'string', 'max:100'],
            'market_location' => ['required', 'string', 'min:2', 'max:120'],
            'market_date' => ['required', 'date'],
            'unit'        => ['required', 'string', 'max:30'],
            'source_name' => ['sometimes', 'nullable', 'string', 'max:120'],
            'tags'        => ['sometimes', 'array'],
            'tags.*'      => ['string', 'max:50'],
            'price'       => ['required', 'numeric', 'min:0'],
            'currency'    => ['sometimes', 'string', 'size:3'],
            'format'      => ['sometimes', 'in:csv,json,xlsx,pdf,xml,parquet'],
            'file_url'    => ['sometimes', 'nullable', 'url'],
            'preview_url' => ['sometimes', 'nullable', 'url'],
            'thumbnail'   => ['sometimes', 'nullable', 'url'],
            'size_kb'     => ['sometimes', 'nullable', 'integer', 'min:1'],
            'total_rows'  => ['sometimes', 'nullable', 'integer', 'min:1'],
            'is_featured' => ['sometimes', 'boolean'],
        ];
    }

    /**
     * Human-readable error messages.
     */
    public function messages(): array
    {
        return [
            'title.min'       => 'Product name must be at least 2 characters.',
            'description.min' => 'Please add a short note about this market entry.',
            'market_location.required' => 'Please enter the market location.',
            'market_date.required' => 'Please select the market date.',
            'unit.required' => 'Please specify the price unit, such as kg or litre.',
            'price.min'       => 'Price cannot be negative.',
            'format.in'       => 'Supported export formats: csv, json, xlsx, pdf, xml, parquet.',
            'file_url.url'    => 'The file URL must be a valid URL.',
        ];
    }
}
