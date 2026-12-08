import StatsCard from '@/components/card/stats-card';
import CreateFormSchoolClasses from '@/components/form/school-classes/create-form-school-classes';
import EditFormSchoolClasses from '@/components/form/school-classes/edit-form-school-classes';
import SearchInput from '@/components/input/search-input';
import ModalDelete from '@/components/modal/modal-delete';
import ModalForm from '@/components/modal/modal-form';
import PaginationTable from '@/components/table/pagination-table';
import PerPage from '@/components/table/per-page';
import ListSchoolClass from '@/components/table/school-class/list-school-class';
import { Button } from '@/components/ui/button';
import { useDataTable } from '@/hooks/use-data-table';
import AppLayout from '@/layouts/app-layout';
import { BreadcrumbItem, ResponsePagination } from '@/types';
import { Major } from '@/types/major.type';
import { SchoolClass } from '@/types/school-class.type';
import { Head, useForm } from '@inertiajs/react';
import { CirclePlus, Pencil } from 'lucide-react';
import { useState } from 'react';

const breadcrumbs: BreadcrumbItem[] = [
  {
    title: 'Home',
    href: '/dashboard',
  },
  {
    title: 'Kelola Kelas',
    href: '/school-classes',
  },
];

interface Props {
  schoolClasses: ResponsePagination<SchoolClass>;
  majors: Major[];
  statistics: {
    total_classes: number;
    total_majors: number;
  };
  filters: {
    search?: string;
    per_page?: number;
    sort?: string;
    direction?: string;
  };
}

const Index = ({ schoolClasses, majors, statistics, filters }: Props) => {
  const { search, setSearch, perPage, handlePerPage, handleSort } = useDataTable({
    routeName: 'school-classes.index',
    filters,
    defaultPerPage: 5,
    debounce: 300,
  });

  const { delete: destroy, processing } = useForm();
  const [openCreate, setOpenCreate] = useState(false);
  const [openEdit, setOpenEdit] = useState(false);
  const [openDel, setOpenDel] = useState(false);
  const [selectedSchoolClass, setSelectedSchoolClass] = useState<SchoolClass | null>(null);

  const handleOpenCreate = () => {
    setOpenCreate(true);
  };

  const handleOpenEdit = (schoolClass: SchoolClass) => {
    setSelectedSchoolClass(schoolClass);
    setOpenEdit(true);
  };

  const handleOpenDelete = (schoolClass: SchoolClass) => {
    setSelectedSchoolClass(schoolClass);
    setOpenDel(true);
  };

  const handleDelete = () => {
    if (!selectedSchoolClass || processing) return;

    destroy(route('school-classes.destroy', selectedSchoolClass.uuid), {
      preserveScroll: true,
      onSuccess: () => {
        setOpenDel(false);
        setSelectedSchoolClass(null);
      },
    });
  };

  return (
    <AppLayout breadcrumbs={breadcrumbs}>
      <Head title="Kelola Kelas" />

      <div className="w-full space-y-4 p-8">
        <div className="flex items-center justify-between gap-2">
          <div className="flex flex-col gap-1">
            <h1 className="text-2xl font-bold tracking-tight">Kelola Kelas</h1>
            <p className="text-muted-foreground text-sm">Kelola data kelas sekolah</p>
          </div>
          <Button
            size="lg"
            variant="default"
            onClick={handleOpenCreate}
            className="flex cursor-pointer items-center gap-2 shadow-md dark:border-white/20 dark:shadow-black/80"
          >
            <CirclePlus className="h-4 w-4" /> Tambah Kelas
          </Button>
        </div>

        <div className="mb-8 grid w-full grid-cols-4 gap-4">
          <StatsCard title="Total Kelas" value={statistics.total_classes} description="Kelas terdaftar" icon={Pencil} />

          <StatsCard title="Total Jurusan" value={statistics.total_majors} description="Jurusan terdaftar" icon={Pencil} />
        </div>

        <div className="flex flex-row gap-2">
          <SearchInput value={search} onChange={setSearch} />
        </div>

        <div className="overflow-hidden rounded-xl border shadow-md dark:border-white/20 dark:shadow-black/80">
          <ListSchoolClass
            schoolClasses={schoolClasses}
            sort={filters.sort}
            direction={filters.direction}
            onChange={handleSort}
            handleDelete={handleOpenDelete}
            handleEdit={handleOpenEdit}
          />
        </div>

        <div className="flex items-center justify-between gap-2">
          <PerPage value={perPage} onChange={handlePerPage} from={schoolClasses.from} to={schoolClasses.to} total={schoolClasses.total} />
          <PaginationTable links={schoolClasses.links} />
        </div>
      </div>

      <ModalForm
        open={openCreate}
        onOpenChange={setOpenCreate}
        title="Tambah Kelas"
        desc="Lengkapi informasi kelas baru untuk menambahkannya ke data sekolah."
      >
        <CreateFormSchoolClasses onSuccess={() => setOpenCreate(false)} majors={majors} />
      </ModalForm>

      <ModalForm open={openEdit} onOpenChange={setOpenEdit} title="Edit Kelas" desc="Perbarui informasi kelas untuk memperbarui data sekolah.">
        {selectedSchoolClass && <EditFormSchoolClasses onSuccess={() => setOpenEdit(false)} schoolClass={selectedSchoolClass} majors={majors} />}
      </ModalForm>

      <ModalDelete open={openDel} onOpenChange={setOpenDel} handleDelete={handleDelete} isDeleting={processing} title="Hapus Kelas?">
        Apakah anda yakin ingin menghapus kelas <span className="font-semibold">{selectedSchoolClass?.name}</span>? Kelas yang sudah dihapus tidak
        dapat dikembalikan.
      </ModalDelete>
    </AppLayout>
  );
};

export default Index;
