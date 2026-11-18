<?php

namespace App\Http\Middleware;

use Closure;
use Illuminate\Http\Request;
use Symfony\Component\HttpFoundation\Response;

class EnsurePortalRole
{
    public function handle(Request $request, Closure $next, string $role): Response
    {
        $destination = $request->user()?->portalRouteName();

        if ($destination === null) {
            abort(403);
        }

        $requiredRoute = match ($role) {
            'admin' => 'admin.portal',
            'student' => 'student.portal',
            default => abort(403),
        };

        if ($destination !== $requiredRoute) {
            return redirect()->route($destination);
        }

        return $next($request);
    }
}
