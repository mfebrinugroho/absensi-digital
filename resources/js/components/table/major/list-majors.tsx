import { Button } from '@/components/ui/button';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { ResponsePagination } from '@/types';
import { Major } from '@/types/major.type';
import { ChevronDown, ChevronsUpDown, ChevronUp, Pencil, Trash2 } from 'lucide-react';

interface Props {
  majors: ResponsePagination<Major>;
  sort?: string;
  direction?: string;
  onChange: (value: string) => void;
  handleDelete: (major: Major) => void;
  handleEdit: (major: Major) => void;
}

const ListMajors = ({ majors, sort, direction, onChange, handleDelete, handleEdit }: Props) => {
  const headerColumns = [
    { key: 'number', label: '#', sortable: false, className: 'w-16' },
    { key: 'code', label: 'Kode Jurusan', sortable: true },
    { key: 'name', label: 'Nama Siswa', sortable: true },
    { key: 'action', label: 'Aksi', sortable: false, className: 'w-32 text-right' },
  ];

  return (
    <Table>
      <TableHeader className="bg-muted">
        <TableRow>
          {headerColumns.map((column) => (
            <TableHead key={column.key} className={column.className}>
              {column.sortable ? (
                <button type="button" onClick={() => onChange(column.key)} className="group inline-flex cursor-pointer items-center gap-2">
                  {column.label}
                  {sort === column.key ? (
                    direction === 'asc' ? (
                      <ChevronUp size={15} />
                    ) : (
                      <ChevronDown size={15} />
                    )
                  ) : (
                    <ChevronsUpDown size={15} className="text-muted group-hover:text-muted-foreground shrink-0" />
                  )}
                </button>
              ) : (
                column.label
              )}
            </TableHead>
          ))}
        </TableRow>
      </TableHeader>
      <TableBody>
        {majors.data.length === 0 ? (
          <TableRow>
            <TableCell colSpan={headerColumns.length} className="text-muted-foreground h-24 text-center">
              Data jurusan tidak ditemukan.
            </TableCell>
          </TableRow>
        ) : (
          majors.data.map((major, index) => (
            <TableRow key={major.id}>
              <TableCell className="font-semibold">{majors.from + index}</TableCell>
              <TableCell>{major.code}</TableCell>
              <TableCell>{major.name}</TableCell>
              <TableCell className="text-right">
                <div className="flex justify-end gap-1">
                  <Button variant="ghost" size="icon" className="h-8 w-8" onClick={() => handleEdit(major)} title="Edit">
                    <Pencil className="h-4 w-4" />
                  </Button>
                  <Button
                    variant="ghost"
                    size="icon"
                    className="text-destructive hover:text-destructive h-8 w-8"
                    onClick={() => handleDelete(major)}
                    title="Hapus"
                  >
                    <Trash2 className="h-4 w-4" />
                  </Button>
                </div>
              </TableCell>
            </TableRow>
          ))
        )}
      </TableBody>
    </Table>
  );
};

export default ListMajors;
