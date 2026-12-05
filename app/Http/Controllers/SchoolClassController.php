<?php

namespace App\Http\Controllers;

use App\Http\Requests\SchoolClassRequest;
use App\Models\SchoolClass;
use App\Services\SchoolClassService;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Inertia\Response;

class SchoolClassController extends Controller
{
    public function __construct(private readonly SchoolClassService $schoolClassService) {}

    public function index(Request $request): Response
    {
        $perPage = $request->integer('per_page', 5);
        $search = $request->string('search')->toString();

        $sort = $request->string('sort')->toString();
        $direction = $request->string('direction', 'asc')->toString();

        return Inertia::render('school-classes/index', [
            'schoolClasses' => $this->schoolClassService->paginate(
                $perPage,
                $search,
                $sort,
                $direction
            ),
            'statistics' => [
                'total_classes' => SchoolClass::count(),
                'total_majors' => SchoolClass::query()
                    ->whereNotNull('major')
                    ->where('major', '!=', '')
                    ->distinct()
                    ->count('major'),
            ],
            'filters' => [
                'search' => $search,
                'per_page' => $perPage,
                'sort' => $sort,
                'direction' => $direction
            ],
        ]);
    }

    public function store(SchoolClassRequest $request): RedirectResponse
    {
        $validatedData = $request->validated();

        $this->schoolClassService->create($validatedData);

        return redirect()
            ->route('school-classes.index')
            ->with('success', 'Kelas berhasil ditambahkan.');
    }

    public function update(SchoolClassRequest $request, SchoolClass $schoolClass): RedirectResponse
    {
        $validatedData = $request->validated();

        $this->schoolClassService->update($schoolClass, $validatedData);

        return redirect()
            ->route('school-classes.index')
            ->with('success', 'Kelas berhasil diperbarui.');
    }

    public function destroy(SchoolClass $schoolClass): RedirectResponse
    {
        if (! $this->schoolClassService->delete($schoolClass)) {
            return redirect()
                ->route('school-classes.index')
                ->with('error', 'Kelas tidak dapat dihapus karena masih memiliki siswa.');
        }

        return redirect()
            ->route('school-classes.index')
            ->with('success', 'Kelas berhasil dihapus.');
    }

    public function show(SchoolClass $schoolClass)
    {
        return Inertia::render('school-classes/show', [
            'schoolClass' => $schoolClass,
        ]);
    }
}
