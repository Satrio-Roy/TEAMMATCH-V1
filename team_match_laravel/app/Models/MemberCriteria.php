<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class MemberCriteria extends Model
{
    protected $table = 'kriteria_anggota';
    public $timestamps = false;
    protected $fillable = ['proyek_id', 'keahlian', 'jumlah_anggota'];

    public function project(): BelongsTo
    {
        return $this->belongsTo(Project::class, 'proyek_id');
    }
}
