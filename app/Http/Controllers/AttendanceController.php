<?php

namespace App\Http\Controllers;

use App\Models\Attendance;
use App\Models\Student;
use App\Services\AttendanceService;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Inertia\Response;

class AttendanceController extends Controller
{
    public function __construct(
        private readonly AttendanceService $attendanceService
    ) {}
    public function index(Request $request): Response
    {
        $perPage = $request->integer('per_page', 5);
        $search = $request->string('search')->toString();

        $sort = $request->string('sort')->toString();
        $direction = $request->string('direction', 'asc')->toString();

        return Inertia::render('attendances/index', [
            'attendances' => $this->attendanceService->paginate(
                $perPage,
                $search,
                $sort,
                $direction
            ),
            'filters' => [
                'search' => $search,
                'per_page' => $perPage,
                'sort' => $sort,
                'direction' => $direction
            ],
        ]);
    }

    public function scan(Request $request)
    {
        $validated = $request->validate([
            'uuid' => [
                'required',
                'uuid',
                'exists:students,uuid',
            ],
        ]);

        $student = Student::where(
            'uuid',
            $validated['uuid']
        )->firstOrFail();

        $attendance = Attendance::firstOrCreate(
            [
                'student_id' => $student->id,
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
                'student' => $student->name,
                'time' => $attendance->time,
                'status' => $attendance->status,
            ],
        ]);
    }
}
