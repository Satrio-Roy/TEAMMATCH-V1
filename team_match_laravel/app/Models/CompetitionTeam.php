<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class CompetitionTeam extends Model
{
    protected $fillable = [
        'competition_id',
        'name',
        'leader',
        'prodi',
    ];

    public function competition()
    {
        return $this->belongsTo(Competition::class, 'competition_id');
    }
}
