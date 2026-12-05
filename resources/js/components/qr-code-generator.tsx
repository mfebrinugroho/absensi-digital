import { Student } from '@/types/student.type';
import { QrCode } from 'lucide-react';
import { QRCodeSVG } from 'qrcode.react';

interface Props {
  student: Student;
}

const QRCodeGenerator = ({ student }: Props) => {
  return (
    <div className="rounded-2xl border p-6 shadow-sm">
      <div className="mb-5 flex items-center gap-3">
        <div className="rounded-xl p-2.5 text-blue-600">
          <QrCode size={22} />
        </div>

        <div>
          <h3 className="font-semibold">Student QR Code</h3>
          <p className="text-xs">Identitas QR Code siswa</p>
        </div>
      </div>

      <div className="flex flex-col items-center rounded-xl p-5">
        <QRCodeSVG id="student-qr-code" value={student.uuid} size={200} bgColor="#ffffff" fgColor="#000000" level="H" marginSize={2} />

        <h3 className="mt-4 font-semibold">{student.nis}</h3>
        <h3 className="mt-1 font-semibold">{student.name}</h3>
        <p className="mt-2 text-center text-xs break-all">{student.uuid}</p>
      </div>
    </div>
  );
};

export default QRCodeGenerator;
