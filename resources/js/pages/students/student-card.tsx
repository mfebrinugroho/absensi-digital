import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Student } from '@/types/student.type';
import { GraduationCap, Printer, ShieldCheck } from 'lucide-react';
import { QRCodeSVG } from 'qrcode.react';
import { Ref } from 'react';

type StudentCardProps = {
  student: Student;
  schoolName: string;
  schoolAddress: string;
  ref?: Ref<HTMLDivElement>;
  handlePrint: () => void;
};

export default function StudentCard({ student, schoolName, schoolAddress, ref, handlePrint }: StudentCardProps) {
  const initials = student.name
    .split(' ')
    .slice(0, 2)
    .map((word) => word.charAt(0))
    .join('')
    .toUpperCase();

  return (
    <div className="mt-8 space-y-6">
      <div className="flex-row justify-normal space-y-6">
        <Button
          onClick={handlePrint}
          size="lg"
          className="flex w-full max-w-[420px] cursor-pointer items-center gap-2 shadow-md dark:border-white/20 dark:shadow-black/80"
        >
          <Printer className="mr-2 h-4 w-4" />
          Cetak
        </Button>

        <Card
          ref={ref}
          id="student-card"
          className="student-card-print relative w-full max-w-[420px] overflow-hidden rounded-2xl border-0 bg-white text-slate-900 shadow-xl"
        >
          <div className="absolute inset-0 overflow-hidden">
            <div className="absolute -top-20 -right-20 h-64 w-64 rounded-full bg-emerald-100/70" />
            <div className="absolute -bottom-24 -left-20 h-64 w-64 rounded-full bg-amber-100/60" />
          </div>

          <CardContent className="relative h-full w-full space-y-5 overflow-hidden rounded-xl p-5">
            <div className="flex items-center gap-3 border-b border-slate-200 pb-4">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-emerald-700 text-white">
                <GraduationCap className="h-7 w-7" />
              </div>

              <div className="min-w-0 flex-1">
                <h3 className="text-sm font-bold tracking-wide">{schoolName}</h3>
                <p className="text-xs text-slate-500">{schoolAddress}</p>
              </div>

              <Badge className="bg-emerald-600 text-white hover:bg-emerald-600">SISWA</Badge>
            </div>

            <div className="flex items-center gap-4">
              <div className="flex h-24 w-20 shrink-0 items-center justify-center overflow-hidden rounded-xl border-2 border-white bg-slate-100 shadow-md">
                {student.photo ? (
                  <img src={student.photo_url} alt={student.name} className="h-full w-full object-cover" />
                ) : (
                  <span className="text-2xl font-bold text-slate-500">{initials}</span>
                )}
              </div>

              <div className="min-w-0 space-y-1">
                <p className="text-xs font-medium tracking-wider text-slate-500 uppercase">Kartu Pelajar</p>

                <h2 className="text-lg leading-tight font-bold break-words">{student.name}</h2>

                <p className="text-sm font-medium text-emerald-700">{student.school_class.name}</p>

                <p className="text-xs text-slate-500">NIS: {student.nis}</p>
              </div>
            </div>

            <div className="flex items-center gap-4 rounded-xl border border-slate-200 bg-white/90 p-4">
              <div className="rounded-lg border border-slate-100 bg-white p-2">
                <QRCodeSVG value={student.uuid} size={112} bgColor="#ffffff" fgColor="#000000" level="H" marginSize={2} />
              </div>

              <div className="flex-1 space-y-2">
                <div className="flex items-center gap-1.5 text-xs font-semibold text-emerald-700">
                  <ShieldCheck className="h-4 w-4" />
                  QR Identitas
                </div>

                <p className="text-xs leading-relaxed text-slate-600">Scan QR Code ini untuk mengidentifikasi siswa pada sistem absensi.</p>

                <p className="font-mono text-[10px] break-all text-slate-400">UUID: {student.uuid}</p>
              </div>
            </div>

            {/* Footer */}
            <div className="flex items-end justify-between border-t border-slate-200 pt-3">
              <div>
                <p className="text-[10px] tracking-wider text-slate-400 uppercase">Tahun Ajaran</p>
                <p className="text-xs font-semibold text-slate-700">2026 / 2027</p>
              </div>

              <div className="text-right">
                <p className="text-[10px] text-slate-400">Kartu identitas resmi</p>
                <p className="text-xs font-semibold text-slate-700">{student.nis}</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
