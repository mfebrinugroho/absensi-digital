import { SchoolClassesForm, schoolClassesSchema } from '@/schemas/school-classes.schema';
import { useForm } from '@inertiajs/react';
import { FormEvent } from 'react';
import FormSchoolClasses from './form-school-classes';

interface Props {
  onSuccess: () => void;
}

const CreateFormSchoolClasses = ({ onSuccess }: Props) => {
  const form = useForm<SchoolClassesForm>({
    name: '',
    grade: '',
    major: '',
    room: '',
  });

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const result = schoolClassesSchema.safeParse(form.data);

    if (!result.success) {
      form.clearErrors();

      const errors = result.error.flatten().fieldErrors;

      Object.entries(errors).forEach(([field, messages]) => {
        if (messages?.length) {
          form.setError(field as keyof SchoolClassesForm, messages[0]);
        }
      });

      return;
    }

    form.post(route('school-classes.store'), {
      onSuccess,
    });
  };

  return <FormSchoolClasses form={form} onSubmit={handleSubmit} />;
};

export default CreateFormSchoolClasses;
