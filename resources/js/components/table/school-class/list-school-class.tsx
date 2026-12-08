import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { ResponsePagination } from '@/types';
import { SchoolClass } from '@/types/school-class.type';
import { ChevronDown, ChevronsUpDown, ChevronUp, Pencil, Trash2 } from 'lucide-react';

interface Props {
  schoolClasses: ResponsePagination<SchoolClass>;
  sort?: string;
  direction?: string;
  onChange: (value: string) => void;
  handleDelete: (schoolClass: SchoolClass) => void;
  handleEdit: (schoolClass: SchoolClass) => void;
}

const ListSchoolClass = ({ schoolClasses, sort, direction, onChange, handleDelete, handleEdit }: Props) => {
  const headerColumns = [
    { key: 'number', label: '#', sortable: false, className: 'w-16' },
    { key: 'name', label: 'Nama Kelas', sortable: true },
    { key: 'grade', label: 'Tingkatan', sortable: true },
    { key: 'major', label: 'Jurusan', sortable: false },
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
        {schoolClasses.data.length === 0 ? (
          <TableRow>
            <TableCell colSpan={headerColumns.length} className="text-muted-foreground h-24 text-center">
              Data kelas tidak ditemukan.
            </TableCell>
          </TableRow>
        ) : (
          schoolClasses.data.map((schoolClass, index) => (
            <TableRow key={schoolClass.id}>
              <TableCell>{schoolClasses.from + index}</TableCell>
              <TableCell className="font-semibold">{schoolClass.name}</TableCell>
              <TableCell>
                <Badge className="bg-emerald-500 text-white">{schoolClass.grade}</Badge>
              </TableCell>
              <TableCell>{schoolClass.major.name}</TableCell>
              <TableCell className="text-right">
                <div className="flex justify-end gap-1">
                  <Button variant="ghost" size="icon" className="h-8 w-8" onClick={() => handleEdit(schoolClass)} title="Edit">
                    <Pencil className="h-4 w-4" />
                  </Button>
                  <Button
                    variant="ghost"
                    size="icon"
                    className="text-destructive hover:text-destructive h-8 w-8"
                    onClick={() => handleDelete(schoolClass)}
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

export default ListSchoolClass;
