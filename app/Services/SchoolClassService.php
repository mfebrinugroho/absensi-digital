<?php

namespace App\Services;

use App\Models\SchoolClass;
use Illuminate\Contracts\Pagination\LengthAwarePaginator;

class SchoolClassService
{
    /**
     * Return a paginated list of classes with their student counts.
     */
    public function paginate(
        int $perPage = 10,
        string $search = '',
        string $sort = 'name',
        string $direction = 'asc'
    ): LengthAwarePaginator {

        $sortableColumns = [
            'name',
            'grade',
            'major',
            'room',
        ];

        $query = SchoolClass::query()
            ->withCount('students')
            ->when($search, function ($query, $search) {
                $query->where(function ($query) use ($search) {
                    $query->where('name', 'like', "%{$search}%")
                        ->orWhere('grade', 'like', "%{$search}%");
                });
            });

        if (in_array($sort, $sortableColumns, true)) {
            $direction = in_array($direction, ['asc', 'desc'], true)
                ? $direction
                : 'asc';

            $query->orderBy($sort, $direction);
        }

        return $query->paginate($perPage)->onEachSide(1)->withQueryString();
    }

    /**
     * Create a school class from validated request data.
     *
     * @param array{name: string, grade: string, major?: string|null, room?: string|null} $data
     */
    public function create(array $data): SchoolClass
    {
        $schoolClass = SchoolClass::create($data);

        return $schoolClass;
        // return SchoolClass::query()->create($data);
    }

    /**
     * Update a school class from validated request data.
     *
     * @param array{name: string, grade: string, major?: string|null, room?: string|null} $attributes
     */
    public function update(SchoolClass $schoolClass, array $attributes): SchoolClass
    {
        $schoolClass->update($attributes);

        return $schoolClass->refresh();
    }

    /**
     * Delete a school class.
     */
    public function delete(SchoolClass $schoolClass): bool
    {
        if ($schoolClass->students()->exists()) {
            return false;
        }

        return (bool) $schoolClass->delete();
    }
}
