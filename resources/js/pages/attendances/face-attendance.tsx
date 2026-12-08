import axios from 'axios';
import { useEffect, useRef, useState } from 'react';

import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';

import { Camera, CameraOff, CheckCircle2, Loader2, RefreshCw, ScanFace, XCircle } from 'lucide-react';

type AttendanceResult = {
  success: boolean;
  recognized: boolean;
  message: string;
  student?: string;
  similarity?: number;
};

export default function FaceAttendance() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const streamRef = useRef<MediaStream | null>(null);

  const [cameraActive, setCameraActive] = useState(false);
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<AttendanceResult | null>(null);
  const [error, setError] = useState<string | null>(null);

  const startCamera = async () => {
    try {
      setError(null);
      setResult(null);

      const stream = await navigator.mediaDevices.getUserMedia({
        video: {
          facingMode: 'user',
          width: { ideal: 640 },
          height: { ideal: 480 },
        },
        audio: false,
      });

      streamRef.current = stream;

      if (videoRef.current) {
        videoRef.current.srcObject = stream;
        await videoRef.current.play();
      }

      setCameraActive(true);
    } catch (error) {
      console.error(error);

      setError('Kamera tidak dapat diakses. Periksa izin kamera browser.');
    }
  };

  const stopCamera = () => {
    streamRef.current?.getTracks().forEach((track) => {
      track.stop();
    });

    streamRef.current = null;

    if (videoRef.current) {
      videoRef.current.srcObject = null;
    }

    setCameraActive(false);
  };

  const scanFace = async () => {
    const video = videoRef.current;
    const canvas = canvasRef.current;

    if (!video || !canvas || video.videoWidth === 0) {
      setError('Kamera belum siap.');
      return;
    }

    setLoading(true);
    setError(null);
    setResult(null);

    try {
      canvas.width = video.videoWidth;
      canvas.height = video.videoHeight;

      const context = canvas.getContext('2d');

      if (!context) {
        throw new Error('Canvas tidak tersedia.');
      }

      context.drawImage(video, 0, 0, canvas.width, canvas.height);

      const blob = await new Promise<Blob | null>((resolve) => {
        canvas.toBlob(resolve, 'image/jpeg', 0.9);
      });

      if (!blob) {
        throw new Error('Gagal mengambil foto dari kamera.');
      }

      const formData = new FormData();
      formData.append('image', blob, 'attendance.jpg');

      const response = await axios.post<AttendanceResult>(route('attendance.face'), formData);

      setResult(response.data);
    } catch (error) {
      if (axios.isAxiosError<AttendanceResult>(error)) {
        if (error.response?.data) {
          setResult(error.response.data);
        } else {
          setError('Tidak dapat terhubung ke server absensi.');
        }
      } else {
        setError(error instanceof Error ? error.message : 'Terjadi kesalahan.');
      }
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    return () => {
      streamRef.current?.getTracks().forEach((track) => {
        track.stop();
      });
    };
  }, []);

  return (
    <div className="mx-auto w-full max-w-5xl space-y-6 p-6">
      <div className="space-y-2">
        <h1 className="text-2xl font-bold tracking-tight">Absensi Wajah</h1>

        <p className="text-muted-foreground">Arahkan wajah ke kamera untuk melakukan absensi.</p>
      </div>

      <div className="grid gap-6 lg:grid-cols-[1.5fr_1fr]">
        <Card>
          <CardHeader>
            <div className="flex items-center justify-between">
              <CardTitle>Scan Wajah</CardTitle>

              <Badge variant={cameraActive ? 'default' : 'secondary'}>{cameraActive ? 'Kamera Aktif' : 'Kamera Nonaktif'}</Badge>
            </div>

            <CardDescription>Pastikan wajah terlihat jelas dan pencahayaan cukup.</CardDescription>
          </CardHeader>

          <CardContent className="space-y-4">
            <div className="relative overflow-hidden rounded-xl bg-black">
              <video ref={videoRef} autoPlay playsInline muted className="aspect-video w-full object-cover" />

              {!cameraActive && (
                <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 text-white">
                  <CameraOff className="size-12 opacity-70" />

                  <p className="text-sm text-white/70">Kamera belum diaktifkan</p>
                </div>
              )}

              {cameraActive && (
                <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
                  <div className="h-56 w-44 rounded-[50%] border-2 border-white/80 shadow-[0_0_0_999px_rgba(0,0,0,0.25)]" />
                </div>
              )}
            </div>

            <canvas ref={canvasRef} className="hidden" />

            <div className="flex flex-wrap gap-3">
              {!cameraActive ? (
                <Button onClick={startCamera} className="flex-1">
                  <Camera className="mr-2 size-4" />
                  Mulai Kamera
                </Button>
              ) : (
                <>
                  <Button onClick={scanFace} disabled={loading} className="flex-1">
                    {loading ? (
                      <>
                        <Loader2 className="mr-2 size-4 animate-spin" />
                        Mengenali Wajah...
                      </>
                    ) : (
                      <>
                        <ScanFace className="mr-2 size-4" />
                        Scan Wajah
                      </>
                    )}
                  </Button>

                  <Button variant="outline" onClick={stopCamera} disabled={loading}>
                    Matikan Kamera
                  </Button>
                </>
              )}
            </div>

            {error && (
              <Alert variant="destructive">
                <XCircle className="size-4" />
                <AlertTitle>Terjadi Kesalahan</AlertTitle>
                <AlertDescription>{error}</AlertDescription>
              </Alert>
            )}
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Hasil Absensi</CardTitle>
            <CardDescription>Hasil akan muncul setelah wajah dipindai.</CardDescription>
          </CardHeader>

          <CardContent>
            {!result && !loading && (
              <div className="flex min-h-56 flex-col items-center justify-center gap-3 text-center">
                <ScanFace className="text-muted-foreground size-12" />

                <p className="text-muted-foreground text-sm">Belum ada hasil scan.</p>
              </div>
            )}

            {loading && (
              <div className="flex min-h-56 flex-col items-center justify-center gap-3">
                <Loader2 className="text-primary size-10 animate-spin" />

                <p className="text-muted-foreground text-sm">Sedang mencocokkan wajah...</p>
              </div>
            )}

            {result && !loading && (
              <div className="space-y-4">
                <div className="flex flex-col items-center gap-3 py-4">
                  {result.success ? <CheckCircle2 className="size-14 text-green-600" /> : <XCircle className="text-destructive size-14" />}

                  <Badge variant={result.success ? 'default' : 'destructive'}>{result.success ? 'Absensi Berhasil' : 'Absensi Gagal'}</Badge>

                  <p className="text-muted-foreground text-center text-sm">{result.message}</p>
                </div>

                {result.student && (
                  <div className="rounded-lg border p-4">
                    <p className="text-muted-foreground text-sm">Nama Siswa</p>

                    <p className="text-lg font-semibold">{result.student}</p>

                    {result.similarity !== undefined && <p className="text-muted-foreground mt-2 text-sm">Similarity: {result.similarity}</p>}
                  </div>
                )}

                <Button
                  variant="outline"
                  className="w-full"
                  onClick={() => {
                    setResult(null);
                    setError(null);
                  }}
                >
                  <RefreshCw className="mr-2 size-4" />
                  Scan Kembali
                </Button>
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
