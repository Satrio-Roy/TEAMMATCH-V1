<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class ProjectCriteria extends Model
{
    protected $table = 'project_criteria';
    public $timestamps = false;
    protected $fillable = ['proyek_id', 'kriteria_id', 'bobot'];

    public function project(): BelongsTo
    {
        return $this->belongsTo(Project::class, 'proyek_id');
    }

    public function criterion(): BelongsTo
    {
        return $this->belongsTo(SawWeight::class, 'kriteria_id');
    }
}
