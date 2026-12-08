import { useEffect, useRef, useState } from 'react';

import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';

import { Progress } from '@/components/ui/progress';
import axios from 'axios';
import { Camera, CameraOff, CheckCircle2, ScanFace, Trash2, UserRound } from 'lucide-react';

interface Props {
  student: {
    uuid: string;
    name: string;
  };
}

export default function FaceRegistration({ student }: Props) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  const [stream, setStream] = useState<MediaStream | null>(null);
  const [photos, setPhotos] = useState<Blob[]>([]);
  const [isLoading, setIsLoading] = useState(false);

  const startCamera = async () => {
    try {
      setIsLoading(true);

      const mediaStream = await navigator.mediaDevices.getUserMedia({
        video: {
          facingMode: 'user',
          width: { ideal: 640 },
          height: { ideal: 480 },
        },
        audio: false,
      });

      if (videoRef.current) {
        videoRef.current.srcObject = mediaStream;
        await videoRef.current.play();
      }

      setStream(mediaStream);
    } catch (error) {
      console.error('Gagal mengakses kamera:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const stopCamera = () => {
    stream?.getTracks().forEach((track) => track.stop());

    if (videoRef.current) {
      videoRef.current.srcObject = null;
    }

    setStream(null);
  };

  const capturePhoto = () => {
    const video = videoRef.current;
    const canvas = canvasRef.current;

    if (!video || !canvas || photos.length >= 5) return;

    canvas.width = video.videoWidth;
    canvas.height = video.videoHeight;

    const context = canvas.getContext('2d');

    if (!context) return;

    context.drawImage(video, 0, 0);

    canvas.toBlob(
      (blob) => {
        if (!blob) return;

        setPhotos((prev) => [...prev, blob]);
      },
      'image/jpeg',
      0.9,
    );
  };

  const removePhoto = (index: number) => {
    setPhotos((prev) => prev.filter((_, i) => i !== index));
  };

  useEffect(() => {
    return () => {
      stream?.getTracks().forEach((track) => track.stop());
    };
  }, [stream]);

  const submitPhotos = async (studentUuid: string) => {
    if (photos.length < 3) {
      alert('Ambil minimal 3 foto wajah.');
      return;
    }

    const formData = new FormData();

    photos.forEach((photo, index) => {
      formData.append('images[]', photo, `face-${index + 1}.jpg`);
    });

    try {
      const response = await axios.post(`/students/${studentUuid}/face-registration`, formData);
      // const response = await axios.post(route('students.face-registration', studentUuid), formData);

      console.log(response.data);
      alert('Registrasi wajah berhasil!');
    } catch (error) {
      console.error(error);
      alert('Registrasi wajah gagal.');
    }
  };

  return (
    <Card className="w-full max-w-3xl">
      <CardHeader>
        <div className="flex items-center gap-3">
          <div className="bg-primary/10 rounded-lg p-3">
            <ScanFace className="text-primary h-6 w-6" />
          </div>

          <div>
            <CardTitle>Registrasi Wajah</CardTitle>
            <CardDescription>Ambil foto wajah untuk proses registrasi identitas siswa.</CardDescription>
          </div>
        </div>
      </CardHeader>

      <CardContent className="space-y-6">
        {/* Camera Preview */}
        <div className="bg-muted relative overflow-hidden rounded-xl border">
          <video ref={videoRef} autoPlay playsInline muted className={`aspect-video w-full object-cover ${stream ? 'block' : 'hidden'}`} />

          {!stream && (
            <div className="text-muted-foreground flex aspect-video flex-col items-center justify-center gap-3">
              <div className="bg-background rounded-full p-5">
                <UserRound className="h-10 w-10" />
              </div>

              <p className="text-sm">Kamera belum diaktifkan</p>
            </div>
          )}

          {stream && (
            <Badge className="absolute top-3 left-3 gap-1">
              <span className="h-2 w-2 animate-pulse rounded-full bg-green-400" />
              Kamera Aktif
            </Badge>
          )}
        </div>

        <canvas ref={canvasRef} hidden />

        {/* Camera Controls */}
        <div className="flex flex-wrap gap-2">
          {!stream ? (
            <Button onClick={startCamera} disabled={isLoading} className="flex-1">
              <Camera className="mr-2 h-4 w-4" />
              {isLoading ? 'Membuka Kamera...' : 'Buka Kamera'}
            </Button>
          ) : (
            <>
              <Button onClick={capturePhoto} disabled={photos.length >= 5} className="flex-1">
                <Camera className="mr-2 h-4 w-4" />
                Ambil Foto
              </Button>

              <Button variant="outline" onClick={stopCamera}>
                <CameraOff className="mr-2 h-4 w-4" />
                Matikan Kamera
              </Button>
            </>
          )}
        </div>

        {/* Photo Progress */}
        <div className="space-y-2">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium">Foto Wajah</p>
              <p className="text-muted-foreground text-xs">Kumpulkan 5 foto untuk registrasi</p>
            </div>

            <Badge variant="secondary">{photos.length}/5</Badge>
          </div>

          <Progress value={(photos.length / 5) * 100} />
        </div>

        {/* Photo Gallery */}
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-5">
          {Array.from({ length: 5 }).map((_, index) => {
            const photo = photos[index];

            return (
              <div key={index} className="group bg-muted relative aspect-square overflow-hidden rounded-lg border">
                {photo ? (
                  <>
                    <img src={URL.createObjectURL(photo)} alt={`Foto wajah ${index + 1}`} className="h-full w-full object-cover" />

                    <Button
                      size="icon"
                      variant="destructive"
                      className="absolute top-1 right-1 h-7 w-7 opacity-100 sm:opacity-0 sm:group-hover:opacity-100"
                      onClick={() => removePhoto(index)}
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                    </Button>

                    <div className="absolute bottom-1 left-1">
                      <Badge variant="secondary">{index + 1}</Badge>
                    </div>
                  </>
                ) : (
                  <div className="text-muted-foreground flex h-full flex-col items-center justify-center gap-2">
                    <UserRound className="h-7 w-7 opacity-40" />
                    <span className="text-xs">Foto {index + 1}</span>
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Completion Status */}
        {photos.length === 5 && (
          <div className="flex items-center gap-2 rounded-lg border border-green-500/30 bg-green-500/5 p-3 text-sm text-green-600">
            <CheckCircle2 className="h-5 w-5" />5 foto berhasil dikumpulkan.
          </div>
        )}
      </CardContent>
      <Button onClick={() => submitPhotos(student.uuid)} disabled={photos.length < 3} className="w-full sm:w-auto">
        <ScanFace className="mr-2 h-4 w-4" />
        Daftarkan Wajah
      </Button>
    </Card>
  );
}
