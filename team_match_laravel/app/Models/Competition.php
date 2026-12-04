<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Competition extends Model
{
    protected $fillable = [
        'title',
        'organizer',
        'category',
        'level',
        'deadline',
        'description',
        'poster_url',
        'guidebook_url',
        'registration_url',
        'total_hadiah',
        'biaya_pendaftaran',
        'status',
        'registered_teams',
    ];

    protected $casts = [
        'registered_teams' => 'integer',
    ];

    public function teams()
    {
        return $this->hasMany(CompetitionTeam::class, 'competition_id');
    }
}
