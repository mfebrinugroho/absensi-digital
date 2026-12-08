import z from 'zod';

export const majorsSchema = z.object({
  code: z.string().min(1, 'Kode harus diisi').max(3, 'Kode maksimal 3 karakter'),
  name: z.string().min(1, 'Nama harus diisi').max(100, 'Nama maksimal 100 karakter'),
});

export type MajorsForm = z.infer<typeof majorsSchema>;
