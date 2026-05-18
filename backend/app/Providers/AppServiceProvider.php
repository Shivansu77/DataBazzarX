<?php

namespace App\Providers;

use Illuminate\Support\ServiceProvider;
use Illuminate\Support\Facades\Log;

class AppServiceProvider extends ServiceProvider
{
    /**
     * Register any application services.
     */
    public function register(): void
    {
        //
    }

    /**
     * Bootstrap any application services.
     */
    public function boot(): void
    {
        if (config('database.default') === 'mongodb' && ! extension_loaded('mongodb')) {
            config(['database.default' => env('DB_FALLBACK_CONNECTION', 'sqlite')]);

            Log::warning('MongoDB PHP extension not loaded; falling back to the configured SQL demo database.');
        }
    }
}
