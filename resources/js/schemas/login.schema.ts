import z from 'zod';

export const loginSchema = z.object({
    email: z.string().min(3, 'Nama minimal 3 karakter'),
    password: z.string().min(3, 'Password minimal 3 karakter'),
});

export type LoginFormProps = z.infer<typeof loginSchema>;
