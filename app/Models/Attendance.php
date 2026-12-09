<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Attendance extends Model
{
    protected $fillable = [
        'student_id',
        'attendance_date',
        'check_in',
        'status',
        'similarity'
    ];

    protected function casts(): array
    {
        return [
            'attendance_date' => 'date',
            'time' => 'datetime',
            'similarity' => 'float',
        ];
    }

    public function student()
    {
        return $this->belongsTo(Student::class);
    }
}
