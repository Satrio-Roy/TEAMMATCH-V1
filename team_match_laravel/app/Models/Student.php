<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\Relations\HasMany;
use Illuminate\Database\Eloquent\Relations\HasOne;

class Student extends Model
{
    protected $table = 'mahasiswa';
    protected $primaryKey = 'id';
    protected $keyType = 'int';
    public $incrementing = false;
    public $timestamps = false;

    protected $fillable = [
        'id',
        'nim',
        'jurusan',
        'angkatan',
    ];

    protected $casts = [
        'angkatan' => 'integer',
    ];

    public function user(): BelongsTo
    {
        return $this->belongsTo(User::class, 'id', 'id');
    }

    public function profile(): HasOne
    {
        return $this->hasOne(Profile::class, 'user_id', 'id');
    }

    public function joinRequests(): HasMany
    {
        return $this->hasMany(JoinRequest::class, 'user_id', 'id');
    }

    public function getNameAttribute(): string
    {
        return (string) ($this->user?->nama ?? '');
    }

    public function getEmailAttribute(): ?string
    {
        return $this->user?->email;
    }

    public function getAvatarAttribute(): ?string
    {
        return $this->user?->foto_profil;
    }

    public function getProdiAttribute(): ?string
    {
        return $this->jurusan;
    }

    public function getCohortAttribute(): ?int
    {
        return $this->angkatan;
    }

    public function getBioAttribute(): ?string
    {
        return $this->profile?->bio;
    }

    public function getSkillsAttribute(): array
    {
        return $this->asList($this->profile?->keahlian);
    }

    public function getInterestsAttribute(): array
    {
        return [];
    }

    public function getPortfolioLinksAttribute(): array
    {
        return $this->asList($this->profile?->portofolio);
    }

    public function getPortfolioItemsAttribute(): array
    {
        return [];
    }

    public function getAvailabilityAttribute(): string
    {
        return 'Tidak diketahui';
    }

    public function getStatusTeamAttribute(): string
    {
        return 'Belum Ada Tim';
    }

    public function getGpaAttribute(): ?float
    {
        return null;
    }

    public function getHoursAvailableAttribute(): ?int
    {
        return null;
    }

    public function getProjectCountAttribute(): int
    {
        return Project::where('pembuat_id', $this->id)->count();
    }

    private function asList(?string $value): array
    {
        if ($value === null || trim($value) === '') {
            return [];
        }

        $decoded = json_decode($value, true);
        if (is_array($decoded)) {
            return array_values(array_filter($decoded, 'is_string'));
        }

        return array_values(array_filter(array_map('trim', preg_split('/[,;\n]+/', $value) ?: [])));
    }
}
