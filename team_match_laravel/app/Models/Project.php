<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Project extends Model
{
    public $incrementing = false;
    protected $keyType = 'string';

    protected $fillable = [
        'id',
        'title',
        'description',
        'category',
        'owner_id',
        'owner_name',
        'prodi',
        'poster_url',
        'member_slots',
        'filled_slots',
        'deadline',
        'status',
        'urgency',
        'target_programs',
        'target_cohorts',
        'criteria_weights',
        'required_skills',
        'skill_slots',
    ];

    protected $casts = [
        'target_programs' => 'array',
        'target_cohorts' => 'array',
        'criteria_weights' => 'array',
        'required_skills' => 'array',
        'skill_slots' => 'array',
        'member_slots' => 'integer',
        'filled_slots' => 'integer',
    ];

    public function members()
    {
        return $this->hasMany(ProjectMember::class, 'project_id');
    }

    public function owner()
    {
        return $this->belongsTo(Student::class, 'owner_id');
    }

    public function joinRequests()
    {
        return $this->hasMany(JoinRequest::class, 'project_id');
    }

    public function invitations()
    {
        return $this->hasMany(ProjectInvitation::class, 'project_id');
    }
}
