import z from 'zod';

export const studentsSchema = z.object({
  nis: z.string().min(1, 'NIS harus diisi').max(20, 'NIS maksimal 20 karakter'),
  nisn: z.string().max(20, 'NISN maksimal 20 karakter').nullable(),
  name: z.string().min(1, 'Nama harus diisi').max(100, 'Nama maksimal 100 karakter'),
  gender: z.string().min(1, 'Jenis kelamin harus dipilih'),
  birth_place: z.string().min(1, 'Tempat lahir wajib diisi').max(100, 'Tempat lahir maksimal 100 karakter'),
  birth_date: z.string().min(1, 'Tanggal lahir wajib diisi'),
  address: z.string(),
  phone: z.string().max(20, 'Nomor telepon maksimal 20 karakter'),
  email: z.union([z.email('Format email tidak valid'), z.literal('')]),
  school_class_id: z.string().min(1, 'Kelas harus dipilih'),
  parent_name: z.string().min(1, 'Nama orang tua wajib diisi').max(100, 'Nama orang tua maksimal 100 karakter'),
  parent_phone: z.string().min(1, 'Nomor telepon orang tua wajib diisi').max(20, 'Nomor telepon orang tua maksimal 20 karakter'),
  status: z.string().min(1, 'Status harus dipilih'),
});

export type StudentsForm = z.input<typeof studentsSchema>;
export type StudentsFormOutput = z.output<typeof studentsSchema>;
