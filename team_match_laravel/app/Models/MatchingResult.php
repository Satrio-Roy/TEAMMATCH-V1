<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class MatchingResult extends Model
{
    protected $table = 'hasil_matching';
    public $timestamps = false;
    protected $fillable = ['proyek_id', 'tim_id', 'nilai', 'peringkat'];
}
