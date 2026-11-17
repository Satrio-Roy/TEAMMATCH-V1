<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Project extends Model
{
    use HasFactory;

    protected $fillable = [
        'owner_id',
        'owner_name',
        'title',
        'description',
        'category',
        'prodi',
        'poster_url',
        'member_slots',
        'filled_slots',
        'deadline',
        'status',
        'urgency',
        'required_skills',
        'target_programs',
    ];

    protected $casts = [
        'required_skills' => 'array',
        'target_programs' => 'array',
        'member_slots' => 'integer',
        'filled_slots' => 'integer',
        'deadline' => 'date',
    ];

    public function owner()
    {
        return $this->belongsTo(User::class, 'owner_id');
    }

    public function members()
    {
        return $this->hasMany(ProjectMember::class);
    }

    public function joinRequests()
    {
        return $this->hasMany(JoinRequest::class);
    }
}
