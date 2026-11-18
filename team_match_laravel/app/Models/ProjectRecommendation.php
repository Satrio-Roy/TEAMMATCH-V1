<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class ProjectRecommendation extends Model
{
    protected $table = 'rekomendasi_proyek';
    public $timestamps = false;
    protected $fillable = ['proyek_id', 'user_id', 'alasan'];

    public function project(): BelongsTo
    {
        return $this->belongsTo(Project::class, 'proyek_id');
    }

    public function user(): BelongsTo
    {
        return $this->belongsTo(User::class, 'user_id');
    }
}
