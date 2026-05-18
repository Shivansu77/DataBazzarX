<?php

namespace App\Services;

use App\Models\Product;
use App\Models\User;
use App\Http\Requests\StoreProductRequest;
use Illuminate\Database\Eloquent\Collection;
use Illuminate\Contracts\Pagination\LengthAwarePaginator;
use Illuminate\Support\Str;
use Illuminate\Validation\ValidationException;

class ProductService
{
    /**
     * Build the shared market-record query used by listing and export flows.
     */
    private function buildQuery(array $filters = [])
    {
        $query = Product::with('seller')->active();

        if (! empty($filters['category'])) {
            $query->byCategory($filters['category']);
        }

        if (! empty($filters['location'])) {
            $query->byLocation($filters['location']);
        }

        if (! empty($filters['seller_id'])) {
            $query->where('seller_id', $filters['seller_id']);
        }

        if (isset($filters['featured']) && $filters['featured']) {
            $query->featured();
        }

        if (! empty($filters['search'])) {
            $search = $filters['search'];
            $query->where(function ($builder) use ($search) {
                $builder
                    ->where('title', 'like', "%{$search}%")
                    ->orWhere('description', 'like', "%{$search}%")
                    ->orWhere('category', 'like', "%{$search}%")
                    ->orWhere('market_location', 'like', "%{$search}%")
                    ->orWhere('source_name', 'like', "%{$search}%");
            });
        }

        if (! empty($filters['date_from'])) {
            $query->whereDate('market_date', '>=', $filters['date_from']);
        }

        if (! empty($filters['date_to'])) {
            $query->whereDate('market_date', '<=', $filters['date_to']);
        }

        $allowedSorts = ['created_at', 'price', 'download_count', 'rating_avg', 'title', 'market_date', 'market_location'];
        $sortBy  = in_array($filters['sort_by'] ?? 'market_date', $allowedSorts, true)
            ? ($filters['sort_by'] ?? 'market_date')
            : 'market_date';
        $sortDir = strtolower($filters['sort_dir'] ?? 'desc') === 'asc' ? 'asc' : 'desc';

        return $query->orderBy($sortBy, $sortDir);
    }

    /**
     * Return a paginated, filterable list of active products.
     */
    public function list(array $filters = []): LengthAwarePaginator
    {
        $query = $this->buildQuery($filters);

        $perPage = max(1, min((int) ($filters['per_page'] ?? 12), 24));

        return $query->paginate($perPage);
    }

    /**
     * Return records for public CSV export.
     */
    public function export(array $filters = []): Collection
    {
        return $this->buildQuery($filters)->get();
    }

    /**
     * Find a single product with seller details.
     */
    public function findById(string $id): Product
    {
        return Product::with('seller')->findOrFail($id);
    }

    /**
     * Create a new product listing for the authenticated seller.
     */
    public function create(StoreProductRequest $request, User $seller): Product
    {
        if (! in_array($seller->role, ['seller', 'admin'], true)) {
            throw ValidationException::withMessages([
                'role' => ['Only contributors and admins can share market records.'],
            ]);
        }

        $data = $request->validated();
        $data['currency'] = $data['currency'] ?? 'INR';
        $data['format'] = $data['format'] ?? 'csv';
        $data['file_url'] = $data['file_url'] ?? null;
        $data['preview_url'] = $data['preview_url'] ?? null;
        $data['thumbnail'] = $data['thumbnail'] ?? null;

        // Auto-generate URL-friendly slug from title
        $data['slug']      = Str::slug($data['title']) . '-' . Str::random(6);
        $data['seller_id'] = $seller->id;

        return Product::create($data);
    }

    /**
     * Update an existing product (seller/admin only).
     */
    public function update(StoreProductRequest $request, Product $product): Product
    {
        $data = $request->validated();

        // Refresh slug if title changed
        if (isset($data['title']) && $data['title'] !== $product->title) {
            $data['slug'] = Str::slug($data['title']) . '-' . Str::random(6);
        }

        $product->update($data);

        return $product->fresh(['seller']);
    }

    /**
     * Soft-deactivate a product (sets is_active = false).
     */
    public function delete(Product $product): void
    {
        $product->update(['is_active' => false]);
    }

    /**
     * Increment the download counter atomically.
     */
    public function incrementDownload(Product $product): void
    {
        $product->increment('download_count');
    }
}
