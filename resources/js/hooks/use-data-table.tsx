import { router } from '@inertiajs/react';
import { useCallback, useEffect, useRef, useState } from 'react';

type DataTableFilters = {
  search?: string;
  per_page?: number;
  sort?: string;
  direction?: string;
};

type FetchParams = Partial<DataTableFilters> & {
  clearSort?: boolean;
};

type UseDataTableOptions = {
  routeName: string;
  filters: DataTableFilters;
  defaultPerPage?: number;
  debounce?: number;
};

export function useDataTable({ routeName, filters, defaultPerPage = 5, debounce = 300 }: UseDataTableOptions) {
  const [search, setSearch] = useState(filters.search ?? '');
  const [perPage, setPerPage] = useState(filters.per_page ?? defaultPerPage);

  // Menyimpan nilai terbaru agar callback tetap stabil
  const currentRef = useRef({
    routeName,
    search,
    perPage,
    sort: filters.sort,
    direction: filters.direction,
    defaultPerPage,
  });

  currentRef.current = {
    routeName,
    search,
    perPage,
    sort: filters.sort,
    direction: filters.direction,
    defaultPerPage,
  };

  // Fungsi utama untuk mengambil data
  const fetchData = useCallback((params: FetchParams = {}) => {
    const current = currentRef.current;

    const nextSearch = params.search ?? current.search;
    const nextPerPage = params.per_page ?? current.perPage;

    const nextSort = params.clearSort ? undefined : (params.sort ?? current.sort);

    const nextDirection = params.clearSort ? undefined : (params.direction ?? current.direction);

    router.get(
      route(current.routeName),
      {
        ...(nextSearch ? { search: nextSearch } : {}),
        ...(nextPerPage !== current.defaultPerPage ? { per_page: nextPerPage } : {}),
        ...(nextSort ? { sort: nextSort } : {}),
        ...(nextSort && nextDirection ? { direction: nextDirection } : {}),
      },
      {
        preserveState: true,
        preserveScroll: true,
        replace: true,
      },
    );
  }, []);

  // Debounced search
  const isFirstRender = useRef(true);

  useEffect(() => {
    if (isFirstRender.current) {
      isFirstRender.current = false;
      return;
    }

    const timeout = setTimeout(() => {
      fetchData({ search });
    }, debounce);

    return () => clearTimeout(timeout);
  }, [search, debounce, fetchData]);

  // Mengubah jumlah data per halaman
  const handlePerPage = (value: number) => {
    setPerPage(value);
    fetchData({ per_page: value });
  };

  // Mengatur sorting
  const handleSort = (columnKey: string) => {
    const current = currentRef.current;

    if (current.sort !== columnKey) {
      fetchData({
        sort: columnKey,
        direction: 'asc',
      });
      return;
    }

    if (current.direction === 'asc') {
      fetchData({
        sort: columnKey,
        direction: 'desc',
      });
      return;
    }

    fetchData({ clearSort: true });
  };

  return {
    search,
    setSearch,
    perPage,
    setPerPage,
    handlePerPage,
    handleSort,
    fetchData,
  };
}
