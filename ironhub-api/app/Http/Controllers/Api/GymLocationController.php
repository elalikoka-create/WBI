<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\GymLocation;
use Illuminate\Http\Request;

class GymLocationController extends Controller
{
    public function show()
    {
        $location = GymLocation::firstOrCreate(
            [],
            [
                'name'           => 'IronHub Tanger',
                'address'        => '12 Rue Ibn Batouta, Tanger',
                'city'           => 'Tanger',
                'country'        => 'Maroc',
                'latitude'       => 35.7667,
                'longitude'      => -5.7999,
                'phone'          => '+212 539 000 111',
                'opening_hours'  => '06:00 – 22:00 (7j/7)',
            ]
        );

        return response()->json([
            'data'       => $location,
            'updated_at' => $location->updated_at?->toIso8601String(),
        ]);
    }

    public function update(Request $request)
    {
        $validated = $request->validate([
            'name'          => 'required|string|max:255',
            'address'       => 'required|string|max:500',
            'city'          => 'required|string|max:255',
            'country'       => 'nullable|string|max:255',
            'latitude'      => 'required|numeric|between:-90,90',
            'longitude'     => 'required|numeric|between:-180,180',
            'phone'         => 'nullable|string|max:50',
            'opening_hours' => 'nullable|string|max:255',
        ]);

        $location = GymLocation::firstOrCreate(
            [],
            [
                'name'           => 'IronHub Tanger',
                'address'        => '12 Rue Ibn Batouta, Tanger',
                'city'           => 'Tanger',
                'country'        => 'Maroc',
                'latitude'       => 35.7667,
                'longitude'      => -5.7999,
                'phone'          => '+212 539 000 111',
                'opening_hours'  => '06:00 – 22:00 (7j/7)',
            ]
        );

        $location->update($validated);

        return response()->json([
            'data'       => $location->fresh(),
            'updated_at' => $location->updated_at->toIso8601String(),
            'message'    => 'Localisation mise à jour',
        ]);
    }
}
