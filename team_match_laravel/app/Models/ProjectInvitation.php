<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class ProjectInvitation extends Model
{
    public $incrementing = false;
    protected $keyType = 'string';

    protected $fillable = [
        'id',
        'project_id',
        'project_title',
        'invited_student_id',
        'inviter_student_id',
        'inviter_name',
        'role_offered',
        'message',
        'status',
        'decline_reason',
    ];

    public function project()
    {
        return $this->belongsTo(Project::class, 'project_id');
    }

    public function invitedStudent()
    {
        return $this->belongsTo(Student::class, 'invited_student_id');
    }

    public function inviterStudent()
    {
        return $this->belongsTo(Student::class, 'inviter_student_id');
    }
}
