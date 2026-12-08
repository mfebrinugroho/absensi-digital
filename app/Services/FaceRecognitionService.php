<?php

namespace App\Services;

use Illuminate\Http\UploadedFile;
use Illuminate\Support\Facades\Http;
use RuntimeException;

class FaceRecognitionService
{
    public function register(array $images): array
    {
        $request = Http::timeout(60);

        foreach ($images as $index => $image) {
            $request->attach(
                'images',
                file_get_contents($image->getRealPath()),
                "face-{$index}.jpg"
            );
        }

        $response = $request->post(
            config('services.face_recognition.url') . '/register'
        );

        if ($response->failed()) {
            throw new RuntimeException(
                'Python Face Recognition gagal memproses gambar.'
            );
        }

        $embedding = $response->json('embedding');

        if (! is_array($embedding) || empty($embedding)) {
            throw new RuntimeException(
                'Embedding wajah tidak valid.'
            );
        }

        return $embedding;
    }

    public function recognize(UploadedFile $image): array
    {
        $response = Http::timeout(60)
            ->attach(
                'image',
                file_get_contents($image->getRealPath()),
                $image->getClientOriginalName()
            )
            ->post(
                config('services.face_recognition.url') . '/recognize'
            );

        if ($response->failed()) {
            throw new RuntimeException(
                'Python gagal memproses wajah.'
            );
        }

        $embedding = $response->json('embedding');

        if (! is_array($embedding) || empty($embedding)) {
            throw new RuntimeException(
                'Embedding wajah tidak valid.'
            );
        }

        return $embedding;
    }

    public function cosineSimilarity(
        array $a,
        array $b
    ): float {
        if (count($a) !== count($b)) {
            throw new RuntimeException(
                'Dimensi embedding tidak sama.'
            );
        }

        $dotProduct = 0;
        $normA = 0;
        $normB = 0;

        foreach ($a as $i => $value) {
            $dotProduct += $value * $b[$i];
            $normA += $value ** 2;
            $normB += $b[$i] ** 2;
        }

        if ($normA == 0 || $normB == 0) {
            throw new RuntimeException(
                'Embedding tidak valid.'
            );
        }

        return $dotProduct / (
            sqrt($normA) * sqrt($normB)
        );
    }
}
