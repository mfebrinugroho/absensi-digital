import EditFormStudent from '@/components/form/students/edit-form-student';
import AppLayout from '@/layouts/app-layout';
import { BreadcrumbItem } from '@/types';
import { SchoolClassSelect } from '@/types/school-class.type';
import { Student } from '@/types/student.type';
import { Head } from '@inertiajs/react';

const breadcrumbs: BreadcrumbItem[] = [
  {
    title: 'Home',
    href: '/dashboard',
  },
  {
    title: 'Kelola Siswa',
    href: '/students',
  },
  {
    title: 'Edit Siswa',
    href: '/students/{uuid}/edit',
  },
];

interface Props {
  student: Student;
  schoolClasses: SchoolClassSelect[];
}

const Edit = ({ student, schoolClasses }: Props) => {
  return (
    <AppLayout breadcrumbs={breadcrumbs}>
      <Head title="Edit Siswa" />
      <div className="w-full space-y-4 p-8">
        <div className="flex items-center justify-between gap-2">
          <div className="flex flex-col gap-1">
            <h1 className="text-2xl font-bold tracking-tight">Edit Siswa</h1>
            <p className="text-muted-foreground text-sm">Lengkapi informasi siswa untuk memperbarui data sekolah.</p>
          </div>
        </div>

        <div className="flex gap-2">
          <EditFormStudent schoolClasses={schoolClasses} student={student} />
        </div>
      </div>
    </AppLayout>
  );
};

export default Edit;
