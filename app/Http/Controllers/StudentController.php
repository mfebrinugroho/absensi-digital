<?php

namespace App\Http\Controllers;

use App\Http\Requests\StudentRequest;
use App\Models\Student;
use App\Services\SchoolClassService;
use App\Services\StudentService;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Inertia\Response;

class StudentController extends Controller
{
    public function __construct(
        private readonly StudentService $studentService,
        private readonly SchoolClassService $schoolClassService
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
    public function create(): Response
    {
        return Inertia::render('students/create', [
            'schoolClasses' => $this->schoolClassService->getAll(),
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
    public function edit(Student $student)
    {
        //
    }

    /**
     * Update the specified resource in storage.
     */
    public function update(Request $request, Student $student)
    {
        //
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(Student $student): RedirectResponse
    {
        if (! $this->studentService->delete($student)) {
            return redirect()
                ->route('students.index')
                ->with('error', 'Siswa tidak dapat dihapus karena masih memiliki catatan kehadiran.');
        }

        return redirect()
            ->route('students.index')
            ->with('success', 'Siswa berhasil dihapus.');
    }
}
