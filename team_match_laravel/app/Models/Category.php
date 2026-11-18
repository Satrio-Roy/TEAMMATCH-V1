<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\HasMany;

class Category extends Model
{
    protected $table = 'kategori';
    public $timestamps = false;
    protected $fillable = ['nama_kategori'];

    public function projects(): HasMany
    {
        return $this->hasMany(Project::class, 'kategori_id');
    }
}
