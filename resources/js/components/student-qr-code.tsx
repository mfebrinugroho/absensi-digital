import { Download, Printer, QrCode } from 'lucide-react';
import { QRCodeSVG } from 'qrcode.react';

interface StudentQRCodeProps {
  uuid: string;
  name: string;
  grade?: string;
  room?: string;
}

export default function StudentQRCode({ uuid, name, grade, room }: StudentQRCodeProps) {
  const downloadQRCode = () => {
    const svg = document.getElementById('student-qr-code');

    if (!svg) return;

    const svgData = new XMLSerializer().serializeToString(svg);
    const blob = new Blob([svgData], {
      type: 'image/svg+xml;charset=utf-8',
    });

    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');

    link.href = url;
    link.download = `QR-${name}.svg`;
    link.click();

    URL.revokeObjectURL(url);
  };

  const printQRCode = () => {
    const svg = document.getElementById('student-qr-code');

    if (!svg) return;

    const svgData = new XMLSerializer().serializeToString(svg);
    const printWindow = window.open('', '_blank');

    if (!printWindow) return;

    printWindow.document.write(`
            <html>
                <head>
                    <title>QR Code - ${name}</title>
                    <style>
                        body {
                            font-family: Arial, sans-serif;
                            display: flex;
                            justify-content: center;
                            align-items: center;
                            min-height: 100vh;
                        }
                        .card {
                            text-align: center;
                            border: 1px solid #ddd;
                            border-radius: 16px;
                            padding: 30px;
                        }
                        svg {
                            width: 220px;
                            height: 220px;
                        }
                    </style>
                </head>
                <body>
                    <div class="card">
                        ${svgData}
                        <h2>${name}</h2>
                        <p>${grade ?? ''} ${room ?? ''}</p>
                    </div>
                    <script>
                        window.onload = () => {
                            window.print();
                            window.onafterprint = () => window.close();
                        };
                    </script>
                </body>
            </html>
        `);

    printWindow.document.close();
  };

  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
      <div className="mb-5 flex items-center gap-3">
        <div className="rounded-xl bg-blue-50 p-2.5 text-blue-600">
          <QrCode size={22} />
        </div>

        <div>
          <h3 className="font-semibold text-slate-900">Student QR Code</h3>
          <p className="text-xs text-slate-500">Identitas QR Code siswa</p>
        </div>
      </div>

      <div className="flex flex-col items-center rounded-xl bg-slate-50 p-5">
        <QRCodeSVG id="student-qr-code" value={uuid} size={220} level="H" marginSize={2} />

        <h3 className="mt-4 font-semibold text-slate-900">{name}</h3>

        <p className="mt-1 text-sm text-slate-500">
          {grade} {room}
        </p>

        <p className="mt-2 text-center text-xs break-all text-slate-400">{uuid}</p>
      </div>

      <div className="mt-5 grid grid-cols-2 gap-3">
        <button
          type="button"
          onClick={downloadQRCode}
          className="flex items-center justify-center gap-2 rounded-xl border border-slate-200 px-3 py-2.5 text-sm font-medium text-slate-700 hover:bg-slate-50"
        >
          <Download size={16} />
          Download
        </button>

        <button
          type="button"
          onClick={printQRCode}
          className="flex items-center justify-center gap-2 rounded-xl bg-blue-600 px-3 py-2.5 text-sm font-medium text-white hover:bg-blue-700"
        >
          <Printer size={16} />
          Print
        </button>
      </div>
    </div>
  );
}
