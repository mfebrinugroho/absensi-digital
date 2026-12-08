import z from 'zod';

export const schoolClassesSchema = z.object({
  name: z.string().min(3, 'Nama minimal 3 karakter'),
  grade: z.string().min(1, 'Tingkatan harus diisi').transform(Number).pipe(z.number().min(1, 'Tingkatan harus diisi')),
  major_id: z.string().min(1, 'Jurusan harus dipilih').transform(Number).pipe(z.number().min(1, 'Jurusan harus dipilih')),
});

export type SchoolClassesForm = z.input<typeof schoolClassesSchema>;
