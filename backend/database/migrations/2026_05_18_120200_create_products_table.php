<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    /**
     * Run the migrations.
     */
    public function up(): void
    {
        Schema::create('products', function (Blueprint $table) {
            $table->id();
            $table->foreignId('seller_id')->constrained('users')->cascadeOnDelete();
            $table->string('title');
            $table->string('slug')->unique();
            $table->text('description');
            $table->string('category', 100);
            $table->string('market_location', 120);
            $table->date('market_date');
            $table->string('unit', 30);
            $table->string('source_name', 120)->nullable();
            $table->json('tags')->nullable();
            $table->decimal('price', 10, 2)->default(0);
            $table->string('currency', 3)->default('INR');
            $table->string('file_url')->nullable();
            $table->string('preview_url')->nullable();
            $table->string('thumbnail')->nullable();
            $table->string('format', 20)->default('csv');
            $table->unsignedInteger('size_kb')->nullable();
            $table->unsignedInteger('total_rows')->nullable();
            $table->boolean('is_active')->default(true);
            $table->boolean('is_featured')->default(false);
            $table->unsignedInteger('download_count')->default(0);
            $table->decimal('rating_avg', 3, 2)->default(0);
            $table->unsignedInteger('rating_count')->default(0);
            $table->timestamps();

            $table->index(['category', 'is_active']);
            $table->index(['market_location', 'market_date']);
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('products');
    }
};
