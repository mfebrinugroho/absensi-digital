import { Button } from '@/components/ui/button';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { ResponsePagination } from '@/types';
import { Student } from '@/types/student.type';
import { Link } from '@inertiajs/react';
import { Camera, ChevronDown, ChevronsUpDown, ChevronUp, Pencil, QrCode, Trash2 } from 'lucide-react';

interface Props {
  students: ResponsePagination<Student>;
  sort?: string;
  direction?: string;
  onChange: (value: string) => void;
  handleDelete: (student: Student) => void;
  handleEdit: (student: Student) => void;
}

const ListStudent = ({ students, sort, direction, onChange, handleDelete, handleEdit }: Props) => {
  const headerColumns = [
    { key: 'number', label: '#', sortable: false, className: 'w-16' },
    { key: 'nis', label: 'NIS', sortable: true },
    { key: 'name', label: 'Nama Siswa', sortable: true },
    { key: 'address', label: 'Alamat', sortable: true },
    { key: 'phone', label: 'Telepon', sortable: true },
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
        {students.data.length === 0 ? (
          <TableRow>
            <TableCell colSpan={headerColumns.length} className="text-muted-foreground h-24 text-center">
              Data siswa tidak ditemukan.
            </TableCell>
          </TableRow>
        ) : (
          students.data.map((student, index) => (
            <TableRow key={student.id}>
              <TableCell>{students.from + index}</TableCell>
              <TableCell className="font-semibold">{student.nis}</TableCell>
              <TableCell className="font-semibold">{student.name}</TableCell>
              <TableCell>{student.address}</TableCell>
              <TableCell>{student.phone}</TableCell>
              <TableCell className="text-right">
                <div className="flex justify-end gap-1">
                  <Button variant="ghost" size="icon" className="h-8 w-8" title="Edit" asChild>
                    <Link href={route('students.edit', student.uuid)}>
                      <Pencil className="h-4 w-4" />
                    </Link>
                  </Button>
                  <Button variant="ghost" size="icon" className="h-8 w-8" title="Camera" asChild>
                    <Link href="#">
                      <Camera className="h-4 w-4" />
                    </Link>
                  </Button>
                  <Button variant="ghost" size="icon" className="h-8 w-8" title="Barcode" asChild>
                    <Link href={route('students.show', student.uuid)}>
                      <QrCode className="h-4 w-4" />
                    </Link>
                  </Button>
                  <Button
                    variant="ghost"
                    size="icon"
                    className="text-destructive hover:text-destructive h-8 w-8"
                    onClick={() => handleDelete(student)}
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

export default ListStudent;
