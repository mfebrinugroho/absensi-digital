import QRCodeGenerator from '@/components/qr-code-generator';
import AppLayout from '@/layouts/app-layout';
import { BreadcrumbItem } from '@/types';
import { Student } from '@/types/student.type';
import { Head } from '@inertiajs/react';

interface Props {
  student: Student;
}

const Show = ({ student }: Props) => {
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
      title: 'Detail Siswa',
      href: `/students/${student.id}`,
    },
  ];

  return (
    <AppLayout breadcrumbs={breadcrumbs}>
      <Head title="Detail Siswa" />
      <div className="w-full space-y-4 p-4">
        <div className="grid gap-6 lg:grid-cols-2">
          <div>
            <h1 className="text-2xl font-bold">{student.name}</h1>

            <p className="mt-2 text-slate-500">
              {student.nis} - {student.name}
            </p>
          </div>

          {/* <StudentQRCode uuid={student.uuid} name={student.name} grade={student.grade} room={student.room ?? ''} /> */}
        </div>
        <QRCodeGenerator student={student} />
      </div>
    </AppLayout>
  );
};

export default Show;
