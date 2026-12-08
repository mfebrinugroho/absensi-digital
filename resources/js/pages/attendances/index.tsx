import SearchInput from '@/components/input/search-input';
import ListAttendances from '@/components/table/attendance/list-attendances';
import PaginationTable from '@/components/table/pagination-table';
import PerPage from '@/components/table/per-page';
import { useDataTable } from '@/hooks/use-data-table';
import AppLayout from '@/layouts/app-layout';
import { BreadcrumbItem, ResponsePagination } from '@/types';
import { Attendance } from '@/types/attendance.type';
import { Head } from '@inertiajs/react';

const breadcrumbs: BreadcrumbItem[] = [
  {
    title: 'Home',
    href: '/dashboard',
  },
  {
    title: 'Kelola Kehadiran',
    href: '/attendances',
  },
];

interface Props {
  attendances: ResponsePagination<Attendance>;
  filters: {
    search?: string;
    per_page?: number;
    sort?: string;
    direction?: string;
  };
}

const Index = ({ attendances, filters }: Props) => {
  const { search, setSearch, perPage, handlePerPage, handleSort } = useDataTable({
    routeName: 'attendances.index',
    filters,
    defaultPerPage: 5,
    debounce: 300,
  });
  return (
    <AppLayout breadcrumbs={breadcrumbs}>
      <Head title="Kelola Kehadiran" />
      <div className="w-full space-y-4 p-8">
        <div className="flex items-center justify-between gap-2">
          <div className="flex flex-col gap-1">
            <h1 className="text-2xl font-bold tracking-tight">Kelola Kehadiran</h1>
            <p className="text-muted-foreground text-sm">Kelola data Kehadiran sekolah</p>
          </div>
        </div>

        <div className="flex flex-row gap-2">
          <SearchInput value={search} onChange={setSearch} />
        </div>

        <div className="overflow-hidden rounded-xl border shadow-md dark:border-white/20 dark:shadow-black/80">
          <ListAttendances attendances={attendances} sort={filters.sort} direction={filters.direction} onChange={handleSort} />
        </div>

        <div className="flex items-center justify-between gap-2">
          <PerPage value={perPage} onChange={handlePerPage} from={attendances.from} to={attendances.to} total={attendances.total} />
          <PaginationTable links={attendances.links} />
        </div>
      </div>
    </AppLayout>
  );
};

export default Index;
