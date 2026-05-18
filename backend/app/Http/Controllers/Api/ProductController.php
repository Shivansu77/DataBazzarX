<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Http\Requests\StoreProductRequest;
use App\Http\Resources\ProductResource;
use App\Models\Product;
use App\Services\ProductService;
use Illuminate\Auth\Access\AuthorizationException;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Http\Resources\Json\AnonymousResourceCollection;
use Symfony\Component\HttpFoundation\StreamedResponse;

class ProductController extends Controller
{
    public function __construct(
        private readonly ProductService $productService
    ) {}

    /**
     * GET /api/v1/products
     * Paginated list of active products with optional filters.
     *
     * Query params: category, featured, search, sort_by, sort_dir, per_page
     */
    public function index(Request $request): AnonymousResourceCollection
    {
        $products = $this->productService->list($request->query());

        return ProductResource::collection($products);
    }

    /**
     * GET /api/v1/products/export/csv
     * Download public market records as CSV.
     */
    public function exportCsv(Request $request): StreamedResponse
    {
        $records = $this->productService->export($request->query());
        $filename = 'market-databank-' . now()->format('Ymd-His') . '.csv';

        return response()->streamDownload(function () use ($records): void {
            $handle = fopen('php://output', 'w');

            fputcsv($handle, ['Product', 'Category', 'Price', 'Currency', 'Unit', 'Location', 'Market Date', 'Source', 'Notes']);

            foreach ($records as $record) {
                fputcsv($handle, [
                    $record->title,
                    $record->category,
                    $record->price,
                    $record->currency,
                    $record->unit,
                    $record->market_location,
                    $record->market_date?->toDateString(),
                    $record->source_name,
                    $record->description,
                ]);
            }

            fclose($handle);
        }, $filename, [
            'Content-Type' => 'text/csv',
        ]);
    }

    /**
     * GET /api/v1/products/{id}
     * Retrieve a single product with its seller details.
     */
    public function show(string $id): JsonResponse
    {
        $product = $this->productService->findById($id);

        return response()->json([
            'product' => new ProductResource($product),
        ]);
    }

    /**
     * POST /api/v1/products
     * Create a new product listing (seller/admin only).
     */
    public function store(StoreProductRequest $request): JsonResponse
    {
        $product = $this->productService->create($request, $request->user());

        return response()->json([
            'message' => 'Market record shared successfully.',
            'product' => new ProductResource($product),
        ], 201);
    }

    /**
     * PUT /api/v1/products/{product}
     * Update an existing product listing.
     */
    public function update(StoreProductRequest $request, Product $product): JsonResponse
    {
        if (! in_array($request->user()->role, ['admin', 'seller'], true)
            || ($request->user()->role === 'seller' && $product->seller_id !== $request->user()->id)) {
            throw new AuthorizationException('You are not allowed to update this listing.');
        }

        $updated = $this->productService->update($request, $product);

        return response()->json([
            'message' => 'Market record updated successfully.',
            'product' => new ProductResource($updated),
        ]);
    }

    /**
     * DELETE /api/v1/products/{product}
     * Soft-deactivate a product (does not hard-delete from MongoDB).
     */
    public function destroy(Product $product): JsonResponse
    {
        if (! in_array(request()->user()->role, ['admin', 'seller'], true)
            || (request()->user()->role === 'seller' && $product->seller_id !== request()->user()->id)) {
            throw new AuthorizationException('You are not allowed to remove this listing.');
        }

        $this->productService->delete($product);

        return response()->json([
            'message' => 'Market record has been archived.',
        ]);
    }
}
