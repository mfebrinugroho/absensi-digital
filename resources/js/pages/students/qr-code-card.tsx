import AppLayout from '@/layouts/app-layout';
import { BreadcrumbItem } from '@/types';
import { Student } from '@/types/student.type';
import { Head } from '@inertiajs/react';
import { useRef } from 'react';
import { useReactToPrint } from 'react-to-print';
import StudentCard from './student-card';

const breadcrumbs: BreadcrumbItem[] = [
  {
    title: 'Home',
    href: '/dashboard',
  },
  {
    title: 'Kelola Siswa',
    href: '/students',
  },
  {
    title: 'Kartu Pelajar ( QR Code )',
    href: `/students/{uuid}/qr-code-card`,
  },
];

interface Props {
  student: Student;
}

const QRCodeCard = ({ student }: Props) => {
  const cardRef = useRef<HTMLDivElement>(null);

  const handlePrint = useReactToPrint({
    contentRef: cardRef,
    documentTitle: `Kartu-Siswa-${student.nis}`,
    pageStyle: `
        @media print {
            html, body {
                margin: 36px 0 0 0 !important;
                padding: 0 !important;
                width: 100%;
                height: 100%;
            }
            body {
                display: flex;
                justify-content: center; 
                align-items: flex-start;
            }
            * {
                print-color-adjust: exact !important;
                -webkit-print-color-adjust: exact !important;
            }
        }
    `,
  });

  return (
    <AppLayout breadcrumbs={breadcrumbs}>
      <Head title="Detail Siswa" />
      <div className="w-full space-y-4 p-8">
        <div className="flex items-center justify-between gap-2">
          <div className="flex flex-col gap-1">
            <h1 className="text-2xl font-bold tracking-tight">Kartu Pelajar ( QR Code )</h1>
            <p className="text-muted-foreground text-sm">Preview kartu pelajar yang akan dicetak.</p>
          </div>
        </div>
        <StudentCard
          student={student}
          schoolName="SEKOLAH MADE FOR ABSENCE"
          schoolAddress="Pontianak, Kalimantan Barat"
          ref={cardRef}
          handlePrint={handlePrint}
        />
      </div>
    </AppLayout>
  );
};

export default QRCodeCard;
