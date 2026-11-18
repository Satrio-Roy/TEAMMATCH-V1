<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\HasMany;

class SawWeight extends Model
{
    protected $table = 'kriteria_saw';
    public $timestamps = false;
    protected $fillable = [
        'nama_kriteria',
        'bobot',
        'jenis',
    ];

    protected $casts = [
        'bobot' => 'float',
    ];

    public function projectCriteria(): HasMany
    {
        return $this->hasMany(ProjectCriteria::class, 'kriteria_id');
    }

    public function getNameAttribute(): string
    {
        return (string) $this->nama_kriteria;
    }

    public function getWeightAttribute(): float
    {
        return (float) $this->bobot;
    }

    public function getTypeAttribute(): string
    {
        return (string) $this->jenis;
    }
}
