import SearchInput from '@/components/input/search-input';
import PaginationTable from '@/components/table/pagination-table';
import PerPage from '@/components/table/per-page';
import ListStudent from '@/components/table/student/list-student';
import { Button } from '@/components/ui/button';
import { useDataTable } from '@/hooks/use-data-table';
import AppLayout from '@/layouts/app-layout';
import { BreadcrumbItem, ResponsePagination } from '@/types';
import { Student } from '@/types/student.type';
import { Head, Link, useForm } from '@inertiajs/react';
import { CirclePlus } from 'lucide-react';
import { useState } from 'react';
import StudentDelete from './student-delete';

const breadcrumbs: BreadcrumbItem[] = [
  {
    title: 'Home',
    href: '/dashboard',
  },
  {
    title: 'Kelola Siswa',
    href: '/students',
  },
];

interface Props {
  students: ResponsePagination<Student>;
  filters: {
    search?: string;
    per_page?: number;
    sort?: string;
    direction?: string;
  };
}

const Index = ({ students, filters }: Props) => {
  const { search, setSearch, perPage, handlePerPage, handleSort } = useDataTable({
    routeName: 'students.index',
    filters,
    defaultPerPage: 5,
    debounce: 300,
  });

  const { delete: destroy, processing } = useForm();
  const [openCreate, setOpenCreate] = useState(false);
  const [openEdit, setOpenEdit] = useState(false);
  const [openDel, setOpenDel] = useState(false);
  const [selectedStudent, setSelectedStudent] = useState<Student | null>(null);

  const handleOpenCreate = () => {
    setOpenCreate(true);
  };

  const handleOpenEdit = (student: Student) => {
    setSelectedStudent(student);
    setOpenEdit(true);
  };

  const handleOpenDelete = (student: Student) => {
    setSelectedStudent(student);
    setOpenDel(true);
  };

  const handleDelete = () => {
    if (!selectedStudent || processing) return;

    destroy(route('students.destroy', selectedStudent.uuid), {
      preserveScroll: true,
      onSuccess: () => {
        setOpenDel(false);
        setSelectedStudent(null);
      },
    });
  };

  return (
    <AppLayout breadcrumbs={breadcrumbs}>
      <Head title="Kelola Siswa" />
      <div className="w-full space-y-4 p-4">
        <div className="flex items-center justify-between gap-2">
          <div className="flex flex-col gap-1">
            <h1 className="text-2xl font-bold tracking-tight">Kelola Siswa</h1>
            <p className="text-muted-foreground text-sm">Kelola data siswa sekolah</p>
          </div>
          <Button
            asChild
            size="lg"
            variant="default"
            className="flex cursor-pointer items-center gap-2 shadow-md dark:border-white/20 dark:shadow-black/80"
          >
            <Link href={route('students.create')}>
              <CirclePlus className="h-4 w-4" /> Tambah Siswa
            </Link>
          </Button>
        </div>

        <div className="flex flex-row gap-2">
          <SearchInput value={search} onChange={setSearch} />
        </div>

        <div className="overflow-hidden rounded-xl border shadow-md dark:border-white/20 dark:shadow-black/80">
          <ListStudent
            students={students}
            sort={filters.sort}
            direction={filters.direction}
            onChange={handleSort}
            handleDelete={handleOpenDelete}
            handleEdit={handleOpenEdit}
          />
        </div>

        <div className="flex items-center justify-between gap-2">
          <PerPage value={perPage} onChange={handlePerPage} from={students.from} to={students.to} total={students.total} />
          <PaginationTable links={students.links} />
        </div>
      </div>

      <StudentDelete open={openDel} onOpenChange={setOpenDel} handleDelete={handleDelete} student={selectedStudent} isDeleting={processing} />
    </AppLayout>
  );
};

export default Index;
