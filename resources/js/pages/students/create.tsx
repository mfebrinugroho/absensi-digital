import CreateFormStudent from '@/components/form/students/create-form-student';
import AppLayout from '@/layouts/app-layout';
import { BreadcrumbItem } from '@/types';
import { SchoolClassSelect } from '@/types/school-class.type';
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
    title: 'Tambah Siswa',
    href: '/students/create',
  },
];

interface Props {
  schoolClasses: SchoolClassSelect[];
}

const Create = ({ schoolClasses }: Props) => {
  return (
    <AppLayout breadcrumbs={breadcrumbs}>
      <Head title="Tambah Siswa" />
      <div className="w-full space-y-4 p-8">
        <div className="flex items-center justify-between gap-2">
          <div className="flex flex-col gap-1">
            <h1 className="text-2xl font-bold tracking-tight">Tambah Siswa</h1>
            <p className="text-muted-foreground text-sm">Lengkapi informasi siswa baru untuk menambahkannya ke data sekolah.</p>
          </div>
        </div>

        <div className="flex gap-2">
          <CreateFormStudent schoolClasses={schoolClasses} />
        </div>
      </div>
    </AppLayout>
  );
};

export default Create;
