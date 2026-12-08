<?php

namespace App\Services;

use App\Models\SchoolClass;
use Illuminate\Contracts\Pagination\LengthAwarePaginator;
use Illuminate\Database\Eloquent\Collection;

class SchoolClassService
{
    public function paginate(
        int $perPage = 10,
        string $search = '',
        string $sort = 'updated_at',
        string $direction = 'desc'
    ): LengthAwarePaginator {

        $sortableColumns = [
            'name',
            'grade',
            'major',
            'updated_at',
        ];

        $query = SchoolClass::query()
            ->with('major:id,name')
            ->withCount('students')
            ->when($search, function ($query, $search) {
                $query->where(function ($query) use ($search) {
                    $query->whereLike('name',  "%{$search}%")
                        ->orWhereLike('grade',  "%{$search}%")
                        ->orWhereHas('major', function ($query) use ($search) {
                            $query->whereLike('name',  "%{$search}%");
                        });
                });
            });

        if (in_array($sort, $sortableColumns, true)) {
            $direction = in_array($direction, ['asc', 'desc'], true)
                ? $direction
                : 'asc';

            $query->orderBy($sort, $direction);
        } else {
            $query->orderBy('updated_at', 'desc');
        }

        return $query->paginate($perPage)->onEachSide(1)->withQueryString();
    }

    public function create(array $data): SchoolClass
    {
        $schoolClass = SchoolClass::create($data);

        return $schoolClass;
    }

    public function update(SchoolClass $schoolClass, array $data): SchoolClass
    {
        $schoolClass->update($data);

        return $schoolClass->refresh();
    }

    public function delete(SchoolClass $schoolClass): bool
    {
        if ($schoolClass->students()->exists()) {
            return false;
        }

        return $schoolClass->delete();
    }

    public function getAll(): Collection
    {
        return SchoolClass::select('id', 'name', 'major_id')
            ->with('major:id,name')
            ->orderBy('name', 'asc')
            ->get();
    }
}
