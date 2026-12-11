<?php

namespace App\Providers;

use App\Hashing\CompatibleBcryptHasher;
use Illuminate\Hashing\HashManager;
use Illuminate\Support\Facades\URL;
use Illuminate\Support\ServiceProvider;

class AppServiceProvider extends ServiceProvider
{
    /**
     * Register any application services.
     */
    public function register(): void
    {
        $this->callAfterResolving('hash', function (HashManager $hash): void {
            $hash->extend('bcrypt', fn ($app) => new CompatibleBcryptHasher(
                $app['config']->get('hashing.bcrypt') ?? []
            ));
            $hash->forgetDrivers();
        });
    }

    /**
     * Bootstrap any application services.
     */
    public function boot(): void
    {
        if (str_starts_with((string) config('app.url'), 'https://')) {
            URL::forceScheme('https');
        }
    }
}
