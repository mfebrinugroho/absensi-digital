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
        return [
            'name' => ['required', 'string', 'max:50'],
            'grade' => ['required', 'integer'],
            'major_id' => ['required', 'integer', 'exists:majors,id'],
        ];
    }

    public function messages(): array
    {
        return [
            'name.required' => 'Nama Kelas wajib diisi.',
            'name.max' => 'Nama Kelas maksimal 50 karakter.',

            'grade.required' => 'Kelas wajib diisi.',
            'grade.integer' => 'Kelas yang dipilih tidak valid.',

            'major.required' => 'Jurusan Kelas wajib diisi.',
            'major_id.integer' => 'Jurusan kelas yang dipilih tidak valid.',
            'major_id.exists' => 'Jurusan kelas yang dipilih tidak ditemukan.',
        ];
    }
}
