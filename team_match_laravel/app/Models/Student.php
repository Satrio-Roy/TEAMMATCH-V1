<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Student extends Model
{
    public $incrementing = false;
    protected $keyType = 'string';

    protected $fillable = [
        'id',
        'nim',
        'name',
        'prodi',
        'cohort',
        'gpa',
        'skills',
        'interests',
        'bio',
        'hours_available',
        'portfolio_links',
        'portfolio_items',
        'availability',
        'project_count',
        'status_team',
        'active_project_id',
        'avatar',
        'email',
    ];

    protected $casts = [
        'skills' => 'array',
        'interests' => 'array',
        'portfolio_links' => 'array',
        'portfolio_items' => 'array',
        'gpa' => 'float',
        'cohort' => 'integer',
        'hours_available' => 'integer',
        'project_count' => 'integer',
    ];

    public function activeProject()
    {
        return $this->belongsTo(Project::class, 'active_project_id');
    }

    public function joinRequests()
    {
        return $this->hasMany(JoinRequest::class, 'student_id');
    }

    public function invitationsReceived()
    {
        return $this->hasMany(ProjectInvitation::class, 'invited_student_id');
    }

    public function invitationsSent()
    {
        return $this->hasMany(ProjectInvitation::class, 'inviter_student_id');
    }

    public function bookmarks()
    {
        return $this->hasMany(StudentBookmark::class, 'student_id');
    }
}
