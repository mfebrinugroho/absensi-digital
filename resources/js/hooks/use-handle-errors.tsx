import { useCallback } from 'react';
import { ZodError } from 'zod';

type SetError<T extends Record<string, any>> = (field: keyof T, message: string) => void;

export function useHandleErrors<T extends Record<string, any>>(setError: SetError<T>, clearErrors: () => void) {
    const handleErrors = useCallback(
        (error: ZodError) => {
            clearErrors();

            const errors = error.flatten().fieldErrors;

            Object.entries(errors).forEach(([field, messages]) => {
                if (messages?.length) {
                    setError(field as keyof T, messages[0]);
                }
            });
        },
        [setError, clearErrors],
    );

    return handleErrors;
}
