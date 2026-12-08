import { StudentsForm, studentsSchema } from '@/schemas/students.schema';
import { SchoolClassSelect } from '@/types/school-class.type';
import { useForm } from '@inertiajs/react';
import { FormEvent } from 'react';
import FormStudent from './form-student';

interface Props {
  schoolClasses: SchoolClassSelect[];
}

const CreateFormStudent = ({ schoolClasses }: Props) => {
  const form = useForm<StudentsForm>({
    nis: '',
    name: '',
    gender: '',
    school_class_id: '',
    status: '',
  });

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const result = studentsSchema.safeParse(form.data);

    if (!result.success) {
      form.clearErrors();

      result.error.issues.forEach((issue) => {
        const field = issue.path[0];

        if (field) {
          form.setError(field as keyof StudentsForm, issue.message);
        }
      });

      return;
    }

    form.post(route('students.store'));
  };

  return <FormStudent schoolClasses={schoolClasses} form={form} onSubmit={handleSubmit} />;
};

export default CreateFormStudent;
