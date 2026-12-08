<?php

namespace App\Http\Controllers;

use App\Http\Requests\MajorRequest;
use App\Models\Major;
use App\Services\MajorService;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Inertia\Response;

class MajorController extends Controller
{
    public function __construct(private readonly MajorService $majorService) {}

    public function index(Request $request): Response
    {
        $perPage = $request->integer('per_page', 5);
        $search = $request->string('search')->toString();

        $sort = $request->string('sort')->toString();
        $direction = $request->string('direction', 'asc')->toString();

        return Inertia::render('majors/index', [
            'majors' => $this->majorService->paginate(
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


    public function store(MajorRequest $request)
    {
        $validatedData = $request->validated();

        $this->majorService->create($validatedData);

        return redirect()
            ->route('majors.index')
            ->with('success', 'Jurusan berhasil ditambahkan.');
    }

    public function update(MajorRequest $request, Major $major): RedirectResponse
    {
        $validatedData = $request->validated();

        $this->majorService->update($major, $validatedData);

        return redirect()
            ->route('majors.index')
            ->with('success', 'Jurusan berhasil diperbaharui.');
    }

    public function destroy(Major $major): RedirectResponse
    {
        if (! $this->majorService->delete($major)) {
            return redirect()
                ->route('majors.index')
                ->with('error', 'Jurusan tidak dapat dihapus karena masih memiliki kelas.');
        }

        return redirect()
            ->route('majors.index')
            ->with('success', 'Jurusan berhasil dihapus.');
    }
}
