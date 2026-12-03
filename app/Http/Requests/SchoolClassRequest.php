<?php

namespace App\Http\Requests;

use Illuminate\Foundation\Http\FormRequest;
use Illuminate\Validation\Rule;

class SchoolClassRequest extends FormRequest
{
    /**
     * Determine if the user is authorized to make this request.
     */
    public function authorize(): bool
    {
        return true;
    }

    /**
     * Get the validation rules that apply to the request.
     *
     * @return array<string, ValidationRule|array<mixed>|string>
     */
    public function rules(): array
    {
        $schoolClass = $this->route('school_class');

        return [
            'name' => ['required', 'string', 'max:50'],
            'grade' => ['required', 'string', 'max:20'],
            'major' => ['nullable', 'string', 'max:100'],
            'room' => [
                'nullable',
                'string',
                'max:50',
                Rule::unique('school_classes', 'room')
                    ->ignore($schoolClass?->id),
            ],
        ];
    }

    public function messages(): array
    {
        return [
            'name.required' => 'Nama Kelas wajib diisi.',
            'name.max' => 'Nama Kelas maksimal 50 karakter.',
            'grade.required' => 'Kelas wajib diisi.',
            'grade.max' => 'Kelas maksimal 50 karakter.',
            'major.required' => 'Jurusan Kelas wajib diisi.',
            'major.max' => 'Jurusan Kelas maksimal 50 karakter.',
            'room.required' => 'Ruang Kelas wajib diisi.',
            'room.max' => 'Ruang Kelas maksimal 50 karakter.',
            'room.unique' => 'Ruangan ini sudah digunakan oleh kelas lain.',
        ];
    }
}
