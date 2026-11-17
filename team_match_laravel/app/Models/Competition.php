<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Competition extends Model
{
    public $incrementing = false;
    protected $keyType = 'string';

    protected $fillable = [
        'id',
        'title',
        'category',
        'organizer',
        'deadline',
        'status',
        'target_teams',
        'registered_teams',
        'poster_url',
        'guidebook_url',
        'description',
    ];

    protected $casts = [
        'target_teams' => 'integer',
        'registered_teams' => 'integer',
    ];

    public function teams()
    {
        return $this->hasMany(CompetitionTeam::class, 'competition_id');
    }
}
