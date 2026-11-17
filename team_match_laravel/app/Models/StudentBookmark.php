<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class StudentBookmark extends Model
{
    protected $fillable = [
        'student_id',
        'type',
        'item_id',
        'has_reminder',
    ];

    protected $casts = [
        'has_reminder' => 'boolean',
    ];

    public function student()
    {
        return $this->belongsTo(Student::class, 'student_id');
    }
}
