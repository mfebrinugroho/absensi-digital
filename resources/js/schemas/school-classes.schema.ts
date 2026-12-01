import z from 'zod';

export const schoolClassesSchema = z.object({
  name: z.string().min(3, 'Nama minimal 3 karakter'),
  grade: z.string().min(1, 'Tingkatan harus diisi'),
  major: z.string().min(1, 'Jurusan harus diisi'),
  room: z.string().min(1, 'Ruangan harus diisi'),
});

export type SchoolClassesForm = z.infer<typeof schoolClassesSchema>;
