import { StudentsForm, studentsSchema } from '@/schemas/students.schema';
import { SchoolClassSelect } from '@/types/school-class.type';
import { Student } from '@/types/student.type';
import { useForm } from '@inertiajs/react';
import { FormEvent } from 'react';
import FormStudent from './form-student';

interface Props {
  student: Student;
  schoolClasses: SchoolClassSelect[];
}

const EditFormStudent = ({ student, schoolClasses }: Props) => {
  const form = useForm<StudentsForm>({
    nis: student.nis,
    nisn: student.nisn,
    name: student.name,
    gender: student.gender,
    birth_place: student.birth_place,
    birth_date: student.birth_date,
    address: student.address,
    phone: student.phone,
    email: student.email,
    school_class_id: student.school_class_id.toString(),
    parent_name: student.parent_name,
    parent_phone: student.parent_phone,
    status: student.status,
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

    form.patch(route('students.update', student.uuid));
  };

  return <FormStudent schoolClasses={schoolClasses} form={form} onSubmit={handleSubmit} />;
};

export default EditFormStudent;
