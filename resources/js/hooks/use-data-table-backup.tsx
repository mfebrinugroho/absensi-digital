import { router } from '@inertiajs/react';
import { useEffect, useState } from 'react';

interface Props {
  filters: {
    search?: string;
    per_page?: number;
    sort?: string;
    direction?: string;
  };
}

const Backup = ({ filters }: Props) => {
  const [search, setSearch] = useState(filters.search ?? '');
  const [perPage, setPerPage] = useState(filters.per_page ?? 5);

  const fetchSchoolCLasses = (params: Partial<Props['filters']> & { clearSort?: boolean } = {}) => {
    const nextSearch = params.search ?? search;
    const nextPerPage = params.per_page ?? perPage;
    const nextSort = params.clearSort ? undefined : (params.sort ?? filters.sort);
    const nextDirection = params.clearSort ? undefined : (params.direction ?? filters.direction);

    router.get(
      route('school-classes.index'),
      {
        ...(nextSearch ? { search: nextSearch } : {}),
        ...(nextPerPage !== 5 ? { per_page: nextPerPage } : {}),
        ...(nextSort ? { sort: nextSort } : {}),
        ...(nextSort && nextDirection ? { direction: nextDirection } : {}),
      },
      {
        preserveState: true,
        preserveScroll: true,
        replace: true,
      },
    );
  };

  const handleSort = (columnKey: string) => {
    if (filters.sort !== columnKey) {
      fetchSchoolCLasses({
        sort: columnKey,
        direction: 'asc',
      });
      return;
    }

    if (filters.direction === 'asc') {
      fetchSchoolCLasses({
        sort: columnKey,
        direction: 'desc',
      });
      return;
    }

    fetchSchoolCLasses({ clearSort: true });
  };

  useEffect(() => {
    const timeout = setTimeout(() => {
      fetchSchoolCLasses({ search });
    }, 300);

    return () => clearTimeout(timeout);
  }, [search]);

  const handlePerPage = (value: number) => {
    setPerPage(value);

    fetchSchoolCLasses({
      per_page: value,
    });
  };

  return <div>Backup</div>;
};

export default Backup;
