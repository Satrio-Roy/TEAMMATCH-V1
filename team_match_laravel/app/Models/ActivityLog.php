<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class ActivityLog extends Model
{
    protected $table = 'laporan';
    public $timestamps = false;
    protected $fillable = [
        'user_id',
        'jenis_laporan',
        'deskripsi',
        'tanggal',
        'status',
    ];

    protected $casts = [
        'tanggal' => 'date',
    ];

    public function user(): BelongsTo
    {
        return $this->belongsTo(User::class, 'user_id');
    }

    public function getActionAttribute(): ?string
    {
        return $this->jenis_laporan;
    }

    public function getDetailAttribute(): ?string
    {
        return $this->deskripsi;
    }

    public function getTimeAttribute(): mixed
    {
        return $this->tanggal;
    }

    public function getTypeAttribute(): ?string
    {
        return $this->status;
    }
}
