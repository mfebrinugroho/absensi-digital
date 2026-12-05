<?php

namespace App\Http\Controllers;

use App\Models\Attendance;
use App\Models\SchoolClass;
use Illuminate\Http\Request;

class AttendanceController extends Controller
{
    public function scan(Request $request)
    {
        $validated = $request->validate([
            'uuid' => [
                'required',
                'uuid',
                'exists:school_classes,uuid',
            ],
        ]);

        $schoolClass = SchoolClass::where(
            'uuid',
            $validated['uuid']
        )->firstOrFail();

        $attendance = Attendance::firstOrCreate(
            [
                'school_class_id' => $schoolClass->id,
                'date' => now()->toDateString(),
            ],
            [
                'time' => now()->format('H:i:s'),
                'status' => 'present',
            ]
        );

        if (!$attendance->wasRecentlyCreated) {
            return response()->json([
                'success' => false,
                'message' => 'Siswa sudah melakukan absensi hari ini.',
            ], 422);
        }

        return response()->json([
            'success' => true,
            'message' => 'Absensi berhasil dicatat.',
            'data' => [
                'student' => $schoolClass->name,
                'time' => $attendance->time,
                'status' => $attendance->status,
            ],
        ]);
    }
}
