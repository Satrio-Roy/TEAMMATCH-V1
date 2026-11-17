<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class ProjectMember extends Model
{
    protected $fillable = [
        'project_id',
        'student_id',
        'name',
        'role',
    ];

    public function project()
    {
        return $this->belongsTo(Project::class, 'project_id');
    }

    public function student()
    {
        return $this->belongsTo(Student::class, 'student_id');
    }
}
