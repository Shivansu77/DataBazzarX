<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\Relations\HasMany;

class Product extends BaseModel
{
    use HasFactory;

    /**
     * Fields that are mass-assignable.
     */
    protected $fillable = [
        'seller_id',
        'title',
        'slug',
        'description',
        'category',
        'market_location',
        'market_date',
        'unit',
        'source_name',
        'tags',
        'price',
        'currency',
        'file_url',
        'preview_url',
        'thumbnail',
        'format',       // e.g. 'csv', 'json', 'xlsx', 'pdf'
        'size_kb',
        'total_rows',
        'is_active',
        'is_featured',
        'download_count',
        'rating_avg',
        'rating_count',
    ];

    /**
     * Attribute casting.
     */
    protected $casts = [
        'price'          => 'float',
        'market_date'    => 'date',
        'size_kb'        => 'integer',
        'total_rows'     => 'integer',
        'download_count' => 'integer',
        'rating_avg'     => 'float',
        'rating_count'   => 'integer',
        'is_active'      => 'boolean',
        'is_featured'    => 'boolean',
        'tags'           => 'array',
    ];

    /**
     * Default attribute values.
     */
    protected $attributes = [
        'currency'       => 'INR',
        'format'         => 'csv',
        'is_active'      => true,
        'is_featured'    => false,
        'download_count' => 0,
        'rating_avg'     => 0.0,
        'rating_count'   => 0,
    ];

    // ─── Relationships ────────────────────────────────────────────────────

    /**
     * The seller who listed this product.
     */
    public function seller(): BelongsTo
    {
        return $this->belongsTo(User::class, 'seller_id');
    }

    /**
     * Orders that contain this product.
     */
    public function orders(): HasMany
    {
        return $this->hasMany(Order::class, 'product_id');
    }

    // ─── Scopes ──────────────────────────────────────────────────────────

    /**
     * Scope: only active (published) products.
     */
    public function scopeActive($query)
    {
        return $query->where('is_active', true);
    }

    /**
     * Scope: only featured products.
     */
    public function scopeFeatured($query)
    {
        return $query->where('is_featured', true);
    }

    /**
     * Scope: filter by category.
     */
    public function scopeByCategory($query, string $category)
    {
        return $query->where('category', $category);
    }

    /**
     * Scope: filter by market location.
     */
    public function scopeByLocation($query, string $location)
    {
        return $query->where('market_location', $location);
    }
}
