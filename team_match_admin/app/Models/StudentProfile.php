<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class StudentProfile extends Model
{
    use HasFactory;

    protected $fillable = [
        'user_id',
        'nim',
        'full_name',
        'study_program',
        'cohort',
        'gpa',
        'skills',
        'interests',
        'availability',
        'project_count',
        'team_status',
        'active_project_id',
        'avatar_url',
    ];

    protected $casts = [
        'skills' => 'array',
        'interests' => 'array',
        'gpa' => 'float',
        'cohort' => 'integer',
        'project_count' => 'integer',
    ];

    public function user()
    {
        return $this->belongsTo(User::class);
    }

    public function activeProject()
    {
        return $this->belongsTo(Project::class, 'active_project_id');
    }

    public function portfolioVerification()
    {
        return $this->hasOne(PortfolioVerification::class, 'user_id', 'user_id');
    }
}
