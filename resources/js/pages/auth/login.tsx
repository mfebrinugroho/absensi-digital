import { Head } from '@inertiajs/react';

import { LoginForm } from '@/components/form/auth/login-form';
import AuthLayout from '@/layouts/auth-layout';

// interface LoginForma {
//     email: string;
//     password: string;
//     remember: boolean;
// }

// interface LoginProps {
//     status?: string;
//     canResetPassword: boolean;
// }

export default function Login() {
    return (
        <AuthLayout>
            <Head title="Log in" />

            <LoginForm />
        </AuthLayout>
    );
}
