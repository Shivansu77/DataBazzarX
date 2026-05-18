<?php

namespace App\Services;

use App\Models\Order;
use App\Models\Product;
use App\Models\User;
use App\Http\Requests\StoreOrderRequest;
use Illuminate\Contracts\Pagination\LengthAwarePaginator;
use Illuminate\Validation\ValidationException;

class OrderService
{
    /**
     * Return paginated orders for the authenticated user (buyer view).
     */
    public function listForBuyer(User $buyer, array $filters = []): LengthAwarePaginator
    {
        $query = Order::with(['product', 'seller'])
            ->forBuyer((string) $buyer->id);

        if (! empty($filters['status'])) {
            $query->byStatus($filters['status']);
        }

        return $query->orderBy('created_at', 'desc')->paginate(10);
    }

    /**
     * Return paginated orders for a seller's product catalog.
     */
    public function listForSeller(User $seller, array $filters = []): LengthAwarePaginator
    {
        $query = Order::with(['buyer', 'product'])
            ->forSeller((string) $seller->id);

        if (! empty($filters['status'])) {
            $query->byStatus($filters['status']);
        }

        return $query->orderBy('created_at', 'desc')->paginate(10);
    }

    /**
     * Return all orders (admin view), with buyer & product loaded.
     */
    public function listAll(array $filters = []): LengthAwarePaginator
    {
        $query = Order::with(['buyer', 'product']);

        if (! empty($filters['status'])) {
            $query->byStatus($filters['status']);
        }

        return $query->orderBy('created_at', 'desc')->paginate(20);
    }

    /**
     * Place a new order for a buyer purchasing a product.
     *
     * @throws ValidationException
     */
    public function place(StoreOrderRequest $request, User $buyer): Order
    {
        $data    = $request->validated();
        $product = Product::findOrFail($data['product_id']);

        // Prevent duplicate pending orders for the same product
        $existing = Order::where('buyer_id', (string) $buyer->id)
            ->where('product_id', $data['product_id'])
            ->where('status', 'completed')
            ->first();

        if ($existing) {
            throw ValidationException::withMessages([
                'product_id' => ['You have already purchased this dataset.'],
            ]);
        }

        $order = Order::create([
            'buyer_id'           => (string) $buyer->id,
            'product_id'         => (string) $product->id,
            'seller_id'          => (string) $product->seller_id,
            'amount'             => $product->price,
            'currency'           => $product->currency,
            'status'             => $data['payment_method'] === 'free' ? 'completed' : 'pending',
            'payment_method'     => $data['payment_method'],
            'payment_reference'  => $data['payment_reference'] ?? null,
            'download_url'       => $data['payment_method'] === 'free' ? $product->file_url : null,
            'notes'              => $data['notes'] ?? null,
        ]);

        return $order->load(['product']);
    }

    /**
     * Update the status of an existing order (admin/seller action).
     */
    public function updateStatus(Order $order, string $status): Order
    {
        $allowedStatuses = ['pending', 'completed', 'cancelled', 'refunded'];

        if (! in_array($status, $allowedStatuses)) {
            throw ValidationException::withMessages([
                'status' => ["Invalid status. Allowed: " . implode(', ', $allowedStatuses)],
            ]);
        }

        // Grant download URL when completing an order
        if ($status === 'completed' && ! $order->download_url) {
            $product = Product::find($order->product_id);
            $order->update([
                'status'       => $status,
                'download_url' => $product?->file_url,
            ]);
        } else {
            $order->update(['status' => $status]);
        }

        return $order->fresh(['product']);
    }
}
