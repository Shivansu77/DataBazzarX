<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Http\Requests\StoreOrderRequest;
use App\Http\Resources\OrderResource;
use App\Models\Order;
use App\Services\OrderService;
use Illuminate\Auth\Access\AuthorizationException;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Http\Resources\Json\AnonymousResourceCollection;

class OrderController extends Controller
{
    public function __construct(
        private readonly OrderService $orderService
    ) {}

    /**
     * GET /api/v1/orders
     * List orders for the authenticated buyer (or all orders for admin).
     *
     * Query params: status
     */
    public function index(Request $request): AnonymousResourceCollection
    {
        $user = $request->user();

        $orders = match ($user->role) {
            'admin' => $this->orderService->listAll($request->query()),
            'seller' => $this->orderService->listForSeller($user, $request->query()),
            default => $this->orderService->listForBuyer($user, $request->query()),
        };

        return OrderResource::collection($orders);
    }

    /**
     * POST /api/v1/orders
     * Place a new order for a product.
     */
    public function store(StoreOrderRequest $request): JsonResponse
    {
        if ($request->user()->role !== 'buyer') {
            throw new AuthorizationException('Only buyers can place orders.');
        }

        $order = $this->orderService->place($request, $request->user());

        return response()->json([
            'message' => 'Order placed successfully.',
            'order'   => new OrderResource($order),
        ], 201);
    }

    /**
     * GET /api/v1/orders/{order}
     * Retrieve a single order with full details.
     */
    public function show(Order $order): JsonResponse
    {
        $user = request()->user();

        if (
            $user->role !== 'admin'
            && (string) $order->buyer_id !== (string) $user->id
            && (string) $order->seller_id !== (string) $user->id
        ) {
            throw new AuthorizationException('You are not allowed to view this order.');
        }

        $order->load(['buyer', 'product']);

        return response()->json([
            'order' => new OrderResource($order),
        ]);
    }

    /**
     * PATCH /api/v1/orders/{order}/status
     * Update the status of an order (admin/seller action).
     */
    public function updateStatus(Request $request, Order $order): JsonResponse
    {
        $request->validate([
            'status' => ['required', 'in:pending,completed,cancelled,refunded'],
        ]);

        $user = $request->user();

        if ($user->role !== 'admin' && (string) $order->seller_id !== (string) $user->id) {
            throw new AuthorizationException('You are not allowed to update this order.');
        }

        $updated = $this->orderService->updateStatus($order, $request->status);

        return response()->json([
            'message' => 'Order status updated.',
            'order'   => new OrderResource($updated),
        ]);
    }
}
