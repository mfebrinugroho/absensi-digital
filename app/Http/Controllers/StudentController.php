<?php

namespace App\Http\Controllers;

use App\Http\Requests\StudentRequest;
use App\Models\Attendance;
use App\Models\Student;
use App\Services\FaceRecognitionService;
use App\Services\FileUploadService;
use App\Services\SchoolClassService;
use App\Services\StudentService;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Carbon;
use Illuminate\Support\Facades\Log;
use Inertia\Inertia;
use Inertia\Response;
use Throwable;

class StudentController extends Controller
{
    public function __construct(
        private readonly StudentService $studentService
    ) {}

    public function index(Request $request): Response
    {
        $perPage = $request->integer('per_page', 5);
        $search = $request->string('search')->toString();

        $sort = $request->string('sort')->toString();
        $direction = $request->string('direction', 'asc')->toString();

        return Inertia::render('students/index', [
            'students' => $this->studentService->paginate(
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

    /**
     * Show the form for creating a new resource.
     */
    public function create(SchoolClassService $schoolClassService): Response
    {
        return Inertia::render('students/create', [
            'schoolClasses' => $schoolClassService->getAll(),
        ]);
    }

    /**
     * Store a newly created resource in storage.
     */
    public function store(StudentRequest $request)
    {
        $validatedData = $request->validated();

        $this->studentService->create($validatedData);

        return redirect()
            ->route('students.index')
            ->with('success', 'Siswa berhasil ditambahkan.');
    }

    /**
     * Display the specified resource.
     */
    public function show(Student $student)
    {
        return Inertia::render('students/show', [
            'student' => $student,
        ]);
    }

    /**
     * Show the form for editing the specified resource.
     */
    public function edit(Student $student, SchoolClassService $schoolClassService)
    {
        return Inertia::render('students/edit', [
            'student' => $student,
            'schoolClasses' => $schoolClassService->getAll(),
        ]);
    }

    /**
     * Update the specified resource in storage.
     */
    public function update(StudentRequest $request, Student $student): RedirectResponse
    {
        $validatedData = $request->validated();

        $this->studentService->update($student, $validatedData);

        return redirect()
            ->route('students.index')
            ->with('success', 'Siswa berhasil diperbarui.');
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(Student $student): RedirectResponse
    {
        $this->studentService->delete($student);

        return redirect()
            ->route('students.index')
            ->with('success', 'Siswa berhasil dihapus.');
    }

    public function uploadPhoto(Request $request, Student $student, FileUploadService $fileUploadService)
    {
        $request->validate([
            'photo' => [
                'required',
                'image',
                'mimes:jpg,jpeg,png,webp',
                'max:1024',
            ],
        ]);

        $file = $request->file('photo');

        $newPath = $fileUploadService->replace(
            $student->photo,
            $file,
            "absence-digital/students"
        );

        $student->update([
            'photo' => $newPath,
        ]);

        return back()->with(
            'success',
            'Foto profil berhasil diperbarui.'
        );
    }

    public function faceRegistration(Student $student)
    {
        return Inertia::render('students/face-registration', [
            'student' => $student,
        ]);
    }

    public function storeFaceRegistration(Request $request, Student $student, FaceRecognitionService $faceRecognitionService)
    {
        $validated = $request->validate([
            'images' => ['required', 'array', 'min:3', 'max:5'],
            'images.*' => [
                'required',
                'image',
                'mimes:jpg,jpeg,png',
                'max:5120',
            ],
        ]);

        try {
            $embedding = $faceRecognitionService->register(
                $validated['images']
            );

            $student->face_embedding = $embedding;
            $student->save();

            return response()->json([
                'message' => 'Registrasi wajah berhasil.',
            ]);
        } catch (Throwable $e) {
            Log::error('Face registration failed', [
                'student_uuid' => $student->uuid,
                'error' => $e->getMessage(),
            ]);

            return response()->json([
                'message' => 'Gagal memproses registrasi wajah.',
            ], 500);
        }
    }

    // Belum diuji Treshold
    // public function testRecognition(
    //     Request $request,
    //     FaceRecognitionService $faceRecognitionService
    // ) {
    //     $request->validate([
    //         'image' => ['required', 'image', 'max:5120'],
    //     ]);

    //     // Ambil embedding dari foto yang diupload
    //     $newEmbedding = $faceRecognitionService->recognize(
    //         $request->file('image')
    //     );

    //     // Ambil seluruh siswa yang sudah mendaftarkan wajah
    //     $students = Student::whereNotNull('face_embedding')->get();

    //     $results = [];

    //     foreach ($students as $student) {
    //         $similarity = $faceRecognitionService->cosineSimilarity(
    //             $newEmbedding,
    //             $student->face_embedding
    //         );

    //         $results[] = [
    //             'student' => $student->name,
    //             'similarity' => round($similarity, 4),
    //         ];
    //     }

    //     return response()->json($results);
    // }

    //Sudah diuji Treshold
    public function testRecognition(
        Request $request,
        FaceRecognitionService $faceRecognitionService
    ) {
        $request->validate([
            'image' => ['required', 'image', 'max:5120'],
        ]);

        // Ambil embedding dari foto yang diupload
        $newEmbedding = $faceRecognitionService->recognize(
            $request->file('image')
        );

        // Ambil seluruh siswa yang sudah mendaftarkan wajah
        $students = Student::whereNotNull('face_embedding')->get();

        // $threshold = 0.75;

        $results = [];

        foreach ($students as $student) {
            $similarity = $faceRecognitionService->cosineSimilarity(
                $newEmbedding,
                $student->face_embedding
            );

            $results[] = [
                'student' => $student->name,
                'similarity' => $similarity,
            ];
        }

        // Urutkan dari similarity tertinggi
        usort(
            $results,
            fn($a, $b) =>
            $b['similarity'] <=> $a['similarity']
        );

        $bestMatch = $results[0] ?? null;

        $threshold = config('services.face_recognition.threshold');

        if (
            ! $bestMatch ||
            $bestMatch['similarity'] < $threshold
        ) {
            return response()->json([
                'recognized' => false,
                'message' => 'Wajah tidak dikenali.',
            ]);
        }

        return response()->json([
            'recognized' => true,
            'student' => $bestMatch['student'],
            'similarity' => $bestMatch['similarity'],
        ]);
    }

    public function attendance(
        Request $request,
        FaceRecognitionService $faceRecognitionService
    ) {
        $request->validate([
            'image' => ['required', 'image', 'max:5120'],
        ]);

        // 1. Ambil embedding dari foto yang dikirim React
        $newEmbedding = $faceRecognitionService->recognize(
            $request->file('image')
        );

        // 2. Ambil siswa yang sudah mendaftarkan wajah
        $students = Student::whereNotNull('face_embedding')->get();

        $bestMatch = null;
        $highestSimilarity = -1;

        // 3. Cari siswa dengan similarity tertinggi
        foreach ($students as $student) {
            $similarity = $faceRecognitionService->cosineSimilarity(
                $newEmbedding,
                $student->face_embedding
            );

            if ($similarity > $highestSimilarity) {
                $highestSimilarity = $similarity;
                $bestMatch = $student;
            }
        }

        // 4. Periksa apakah wajah memenuhi threshold
        $threshold = config('services.face_recognition.threshold', 0.7);

        if (
            ! $bestMatch ||
            $highestSimilarity < $threshold
        ) {
            return response()->json([
                'success' => false,
                'recognized' => false,
                'message' => 'Wajah tidak dikenali.',
            ], 422);
        }

        // 5. Tentukan tanggal absensi
        $today = Carbon::today();

        // 6. Periksa apakah siswa sudah absen hari ini
        $alreadyPresent = Attendance::where(
            'student_id',
            $bestMatch->id
        )
            ->whereDate('date', $today)
            ->exists();

        if ($alreadyPresent) {
            return response()->json([
                'success' => false,
                'recognized' => true,
                'message' => 'Siswa sudah melakukan absensi hari ini.',
                'student' => $bestMatch->name,
            ], 409);
        }

        // 7. Simpan absensi
        $attendance = Attendance::create([
            'student_id' => $bestMatch->id,
            'date' => $today,
            'status' => 'present',
            'similarity' => $highestSimilarity,
            'time' => now(),
        ]);

        return response()->json([
            'success' => true,
            'recognized' => true,
            'message' => 'Absensi berhasil dicatat.',
            'student' => $bestMatch->name,
            'similarity' => round($highestSimilarity, 4),
            'attendance' => $attendance,
        ]);
    }
}
