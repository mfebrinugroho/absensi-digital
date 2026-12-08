import { Button } from '@/components/ui/button';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { ResponsePagination } from '@/types';
import { Attendance } from '@/types/attendance.type';
import { ChevronDown, ChevronsUpDown, ChevronUp, Pencil, Trash2 } from 'lucide-react';

interface Props {
  attendances: ResponsePagination<Attendance>;
  sort?: string;
  direction?: string;
  onChange: (value: string) => void;
}

const ListAttendances = ({ attendances, sort, direction, onChange }: Props) => {
  const headerColumns = [
    { key: 'number', label: '#', sortable: false, className: 'w-16' },
    { key: 'student_id', label: 'Nama Siswa', sortable: false },
    { key: 'attendance_date', label: 'Tanggal Absen', sortable: false },
    { key: 'check_in', label: 'Jam Absen', sortable: false },
    { key: 'status', label: 'Status', sortable: false },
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
        {attendances.data.length === 0 ? (
          <TableRow>
            <TableCell colSpan={headerColumns.length} className="text-muted-foreground h-24 text-center">
              Data kehadiran tidak ditemukan.
            </TableCell>
          </TableRow>
        ) : (
          attendances.data.map((attendance, index) => (
            <TableRow key={attendance.id}>
              <TableCell className="font-semibold">{attendances.from + index}</TableCell>
              <TableCell>{attendance.student_id}</TableCell>
              <TableCell>{attendance.attendance_date}</TableCell>
              <TableCell>{attendance.check_in}</TableCell>
              <TableCell>{attendance.status}</TableCell>
              <TableCell className="text-right">
                <div className="flex justify-end gap-1">
                  <Button variant="ghost" size="icon" className="h-8 w-8" title="Edit">
                    <Pencil className="h-4 w-4" />
                  </Button>
                  <Button variant="ghost" size="icon" className="text-destructive hover:text-destructive h-8 w-8" title="Hapus">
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

export default ListAttendances;
