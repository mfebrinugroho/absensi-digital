import axios from 'axios';
import { Html5Qrcode } from 'html5-qrcode';
import { Camera, CameraOff, CheckCircle2, Clock, QrCode, RefreshCw, ScanLine, ShieldCheck, UserRound, XCircle } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';

interface ScanResult {
  student: string;
  check_in: string;
  status: string;
  message: string;
  success: boolean;
}

interface RecentScan extends ScanResult {
  id: number;
}

export default function Scanner() {
  const scannerRef = useRef<Html5Qrcode | null>(null);
  const processingRef = useRef(false);

  const [cameraActive, setCameraActive] = useState(false);
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<ScanResult | null>(null);
  const [recentScans, setRecentScans] = useState<RecentScan[]>([]);
  const [error, setError] = useState('');

  const stopScanner = async () => {
    const scanner = scannerRef.current;

    if (scanner?.isScanning) {
      await scanner.stop();
    }

    setCameraActive(false);
  };

  const handleScan = async (uuid: string) => {
    if (processingRef.current) return;

    processingRef.current = true;
    setLoading(true);
    setError('');

    try {
      await stopScanner();

      const response = await axios.post(route('attendances.scan'), { uuid });

      const data = response.data;

      const scanResult: ScanResult = {
        student: data.data.student,
        check_in: data.data.check_in,
        status: data.data.status,
        message: data.message,
        success: true,
      };

      setResult(scanResult);

      setRecentScans((previous) =>
        [
          {
            ...scanResult,
            id: Date.now(),
          },
          ...previous,
        ].slice(0, 5),
      );
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
    } catch (err: any) {
      const message = err.response?.data?.message ?? 'Terjadi kesalahan saat memproses absensi.';

      setError(message);

      setResult({
        student: 'Tidak diketahui',
        check_in: new Date().toLocaleTimeString('id-ID'),
        status: 'failed',
        message,
        success: false,
      });
    } finally {
      setLoading(false);
      processingRef.current = false;
    }
  };

  const startScanner = async () => {
    try {
      setError('');
      setResult(null);

      if (!scannerRef.current) {
        scannerRef.current = new Html5Qrcode('qr-reader');
      }

      await scannerRef.current.start(
        { facingMode: 'environment' },
        {
          fps: 10,
          qrbox: {
            width: 250,
            height: 250,
          },
          aspectRatio: 1,
        },
        (decodedText) => {
          handleScan(decodedText);
        },
        () => {},
      );

      setCameraActive(true);
    } catch {
      setError('Tidak dapat mengakses kamera. Pastikan izin kamera sudah diberikan.');

      setCameraActive(false);
    }
  };

  useEffect(() => {
    return () => {
      const scanner = scannerRef.current;

      if (scanner?.isScanning) {
        scanner.stop().catch(() => {});
      }
    };
  }, []);

  return (
    <div className="min-h-screen bg-slate-50 p-4 md:p-8">
      <div className="mx-auto max-w-7xl space-y-6">
        {/* Header */}
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <div className="flex items-center gap-2 text-sm text-slate-500">
              <span>Dashboard</span>
              <span>/</span>
              <span>Attendance</span>
            </div>

            <h1 className="mt-2 text-2xl font-bold text-slate-900">Attendance Scanner</h1>

            <p className="mt-1 text-sm text-slate-500">Scan QR Code siswa untuk mencatat kehadiran.</p>
          </div>

          <div className="flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2.5">
            <div className="h-2 w-2 rounded-full bg-green-500" />
            <span className="text-sm font-medium text-slate-600">Sistem Aktif</span>
          </div>
        </div>

        {/* Scanner Layout */}
        <div className="grid gap-6 lg:grid-cols-[1fr_340px]">
          {/* Main Scanner */}
          <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
            <div className="flex items-center justify-between border-b border-slate-100 p-5">
              <div className="flex items-center gap-3">
                <div className="rounded-xl bg-blue-50 p-2.5 text-blue-600">
                  <ScanLine size={22} />
                </div>

                <div>
                  <h2 className="font-semibold text-slate-900">QR Code Scanner</h2>
                  <p className="text-xs text-slate-500">Kamera perangkat</p>
                </div>
              </div>

              <span
                className={`rounded-full px-3 py-1 text-xs font-medium ${
                  cameraActive ? 'bg-green-50 text-green-700' : 'bg-slate-100 text-slate-500'
                }`}
              >
                {cameraActive ? 'Scanning' : 'Inactive'}
              </span>
            </div>

            <div className="p-5">
              {/* Camera */}
              <div className="relative mx-auto max-w-xl overflow-hidden rounded-2xl bg-slate-950">
                <div id="qr-reader" className="min-h-[320px] w-full" />

                {!cameraActive && (
                  <div className="absolute inset-0 flex flex-col items-center justify-center bg-slate-950 px-6 text-center">
                    <div className="mb-4 rounded-2xl bg-white/10 p-5">
                      <QrCode size={54} className="text-white" />
                    </div>

                    <h3 className="text-lg font-semibold text-white">Kamera belum aktif</h3>

                    <p className="mt-2 max-w-xs text-sm text-slate-400">Aktifkan kamera untuk mulai memindai QR Code siswa.</p>
                  </div>
                )}
              </div>

              {/* Camera Actions */}
              <div className="mt-5 flex flex-wrap justify-center gap-3">
                {!cameraActive ? (
                  <button
                    onClick={startScanner}
                    disabled={loading}
                    className="flex items-center gap-2 rounded-xl bg-blue-600 px-6 py-3 text-sm font-semibold text-white transition hover:bg-blue-700 disabled:opacity-50"
                  >
                    <Camera size={18} />
                    Mulai Scan
                  </button>
                ) : (
                  <button
                    onClick={stopScanner}
                    className="flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-6 py-3 text-sm font-semibold text-slate-700 transition hover:bg-slate-50"
                  >
                    <CameraOff size={18} />
                    Matikan Kamera
                  </button>
                )}
              </div>

              {error && (
                <div className="mt-5 flex items-start gap-3 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-700">
                  <XCircle size={20} className="shrink-0" />
                  {error}
                </div>
              )}

              {loading && (
                <div className="mt-5 flex items-center justify-center gap-2 text-sm text-blue-600">
                  <RefreshCw size={16} className="animate-spin" />
                  Memproses absensi...
                </div>
              )}

              {/* Instructions */}
              <div className="mt-6 flex items-start gap-3 rounded-xl bg-blue-50 p-4">
                <ShieldCheck size={20} className="shrink-0 text-blue-600" />
                <div>
                  <p className="text-sm font-semibold text-blue-900">Petunjuk penggunaan</p>
                  <p className="mt-1 text-xs leading-relaxed text-blue-700">
                    Arahkan QR Code siswa ke kamera dan pastikan seluruh kode terlihat di dalam area pemindaian.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Scan Result */}
            <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
              <div className="border-b border-slate-100 p-5">
                <h2 className="font-semibold text-slate-900">Hasil Pemindaian</h2>
                <p className="mt-1 text-xs text-slate-500">Informasi absensi terakhir</p>
              </div>

              <div className="p-5">
                {result ? (
                  <div className="text-center">
                    <div
                      className={`mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full ${
                        result.success ? 'bg-green-50 text-green-600' : 'bg-red-50 text-red-600'
                      }`}
                    >
                      {result.success ? <CheckCircle2 size={34} /> : <XCircle size={34} />}
                    </div>

                    <h3 className="font-semibold text-slate-900">{result.success ? 'Absensi Berhasil' : 'Absensi Gagal'}</h3>

                    <p className="mt-1 text-xs text-slate-500">{result.message}</p>

                    <div className="mt-5 space-y-3 rounded-xl bg-slate-50 p-4 text-left">
                      <div className="flex items-center justify-between gap-2 text-sm">
                        <span className="text-slate-500">Nama</span>
                        <span className="font-medium text-slate-900">{result.student}</span>
                      </div>

                      <div className="flex items-center justify-between text-sm">
                        <span className="text-slate-500">Waktu</span>
                        <span className="font-medium text-slate-900">{result.check_in}</span>
                      </div>

                      <div className="flex items-center justify-between text-sm">
                        <span className="text-slate-500">Status</span>
                        <span className="font-medium text-green-600">{result.status}</span>
                      </div>
                    </div>
                  </div>
                ) : (
                  <div className="py-8 text-center">
                    <div className="mx-auto mb-3 flex h-14 w-14 items-center justify-center rounded-full bg-slate-100 text-slate-400">
                      <UserRound size={28} />
                    </div>

                    <p className="text-sm font-medium text-slate-700">Belum ada pemindaian</p>

                    <p className="mt-1 text-xs text-slate-400">Hasil scan akan muncul di sini.</p>
                  </div>
                )}
              </div>
            </div>

            {/* Recent Scans */}
            <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
              <div className="flex items-center justify-between border-b border-slate-100 p-5">
                <div>
                  <h2 className="font-semibold text-slate-900">Scan Terbaru</h2>
                  <p className="mt-1 text-xs text-slate-500">Riwayat sesi ini</p>
                </div>

                <Clock size={19} className="text-slate-400" />
              </div>

              <div className="divide-y divide-slate-100">
                {recentScans.length > 0 ? (
                  recentScans.map((scan) => (
                    <div key={scan.id} className="flex items-center gap-3 p-4">
                      <div className="rounded-full bg-green-50 p-2 text-green-600">
                        <CheckCircle2 size={18} />
                      </div>

                      <div className="min-w-0 flex-1">
                        <p className="truncate text-sm font-medium text-slate-900">{scan.student}</p>
                        <p className="text-xs text-slate-500">{scan.check_in}</p>
                      </div>

                      <span className="text-xs font-medium text-green-600">Hadir</span>
                    </div>
                  ))
                ) : (
                  <p className="p-6 text-center text-xs text-slate-400">Belum ada riwayat scan.</p>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
