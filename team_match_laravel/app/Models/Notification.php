<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class Notification extends Model
{
    protected $table = 'notifikasi';
    public $timestamps = false;
    protected $fillable = ['user_id', 'pesan', 'tipe', 'status', 'waktu'];

    protected $casts = [
        'waktu' => 'datetime',
    ];

    public function user(): BelongsTo
    {
        return $this->belongsTo(User::class, 'user_id');
    }

    public function getActionAttribute(): ?string
    {
        return $this->tipe;
    }

    public function getDetailAttribute(): string
    {
        return (string) $this->pesan;
    }

    public function getTimeAttribute(): mixed
    {
        return $this->waktu;
    }

    public function getTypeAttribute(): ?string
    {
        return $this->status;
    }
}
