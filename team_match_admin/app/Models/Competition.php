<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Competition extends Model
{
    use HasFactory;

    protected $fillable = [
        'title',
        'category',
        'organizer',
        'level',
        'deadline',
        'status',
        'target_teams',
        'registered_teams',
        'poster_url',
        'guidebook_url',
        'description',
    ];

    protected $casts = [
        'deadline' => 'date',
        'target_teams' => 'integer',
        'registered_teams' => 'integer',
    ];
}
