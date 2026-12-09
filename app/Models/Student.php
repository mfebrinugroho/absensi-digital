<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\SoftDeletes;
use Illuminate\Support\Str;

class Student extends Model
{
    use SoftDeletes;

    protected $fillable = [
        'uuid',
        'nis',
        'name',
        'gender',
        'school_class_id',
        'photo',
        'status',
        'face_embedding'
    ];

    protected $appends = [
        'photo_url',
    ];

    public function getPhotoUrlAttribute(): string
    {
        $photoPath = $this->photo
            ?: 'absence-digital/user-photo.png';

        return rtrim(config('filesystems.disks.r2.url'), '/')
            . '/' . $photoPath;
    }

    protected static function booted(): void
    {
        static::creating(function ($schoolClass) {
            $schoolClass->uuid = (string) Str::uuid();
        });
    }

    public function getRouteKeyName(): string
    {
        return 'uuid';
    }

    protected function casts(): array
    {
        return [
            'face_embedding' => 'encrypted:array',
        ];
    }

    public function schoolClass(): BelongsTo
    {
        return $this->belongsTo(SchoolClass::class);
    }

    public function attendances()
    {
        return $this->hasMany(Attendance::class);
    }
}
