<?php

namespace App\Services;

use App\Models\Major;
use Illuminate\Contracts\Pagination\LengthAwarePaginator;
use Illuminate\Support\Collection;

class MajorService
{
  public function paginate(
    int $perPage = 10,
    string $search = '',
    string $sort = 'updated_at',
    string $direction = 'desc'
  ): LengthAwarePaginator {

    $sortableColumns = [
      'code',
      'name',
      'updated_at',
    ];

    $query = Major::query()
      ->when($search, function ($query, $search) {
        $query->where(function ($query) use ($search) {
          $query->whereLike('code', "%{$search}%")
            ->orWhereLike('name', "%{$search}%");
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

  public function create(array $data): Major
  {
    $major = Major::create($data);

    return $major;
  }

  public function update(Major $major, array $data): Major
  {
    $major->update($data);

    return $major->refresh();
  }

  public function delete(Major $major): bool
  {
    if ($major->schoolClasses()->exists()) {
      return false;
    }

    return $major->delete();
  }

  public function getAll(): Collection
  {
    return Major::select('id', 'code', 'name')
      ->orderBy('name', 'asc')
      ->get();
  }
}
