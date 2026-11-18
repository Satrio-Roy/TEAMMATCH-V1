<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class ProjectMember extends Model
{
    protected $table = 'tim';
    public $timestamps = false;
    protected $fillable = [
        'proyek_id',
        'nama_tim',
        'deskripsi',
        'jumlah_anggota',
        'status',
    ];

    protected $casts = [
        'jumlah_anggota' => 'integer',
    ];

    public function project(): BelongsTo
    {
        return $this->belongsTo(Project::class, 'proyek_id');
    }

    public function getNameAttribute(): string
    {
        return (string) $this->nama_tim;
    }

    public function getRoleAttribute(): string
    {
        return (string) $this->status;
    }
}
