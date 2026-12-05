import { StudentsForm, studentsSchema } from '@/schemas/students.schema';
import { SchoolClassSelect } from '@/types/school-class.type';
import { useForm } from '@inertiajs/react';
import { FormEvent } from 'react';
import FormStudent from './form-student';

const CreateFormStudent = ({ schoolClasses }: { schoolClasses: SchoolClassSelect[] }) => {
  const form = useForm<StudentsForm>({
    nis: '',
    nisn: '',
    name: '',
    gender: '',
    birth_place: '',
    birth_date: '',
    address: '',
    phone: '',
    email: '',
    school_class_id: '',
    parent_name: '',
    parent_phone: '',
    status: '',
  });

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const result = studentsSchema.safeParse(form.data);

    if (!result.success) {
      form.clearErrors();

      const errors = result.error.flatten().fieldErrors;

      Object.entries(errors).forEach(([field, messages]) => {
        if (messages?.length) {
          form.setError(field as keyof StudentsForm, messages[0]);
        }
      });

      return;
    }

    form.post(route('students.store'));
  };

  return <FormStudent schoolClasses={schoolClasses} form={form} onSubmit={handleSubmit} />;
};

export default CreateFormStudent;
