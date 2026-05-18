<?php

namespace App\Http\Resources;

use Illuminate\Http\Request;
use Illuminate\Http\Resources\Json\JsonResource;

class OrderResource extends JsonResource
{
    /**
     * Transform the Order model into a clean API response array.
     */
    public function toArray(Request $request): array
    {
        return [
            'id'                 => (string) $this->id,
            'buyer_id'           => (string) $this->buyer_id,
            'product_id'         => (string) $this->product_id,
            'seller_id'          => (string) $this->seller_id,
            'amount'             => $this->amount,
            'currency'           => $this->currency,
            'status'             => $this->status,
            'payment_method'     => $this->payment_method,
            'payment_reference'  => $this->payment_reference,
            'download_url'       => $this->download_url,
            'notes'              => $this->notes,
            // Conditionally include related resources when eager-loaded
            'buyer'   => $this->whenLoaded('buyer',   fn () => new UserResource($this->buyer)),
            'product' => $this->whenLoaded('product', fn () => new ProductResource($this->product)),
            'created_at' => $this->created_at?->toISOString(),
            'updated_at' => $this->updated_at?->toISOString(),
        ];
    }
}
