<?php

namespace App\Services;

use App\Models\Attendance;
use Illuminate\Contracts\Pagination\LengthAwarePaginator;

class AttendanceService
{
  public function paginate(
    int $perPage = 10,
    string $search = '',
    string $sort = 'updated_at',
    string $direction = 'desc'
  ): LengthAwarePaginator {

    $sortableColumns = [
      'attendance_date',
      'check_in',
      'updated_at',
    ];

    $query = Attendance::query()
      ->when($search, function ($query, $search) {
        $query->where(function ($query) use ($search) {
          $query->whereLike('attendance_date', "%{$search}%")
            ->orWhereLike('check_in', "%{$search}%");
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
}
