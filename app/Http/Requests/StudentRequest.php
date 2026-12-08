<?php

namespace App\Http\Requests;

use Illuminate\Contracts\Validation\ValidationRule;
use Illuminate\Foundation\Http\FormRequest;
use Illuminate\Validation\Rule;

class StudentRequest extends FormRequest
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
        $student = $this->route('student');

        return [
            'nis' => [
                'required',
                'string',
                'max:20',
                Rule::unique('students', 'nis')->ignore($student?->id),
            ],
            'name' => ['required', 'string', 'max:100'],
            'gender' => ['required', Rule::in(['male', 'female'])],
            'school_class_id' => ['required', 'integer', 'exists:school_classes,id'],
            'photo' => ['nullable', 'string'],
            'status' => ['sometimes', Rule::in(['active', 'inactive', 'graduated'])],
        ];
    }

    /**
     * Get the validation error messages.
     *
     * @return array<string, string>
     */
    public function messages(): array
    {
        return [
            'nis.required' => 'NIS wajib diisi.',
            'nis.string' => 'NIS harus berupa teks.',
            'nis.max' => 'NIS maksimal 20 karakter.',
            'nis.unique' => 'NIS sudah digunakan oleh siswa lain.',

            'name.required' => 'Nama siswa wajib diisi.',
            'name.string' => 'Nama siswa harus berupa teks.',
            'name.max' => 'Nama siswa maksimal 100 karakter.',

            'gender.required' => 'Jenis kelamin wajib dipilih.',
            'gender.in' => 'Jenis kelamin harus laki-laki atau perempuan.',

            'school_class_id.required' => 'Kelas wajib dipilih.',
            'school_class_id.integer' => 'Kelas yang dipilih tidak valid.',
            'school_class_id.exists' => 'Kelas yang dipilih tidak ditemukan.',

            'photo.string' => 'Path foto harus berupa teks.',

            'status.in' => 'Status siswa harus aktif, tidak aktif, atau lulus.',
        ];
    }
}
