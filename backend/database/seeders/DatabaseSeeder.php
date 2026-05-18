<?php

namespace Database\Seeders;

use App\Models\Product;
use App\Models\User;
use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\Hash;

class DatabaseSeeder extends Seeder
{
    use WithoutModelEvents;

    /**
     * Seed the application's database.
     */
    public function run(): void
    {
        $admin = User::updateOrCreate(
            ['email' => 'admin@databazaar.test'],
            [
                'name' => 'Market Databank Admin',
                'password' => Hash::make('password123'),
                'role' => 'admin',
                'bio' => 'Reviews shared market records and manages platform quality.',
                'is_active' => true,
            ],
        );

        $seller = User::updateOrCreate(
            ['email' => 'seller@databazaar.test'],
            [
                'name' => 'Jaipur Market Reporter',
                'password' => Hash::make('password123'),
                'role' => 'seller',
                'bio' => 'Local contributor who uploads verified price updates from daily market visits.',
                'is_active' => true,
            ],
        );

        $buyer = User::updateOrCreate(
            ['email' => 'buyer@databazaar.test'],
            [
                'name' => 'Market Data Viewer',
                'password' => Hash::make('password123'),
                'role' => 'buyer',
                'bio' => 'Tracks daily price changes and uses the databank for comparison and analysis.',
                'is_active' => true,
            ],
        );

        $catalog = [
            [
                'title' => 'Tomato',
                'description' => 'Fresh wholesale tomato price observed in the morning vegetable market.',
                'category' => 'Vegetables',
                'market_location' => 'Jaipur',
                'market_date' => '2026-05-18',
                'unit' => 'kg',
                'source_name' => 'Muhana Mandi',
                'tags' => ['fresh', 'daily', 'wholesale'],
                'price' => 40,
                'currency' => 'INR',
                'format' => 'csv',
                'file_url' => null,
                'preview_url' => null,
                'size_kb' => 320,
                'total_rows' => 1,
                'is_featured' => true,
                'download_count' => 48,
                'rating_avg' => 4.9,
                'rating_count' => 12,
            ],
            [
                'title' => 'Potato',
                'description' => 'Retail potato price collected from a neighborhood market for public comparison.',
                'category' => 'Vegetables',
                'market_location' => 'Delhi',
                'market_date' => '2026-05-18',
                'unit' => 'kg',
                'source_name' => 'Azadpur Market',
                'tags' => ['retail', 'daily'],
                'price' => 30,
                'currency' => 'INR',
                'format' => 'json',
                'file_url' => null,
                'preview_url' => null,
                'size_kb' => 320,
                'total_rows' => 1,
                'is_featured' => true,
                'download_count' => 55,
                'rating_avg' => 4.8,
                'rating_count' => 10,
            ],
            [
                'title' => 'Rice',
                'description' => 'Common household rice price submitted from a weekly grain market update.',
                'category' => 'Grains',
                'market_location' => 'Lucknow',
                'market_date' => '2026-05-17',
                'unit' => 'kg',
                'source_name' => 'Naka Grain Market',
                'tags' => ['household', 'grain'],
                'price' => 60,
                'currency' => 'INR',
                'format' => 'xlsx',
                'file_url' => null,
                'preview_url' => null,
                'size_kb' => 320,
                'total_rows' => 1,
                'is_featured' => false,
                'download_count' => 22,
                'rating_avg' => 4.5,
                'rating_count' => 6,
            ],
            [
                'title' => 'Onion',
                'description' => 'Local onion price shared for consumer tracking after a recent supply fluctuation.',
                'category' => 'Vegetables',
                'market_location' => 'Kota',
                'market_date' => '2026-05-16',
                'unit' => 'kg',
                'source_name' => 'Nayapura Market',
                'tags' => ['consumer', 'price-watch'],
                'price' => 36,
                'currency' => 'INR',
                'format' => 'parquet',
                'file_url' => null,
                'preview_url' => null,
                'size_kb' => 320,
                'total_rows' => 1,
                'is_featured' => true,
                'download_count' => 31,
                'rating_avg' => 4.6,
                'rating_count' => 7,
            ],
            [
                'title' => 'Cooking Oil',
                'description' => 'Packaged oil price reported from a city supermarket for household budgeting trends.',
                'category' => 'Household',
                'market_location' => 'Mumbai',
                'market_date' => '2026-05-15',
                'unit' => 'litre',
                'source_name' => 'Dadar Retail Hub',
                'tags' => ['grocery', 'household'],
                'price' => 145,
                'currency' => 'INR',
                'format' => 'csv',
                'file_url' => null,
                'preview_url' => null,
                'size_kb' => 320,
                'total_rows' => 1,
                'is_featured' => false,
                'download_count' => 18,
                'rating_avg' => 4.3,
                'rating_count' => 5,
            ],
            [
                'title' => 'Petrol',
                'description' => 'Daily fuel price snapshot collected from a public filling station board.',
                'category' => 'Fuel',
                'market_location' => 'Bhopal',
                'market_date' => '2026-05-18',
                'unit' => 'litre',
                'source_name' => 'MP Nagar Fuel Point',
                'tags' => ['fuel', 'transport'],
                'price' => 107,
                'currency' => 'INR',
                'format' => 'pdf',
                'file_url' => null,
                'preview_url' => null,
                'size_kb' => 320,
                'total_rows' => 1,
                'is_featured' => false,
                'download_count' => 40,
                'rating_avg' => 4.4,
                'rating_count' => 8,
            ],
            [
                'title' => 'Smartphone',
                'description' => 'Popular entry-level smartphone price collected from an electronics retailer.',
                'category' => 'Electronics',
                'market_location' => 'Ahmedabad',
                'market_date' => '2026-05-14',
                'unit' => 'piece',
                'source_name' => 'CG Road Electronics',
                'tags' => ['electronics', 'consumer'],
                'price' => 12999,
                'currency' => 'INR',
                'format' => 'json',
                'file_url' => null,
                'preview_url' => null,
                'size_kb' => 320,
                'total_rows' => 1,
                'is_featured' => false,
                'download_count' => 14,
                'rating_avg' => 4.1,
                'rating_count' => 4,
            ],
            [
                'title' => 'Wheat Flour',
                'description' => 'Atta price update gathered from a neighborhood grocery outlet.',
                'category' => 'Grains',
                'market_location' => 'Indore',
                'market_date' => '2026-05-13',
                'unit' => 'kg',
                'source_name' => 'Rajwada Grocery Point',
                'tags' => ['atta', 'household'],
                'price' => 52,
                'currency' => 'INR',
                'format' => 'xlsx',
                'file_url' => null,
                'preview_url' => null,
                'size_kb' => 320,
                'total_rows' => 1,
                'is_featured' => true,
                'download_count' => 27,
                'rating_avg' => 4.7,
                'rating_count' => 9,
            ],
        ];

        $products = collect($catalog)->map(function (array $item) use ($seller) {
            return Product::updateOrCreate(
                ['slug' => str($item['title'])->slug() . '-demo'],
                array_merge($item, [
                    'slug' => str($item['title'])->slug() . '-demo',
                    'seller_id' => $seller->id,
                    'thumbnail' => null,
                    'is_active' => true,
                ]),
            );
        });
    }
}
