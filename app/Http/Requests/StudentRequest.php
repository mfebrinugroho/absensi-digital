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
            'nisn' => [
                'nullable',
                'string',
                'max:20',
                Rule::unique('students', 'nisn')->ignore($student?->id),
            ],
            'name' => ['required', 'string', 'max:100'],
            'gender' => ['required', Rule::in(['male', 'female'])],
            'birth_place' => ['required', 'string', 'max:100'],
            'birth_date' => ['required', 'date'],
            'address' => ['nullable', 'string'],
            'phone' => ['nullable', 'string', 'max:20'],
            'email' => ['nullable', 'email', 'max:255'],
            'school_class_id' => ['required', 'integer', 'exists:school_classes,id'],
            'parent_name' => ['required', 'string', 'max:100'],
            'parent_phone' => ['required', 'string', 'max:20'],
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

            'nisn.string' => 'NISN harus berupa teks.',
            'nisn.max' => 'NISN maksimal 20 karakter.',
            'nisn.unique' => 'NISN sudah digunakan oleh siswa lain.',

            'name.required' => 'Nama siswa wajib diisi.',
            'name.string' => 'Nama siswa harus berupa teks.',
            'name.max' => 'Nama siswa maksimal 100 karakter.',

            'gender.required' => 'Jenis kelamin wajib dipilih.',
            'gender.in' => 'Jenis kelamin harus laki-laki atau perempuan.',

            'birth_place.required' => 'Tempat lahir wajib diisi.',
            'birth_place.string' => 'Tempat lahir harus berupa teks.',
            'birth_place.max' => 'Tempat lahir maksimal 100 karakter.',

            'birth_date.required' => 'Tanggal lahir wajib diisi.',
            'birth_date.date' => 'Tanggal lahir harus berupa tanggal yang valid.',

            'address.string' => 'Alamat harus berupa teks.',

            'phone.string' => 'Nomor telepon harus berupa teks.',
            'phone.max' => 'Nomor telepon maksimal 20 karakter.',

            'email.email' => 'Format email tidak valid.',
            'email.max' => 'Email maksimal 255 karakter.',

            'school_class_id.required' => 'Kelas wajib dipilih.',
            'school_class_id.integer' => 'Kelas yang dipilih tidak valid.',
            'school_class_id.exists' => 'Kelas yang dipilih tidak ditemukan.',

            'parent_name.required' => 'Nama orang tua wajib diisi.',
            'parent_name.string' => 'Nama orang tua harus berupa teks.',
            'parent_name.max' => 'Nama orang tua maksimal 100 karakter.',

            'parent_phone.required' => 'Nomor telepon orang tua wajib diisi.',
            'parent_phone.string' => 'Nomor telepon orang tua harus berupa teks.',
            'parent_phone.max' => 'Nomor telepon orang tua maksimal 20 karakter.',

            'photo.string' => 'Path foto harus berupa teks.',

            'status.in' => 'Status siswa harus aktif, tidak aktif, atau lulus.',
        ];
    }
}
