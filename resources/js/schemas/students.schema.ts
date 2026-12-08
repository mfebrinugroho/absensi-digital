import z from 'zod';

export const studentsSchema = z.object({
  nis: z.string().min(1, 'NIS harus diisi').max(20, 'NIS maksimal 20 karakter'),
  name: z.string().min(1, 'Nama harus diisi').max(100, 'Nama maksimal 100 karakter'),
  gender: z.string().min(1, 'Jenis kelamin harus dipilih'),
  school_class_id: z.string().min(1, 'Kelas harus dipilih').transform(Number).pipe(z.number().min(1, 'Kelas harus dipilih')),
  status: z.string().min(1, 'Status harus dipilih'),
});

export type StudentsForm = z.input<typeof studentsSchema>;
