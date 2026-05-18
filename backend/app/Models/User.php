<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Relations\HasMany;
use Illuminate\Notifications\Notifiable;
use Laravel\Sanctum\HasApiTokens;

class User extends BaseUser
{
    use HasApiTokens, HasFactory, Notifiable;

    /**
     * Fields that are mass-assignable.
     */
    protected $fillable = [
        'name',
        'email',
        'password',
        'role',        // 'admin' | 'buyer' | 'seller'
        'avatar',
        'bio',
        'is_active',
    ];

    /**
     * Fields hidden from serialization (e.g. API responses).
     */
    protected $hidden = [
        'password',
        'remember_token',
    ];

    /**
     * Attribute casting.
     */
    protected $casts = [
        'email_verified_at' => 'datetime',
        'password'          => 'hashed',
        'is_active'         => 'boolean',
    ];

    /**
     * Default attribute values.
     */
    protected $attributes = [
        'role'      => 'buyer',
        'is_active' => true,
    ];

    // ─── Relationships ────────────────────────────────────────────────────

    /**
     * Products listed by this user (as a seller).
     */
    public function products(): HasMany
    {
        return $this->hasMany(Product::class, 'seller_id');
    }

    /**
     * Orders placed by this user (as a buyer).
     */
    public function orders(): HasMany
    {
        return $this->hasMany(Order::class, 'buyer_id');
    }
}
