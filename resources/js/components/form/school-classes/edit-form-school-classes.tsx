import { SchoolClassesForm, schoolClassesSchema } from '@/schemas/school-classes.schema';
import { Major } from '@/types/major.type';
import { SchoolClass } from '@/types/school-class.type';
import { useForm } from '@inertiajs/react';
import { FormEvent } from 'react';
import FormSchoolClasses from './form-school-classes';

interface Props {
  onSuccess: () => void;
  schoolClass: SchoolClass;
  majors: Major[];
}

const EditFormSchoolClasses = ({ onSuccess, schoolClass, majors }: Props) => {
  const form = useForm<SchoolClassesForm>({
    name: schoolClass.name,
    grade: String(schoolClass.grade),
    major_id: String(schoolClass.major_id),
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

    form.put(route('school-classes.update', schoolClass.uuid), {
      onSuccess,
    });
  };

  return <FormSchoolClasses form={form} onSubmit={handleSubmit} majors={majors} />;
};

export default EditFormSchoolClasses;
