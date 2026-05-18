<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class Order extends BaseModel
{
    use HasFactory;

    /**
     * Fields that are mass-assignable.
     */
    protected $fillable = [
        'buyer_id',
        'product_id',
        'seller_id',
        'amount',
        'currency',
        'status',           // 'pending' | 'completed' | 'cancelled' | 'refunded'
        'payment_method',
        'payment_reference',
        'download_url',
        'notes',
    ];

    /**
     * Attribute casting.
     */
    protected $casts = [
        'amount' => 'float',
    ];

    /**
     * Default attribute values.
     */
    protected $attributes = [
        'currency' => 'USD',
        'status'   => 'pending',
    ];

    // ─── Relationships ────────────────────────────────────────────────────

    /**
     * The buyer who placed this order.
     */
    public function buyer(): BelongsTo
    {
        return $this->belongsTo(User::class, 'buyer_id');
    }

    /**
     * The product purchased in this order.
     */
    public function product(): BelongsTo
    {
        return $this->belongsTo(Product::class, 'product_id');
    }

    /**
     * The seller of this order.
     */
    public function seller(): BelongsTo
    {
        return $this->belongsTo(User::class, 'seller_id');
    }

    // ─── Scopes ──────────────────────────────────────────────────────────

    /**
     * Scope: filter by order status.
     */
    public function scopeByStatus($query, string $status)
    {
        return $query->where('status', $status);
    }

    /**
     * Scope: orders belonging to a specific buyer.
     */
    public function scopeForBuyer($query, string $buyerId)
    {
        return $query->where('buyer_id', $buyerId);
    }

    /**
     * Scope: orders belonging to a seller's products.
     */
    public function scopeForSeller($query, string $sellerId)
    {
        return $query->where('seller_id', $sellerId);
    }
}
