import CreateFormMajor from '@/components/form/majors/create-form-major';
import EditFormMajor from '@/components/form/majors/edit-form-major';
import SearchInput from '@/components/input/search-input';
import ModalDelete from '@/components/modal/modal-delete';
import ModalForm from '@/components/modal/modal-form';
import ListMajors from '@/components/table/major/list-majors';
import PaginationTable from '@/components/table/pagination-table';
import PerPage from '@/components/table/per-page';
import { Button } from '@/components/ui/button';
import { useDataTable } from '@/hooks/use-data-table';
import AppLayout from '@/layouts/app-layout';
import { BreadcrumbItem, ResponsePagination } from '@/types';
import { Major } from '@/types/major.type';
import { Head, useForm } from '@inertiajs/react';
import { CirclePlus } from 'lucide-react';
import { useState } from 'react';

const breadcrumbs: BreadcrumbItem[] = [
  {
    title: 'Home',
    href: '/dashboard',
  },
  {
    title: 'Kelola Jurusan',
    href: '/majors',
  },
];

interface Props {
  majors: ResponsePagination<Major>;
  filters: {
    search?: string;
    per_page?: number;
    sort?: string;
    direction?: string;
  };
}

const Index = ({ majors, filters }: Props) => {
  const { search, setSearch, perPage, handlePerPage, handleSort } = useDataTable({
    routeName: 'majors.index',
    filters,
    defaultPerPage: 5,
    debounce: 300,
  });

  const { delete: destroy, processing } = useForm();
  const [openCreate, setOpenCreate] = useState(false);
  const [openEdit, setOpenEdit] = useState(false);
  const [openDel, setOpenDel] = useState(false);
  const [selectedMajor, setSelectedMajor] = useState<Major | null>(null);

  const handleOpenCreate = () => {
    setOpenCreate(true);
  };

  const handleOpenEdit = (major: Major) => {
    setSelectedMajor(major);
    setOpenEdit(true);
  };

  const handleOpenDelete = (major: Major) => {
    setSelectedMajor(major);
    setOpenDel(true);
  };

  const handleDelete = () => {
    if (!selectedMajor || processing) return;

    destroy(route('majors.destroy', selectedMajor.id), {
      preserveScroll: true,
      onSuccess: () => {
        setOpenDel(false);
        setSelectedMajor(null);
      },
    });
  };

  return (
    <AppLayout breadcrumbs={breadcrumbs}>
      <Head title="Kelola Jurusan" />
      <div className="w-full space-y-4 p-8">
        <div className="flex items-center justify-between gap-2">
          <div className="flex flex-col gap-1">
            <h1 className="text-2xl font-bold tracking-tight">Kelola Jurusan</h1>
            <p className="text-muted-foreground text-sm">Kelola data Jurusan sekolah</p>
          </div>
          <Button
            size="lg"
            variant="default"
            onClick={handleOpenCreate}
            className="flex cursor-pointer items-center gap-2 shadow-md dark:border-white/20 dark:shadow-black/80"
          >
            <CirclePlus className="h-4 w-4" /> Tambah Jurusan
          </Button>
        </div>

        <div className="flex flex-row gap-2">
          <SearchInput value={search} onChange={setSearch} />
        </div>

        <div className="overflow-hidden rounded-xl border shadow-md dark:border-white/20 dark:shadow-black/80">
          <ListMajors
            majors={majors}
            sort={filters.sort}
            direction={filters.direction}
            onChange={handleSort}
            handleDelete={handleOpenDelete}
            handleEdit={handleOpenEdit}
          />
        </div>

        <div className="flex items-center justify-between gap-2">
          <PerPage value={perPage} onChange={handlePerPage} from={majors.from} to={majors.to} total={majors.total} />
          <PaginationTable links={majors.links} />
        </div>
      </div>

      <ModalForm open={openCreate} onOpenChange={setOpenCreate} title="Tambah Jurusan" desc="Lengkapi informasi jurusan untuk menambahkan datanya.">
        <CreateFormMajor onSuccess={() => setOpenCreate(false)} />
      </ModalForm>

      <ModalForm open={openEdit} onOpenChange={setOpenEdit} title="Edit Jurusan" desc="Perbarui informasi jurusan untuk memperbarui data.">
        <EditFormMajor onSuccess={() => setOpenEdit(false)} major={selectedMajor} />
      </ModalForm>

      <ModalDelete open={openDel} onOpenChange={setOpenDel} handleDelete={handleDelete} isDeleting={processing} title="Hapus Jurusan?">
        Apakah anda yakin ingin menghapus jurusan <span className="font-semibold">{selectedMajor?.name}</span>? Jurusan yang sudah dihapus tidak dapat
        dikembalikan.
      </ModalDelete>
    </AppLayout>
  );
};

export default Index;
