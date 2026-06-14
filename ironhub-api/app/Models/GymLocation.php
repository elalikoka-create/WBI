<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class GymLocation extends Model
{
    protected $fillable = [
        'name',
        'address',
        'city',
        'country',
        'latitude',
        'longitude',
        'phone',
        'opening_hours',
    ];

    protected $casts = [
        'latitude'  => 'float',
        'longitude' => 'float',
    ];
}
