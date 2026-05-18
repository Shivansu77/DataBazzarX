<?php

use App\Http\Controllers\Api\AuthController;
use App\Http\Controllers\Api\OrderController;
use App\Http\Controllers\Api\ProductController;
use Illuminate\Support\Facades\Route;

/*
|--------------------------------------------------------------------------
| DataBazaar API Routes  —  v1
|--------------------------------------------------------------------------
|
| All routes are versioned under /api/v1 for future-proofing.
| Protected routes require a valid Sanctum Bearer token.
|
*/

Route::prefix('v1')->group(function () {

    // ─── Public: Authentication ───────────────────────────────────────────
    Route::prefix('auth')->group(function () {
        Route::post('/register', [AuthController::class, 'register'])->name('auth.register');
        Route::post('/login',    [AuthController::class, 'login'])->name('auth.login');
    });

    // ─── Public: Product Browsing ─────────────────────────────────────────
    Route::get('/products/export/csv', [ProductController::class, 'exportCsv'])->name('products.export.csv');
    Route::get('/products',     [ProductController::class, 'index'])->name('products.index');
    Route::get('/products/{id}', [ProductController::class, 'show'])->name('products.show');

    // ─── Protected: Requires Authentication ──────────────────────────────
    Route::middleware('auth:sanctum')->group(function () {

        // Auth
        Route::post('/auth/logout', [AuthController::class, 'logout'])->name('auth.logout');
        Route::get('/auth/me',      [AuthController::class, 'me'])->name('auth.me');

        // Products (create / update / delete — sellers & admins)
        Route::post('/products',            [ProductController::class, 'store'])->name('products.store');
        Route::put('/products/{product}',   [ProductController::class, 'update'])->name('products.update');
        Route::delete('/products/{product}', [ProductController::class, 'destroy'])->name('products.destroy');

        // Orders
        Route::get('/orders',                      [OrderController::class, 'index'])->name('orders.index');
        Route::post('/orders',                     [OrderController::class, 'store'])->name('orders.store');
        Route::get('/orders/{order}',              [OrderController::class, 'show'])->name('orders.show');
        Route::patch('/orders/{order}/status',     [OrderController::class, 'updateStatus'])->name('orders.status');
    });
});
