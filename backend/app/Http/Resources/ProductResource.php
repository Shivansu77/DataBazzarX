<?php

namespace App\Http\Resources;

use Illuminate\Http\Request;
use Illuminate\Http\Resources\Json\JsonResource;

class ProductResource extends JsonResource
{
    /**
     * Transform the Product model into a clean API response array.
     */
    public function toArray(Request $request): array
    {
        return [
            'id'             => (string) $this->id,
            'seller_id'      => (string) $this->seller_id,
            'title'          => $this->title,
            'slug'           => $this->slug,
            'description'    => $this->description,
            'category'       => $this->category,
            'market_location'=> $this->market_location,
            'market_date'    => $this->market_date?->toDateString(),
            'unit'           => $this->unit,
            'source_name'    => $this->source_name,
            'tags'           => $this->tags ?? [],
            'price'          => $this->price,
            'currency'       => $this->currency,
            'format'         => $this->format,
            'size_kb'        => $this->size_kb,
            'total_rows'     => $this->total_rows,
            'preview_url'    => $this->preview_url,
            'thumbnail'      => $this->thumbnail,
            'is_active'      => $this->is_active,
            'is_featured'    => $this->is_featured,
            'download_count' => $this->download_count,
            'rating_avg'     => $this->rating_avg,
            'rating_count'   => $this->rating_count,
            // Conditionally load seller relationship if eager-loaded
            'seller'         => $this->whenLoaded('seller', fn () => new UserResource($this->seller)),
            'created_at'     => $this->created_at?->toISOString(),
            'updated_at'     => $this->updated_at?->toISOString(),
        ];
    }
}
