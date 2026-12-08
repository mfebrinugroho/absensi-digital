import z from 'zod';

export const schoolClassesSchema = z.object({
  name: z.string().min(3, 'Nama minimal 3 karakter'),
  grade: z.coerce.number().min(1, 'Tingkatan harus diisi'),
  major_id: z.coerce.number().positive('Jurusan harus diisi'),
});

export type SchoolClassesForm = z.infer<typeof schoolClassesSchema>;
