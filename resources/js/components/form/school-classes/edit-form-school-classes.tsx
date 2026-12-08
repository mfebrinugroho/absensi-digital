import { SchoolClassesForm, schoolClassesSchema } from '@/schemas/school-classes.schema';
import { SchoolClass } from '@/types/school-class.type';
import { useForm } from '@inertiajs/react';
import { FormEvent } from 'react';
import FormSchoolClasses from './form-school-classes';

interface Props {
  onSuccess: () => void;
  schoolClass: SchoolClass | null;
}

const EditFormSchoolClasses = ({ onSuccess, schoolClass }: Props) => {
  const form = useForm<SchoolClassesForm>({
    name: schoolClass?.name || '',
    grade: schoolClass?.grade || '',
    major: schoolClass?.major || '',
    room: schoolClass?.room || '',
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

    form.put(route('school-classes.update', schoolClass?.uuid), {
      onSuccess,
    });
  };

  return <FormSchoolClasses form={form} onSubmit={handleSubmit} />;
};

export default EditFormSchoolClasses;
