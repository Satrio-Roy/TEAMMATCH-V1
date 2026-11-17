<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class SawCriteriaWeight extends Model
{
    use HasFactory;

    protected $fillable = [
        'preset_name',
        'skill_match',
        'interest_match',
        'study_program_match',
        'availability',
        'experience',
        'gpa',
    ];

    protected $casts = [
        'skill_match' => 'float',
        'interest_match' => 'float',
        'study_program_match' => 'float',
        'availability' => 'float',
        'experience' => 'float',
        'gpa' => 'float',
    ];
}
