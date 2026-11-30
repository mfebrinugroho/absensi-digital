import StatsCard from '@/components/card/stats-card';
import SearchInput from '@/components/input/search-input';
import PaginationTable from '@/components/table/pagination-table';
import PerPage from '@/components/table/per-page';
import ListSchoolClass from '@/components/table/school-class/list-school-class';
import { useDataTable } from '@/hooks/use-data-table';
import AppLayout from '@/layouts/app-layout';
import { BreadcrumbItem, ResponsePagination } from '@/types';
import { SchoolClass } from '@/types/school-class.type';
import { Head } from '@inertiajs/react';
import { Pencil } from 'lucide-react';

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

const Index = ({ schoolClasses, statistics, filters }: Props) => {
  const { search, setSearch, perPage, handlePerPage, handleSort } = useDataTable({
    routeName: 'school-classes.index',
    filters,
    defaultPerPage: 5,
    debounce: 300,
  });

  return (
    <AppLayout breadcrumbs={breadcrumbs}>
      <Head title="Kelola Kelas" />

      <div className="w-full space-y-4 p-4">
        <div className="mb-8 grid w-full grid-cols-4 gap-4">
          <StatsCard title="Total Kelas" value={statistics.total_classes} description="Kelas terdaftar" icon={Pencil} />

          <StatsCard title="Total Jurusan" value={statistics.total_majors} description="Jurusan terdaftar" icon={Pencil} />
        </div>

        <div className="flex flex-row gap-2">
          <SearchInput value={search} onChange={setSearch} />

          {/* <DropdownMenu>
            <DropdownMenuTrigger asChild className="shadow-md dark:border-white/20 dark:shadow-black/80">
              <Button size="sm" className="w-12" variant="outline" aria-label="Filter">
                <SlidersHorizontal className="h-4 w-4" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="w-40">
              <DropdownMenuLabel>Filter</DropdownMenuLabel>
              <DropdownMenuSeparator />
              <DropdownMenuItem onClick={() => {}}>Nama</DropdownMenuItem>
              <DropdownMenuItem onClick={() => {}}>Tingkatan</DropdownMenuItem>
              <DropdownMenuItem onClick={() => {}}>Kelas</DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu> */}
        </div>

        <div className="overflow-hidden rounded-xl border shadow-md dark:border-white/20 dark:shadow-black/80">
          <ListSchoolClass schoolClasses={schoolClasses} sort={filters.sort} direction={filters.direction} onChange={handleSort} />
        </div>

        <div className="flex items-center justify-between gap-2">
          <PerPage value={perPage} onChange={handlePerPage} from={schoolClasses.from} to={schoolClasses.to} total={schoolClasses.total} />
          <PaginationTable links={schoolClasses.links} />
        </div>
      </div>
    </AppLayout>
  );
};

export default Index;
