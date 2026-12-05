<?php

namespace App\Services;

use App\Models\Student;
use Illuminate\Contracts\Pagination\LengthAwarePaginator;

class StudentService
{
    public function paginate(
        int $perPage = 10,
        string $search = '',
        string $sort = 'updated_at',
        string $direction = 'desc'
    ): LengthAwarePaginator {

        $sortableColumns = [
            'nis',
            'name',
            'updated_at',
        ];

        $query = Student::query()
            ->when($search, function ($query, $search) {
                $query->where(function ($query) use ($search) {
                    $query->where('nis', 'like', "%{$search}%")
                        ->orWhere('name', 'like', "%{$search}%")
                        ->orWhere('address', 'like', "%{$search}%");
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

    public function create(array $data): Student
    {
        $student = Student::create($data);

        return $student;
    }

    public function update(Student $student, array $data): Student
    {
        $student->update($data);

        return $student->refresh();
    }

    public function delete(Student $student): bool
    {
        if ($student->schoolClass()->exists()) {
            return false;
        }

        return (bool) $student->delete();
    }
}
