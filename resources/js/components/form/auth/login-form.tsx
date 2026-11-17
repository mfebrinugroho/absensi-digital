import InputError from '@/components/input-error';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Field, FieldGroup, FieldLabel } from '@/components/ui/field';
import { Input } from '@/components/ui/input';
import { useHandleErrors } from '@/hooks/use-handle-errors';
import { cn } from '@/lib/utils';
import { LoginFormProps, loginSchema } from '@/schemas/login.schema';
import { useForm } from '@inertiajs/react';
import { ArrowRight, Lock, User } from 'lucide-react';
import { FormEvent } from 'react';

export function LoginForm({ className, ...props }: React.ComponentProps<'div'>) {
    const form = useForm<LoginFormProps>({
        email: '',
        password: '',
    });

    const handleErrors = useHandleErrors<LoginFormProps>(form.setError, form.clearErrors);

    const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
        e.preventDefault();

        const result = loginSchema.safeParse(form.data);

        if (!result.success) {
            handleErrors(result.error);
            return;
        }

        form.post(route('login'), {
            onError: () => {
                form.reset('password');
            },
        });
    };

    return (
        <div className={cn('flex flex-col gap-6', className)} {...props}>
            <Card className="bg-background overflow-hidden p-0">
                <CardContent className="grid p-0 md:grid-cols-2">
                    <form className="p-6 md:p-8" onSubmit={handleSubmit}>
                        <FieldGroup>
                            <div className="flex flex-col items-start gap-2">
                                <h1 className="text-neutral text-2xl font-bold">Selamat Datang</h1>
                                <p className="text-muted-foreground text-md md:text-sm">Silakan masuk menggunakan akun madrasah Anda.</p>
                            </div>
                            <Field>
                                <FieldLabel htmlFor="email" className="block text-sm font-semibold text-slate-700">
                                    Email
                                </FieldLabel>
                                <div className="relative">
                                    <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3.5 text-slate-400">
                                        <User className="top-0 h-5 w-5" />
                                    </div>
                                    <Input
                                        id="email"
                                        type="email"
                                        value={form.data.email}
                                        onChange={(e) => form.setData('email', e.target.value)}
                                        placeholder="Masukkan email anda.."
                                        className="w-full rounded-xl border border-slate-200 bg-slate-50 py-3 pr-4 pl-10 text-sm transition-all duration-200 focus:bg-white focus:ring-2 focus:ring-emerald-500 focus:outline-none"
                                    />
                                    <InputError message={form.errors.email} />
                                </div>
                            </Field>
                            <Field>
                                <div className="flex items-center">
                                    <FieldLabel htmlFor="password" className="block text-sm font-semibold text-slate-700">
                                        Password
                                    </FieldLabel>
                                    <a href="#" className="text-muted-foreground ml-auto text-xs underline-offset-2 hover:underline">
                                        Forgot your password?
                                    </a>
                                </div>
                                <div className="relative">
                                    <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3.5 text-slate-400">
                                        <Lock className="h-5 w-5" />
                                    </div>

                                    <Input
                                        type="password"
                                        id="password"
                                        value={form.data.password}
                                        onChange={(e) => form.setData('password', e.target.value)}
                                        placeholder="••••••••"
                                        className="w-full rounded-xl border border-slate-200 bg-slate-50 py-3 pr-4 pl-10 text-sm transition-all duration-200 focus:bg-white focus:ring-2 focus:ring-emerald-500 focus:outline-none"
                                    />
                                    <InputError message={form.errors.password} />
                                </div>
                            </Field>
                            <Field>
                                <Button
                                    type="submit"
                                    className="group flex w-full items-center justify-center space-x-2 rounded-lg bg-emerald-700 px-4 py-3.5 text-sm font-semibold text-white shadow-lg shadow-emerald-700/20 transition-all duration-200 hover:bg-emerald-800 hover:shadow-emerald-700/30 active:bg-emerald-900"
                                >
                                    <span>Masuk Kebanggaan Madrasah</span>
                                    <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                                </Button>
                            </Field>
                            <div className="mt-2 border-t border-slate-100 pt-4 text-center text-xs text-slate-400">
                                &copy; 2026 MFN. Sistem Absensi Digital.
                            </div>
                        </FieldGroup>
                    </form>
                    <div className="bg-muted relative hidden md:block">
                        <img
                            src="https://pub-86e881ff63614287bc220738e7947bc5.r2.dev/images/siswa.avif"
                            alt="Image"
                            className="absolute inset-0 h-full w-full overflow-clip object-cover"
                        />
                    </div>
                </CardContent>
            </Card>
        </div>
    );
}
