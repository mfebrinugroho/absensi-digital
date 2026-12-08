import { MajorsForm, majorsSchema } from '@/schemas/majors.schema';
import { Major } from '@/types/major.type';
import { useForm } from '@inertiajs/react';
import { FormEvent } from 'react';
import FormMajors from './form-majors';

interface Props {
  onSuccess: () => void;
  major: Major | null;
}

const EditFormMajor = ({ onSuccess, major }: Props) => {
  const form = useForm<MajorsForm>({
    code: major?.code || '',
    name: major?.name || '',
  });

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const result = majorsSchema.safeParse(form.data);

    if (!result.success) {
      form.clearErrors();

      result.error.issues.forEach((issue) => {
        const field = issue.path[0];

        if (field) {
          form.setError(field as keyof MajorsForm, issue.message);
        }
      });

      return;
    }

    form.put(route('majors.update', major?.id), {
      onSuccess,
    });
  };

  return <FormMajors form={form} onSubmit={handleSubmit} />;
};

export default EditFormMajor;
