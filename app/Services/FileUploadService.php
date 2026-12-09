<?php

namespace App\Services;

use Illuminate\Http\UploadedFile;
use Illuminate\Support\Facades\Storage;
use Illuminate\Support\Str;

class FileUploadService
{
  protected string $disk = 'r2';

  public function upload(UploadedFile $file, string $folder): string
  {
    $extension = $file->extension();
    $filename = Str::uuid() . '.' . $extension;

    return $file->storeAs($folder, $filename,  $this->disk);
  }

  public function delete(?string $path): void
  {
    if (!$path) {
      return;
    }

    Storage::disk($this->disk)->delete($path);
  }

  public function replace(?string $oldPath, UploadedFile $file, string $folder): string
  {
    $newPath = $this->upload($file, $folder);

    if ($oldPath && $oldPath !== $newPath) {
      $this->delete($oldPath);
    }

    return $newPath;
  }
}
