import { SchoolClassesForm, schoolClassesSchema } from '@/schemas/school-classes.schema';
import { Major } from '@/types/major.type';
import { useForm } from '@inertiajs/react';
import { FormEvent } from 'react';
import FormSchoolClasses from './form-school-classes';

interface Props {
  onSuccess: () => void;
  majors: Major[];
}

const CreateFormSchoolClasses = ({ onSuccess, majors }: Props) => {
  const form = useForm<SchoolClassesForm>({
    name: '',
    grade: '',
    major_id: '',
  });

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const result = schoolClassesSchema.safeParse(form.data);

    if (!result.success) {
      form.clearErrors();

      result.error.issues.forEach((issue) => {
        const field = issue.path[0];

        if (field) {
          form.setError(field as keyof SchoolClassesForm, issue.message);
        }
      });

      return;
    }

    form.post(route('school-classes.store'), {
      onSuccess,
    });
  };

  return <FormSchoolClasses form={form} onSubmit={handleSubmit} majors={majors} />;
};

export default CreateFormSchoolClasses;
