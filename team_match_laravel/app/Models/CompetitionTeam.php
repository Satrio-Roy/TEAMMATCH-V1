<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class CompetitionTeam extends Model
{
    protected $fillable = [
        'competition_id',
        'project_id',
        'name',
        'leader',
        'prodi',
    ];

    protected $casts = [
        'competition_id' => 'integer',
        'project_id' => 'integer',
    ];

    public function competition()
    {
        return $this->belongsTo(Competition::class, 'competition_id');
    }
}
