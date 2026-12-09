import { Button } from '@/components/ui/button';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { router, useForm } from '@inertiajs/react';
import { Trash2, Upload } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';

interface Props {
  currentPhoto?: string | null;
  uploadUrl: string;
  reloadProps?: string[];
  open: boolean;
  onOpenChange: (open: boolean) => void;
  title?: string;
  desc?: string;
  photo_url: string;
}

const UploadPhotoDialog = ({
  currentPhoto,
  uploadUrl,
  reloadProps,
  open,
  onOpenChange,
  title = 'Upload Foto Swafoto',
  desc = 'Unggah foto swafoto untuk memperbarui foto profil Anda.',
  photo_url,
}: Props) => {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [preview, setPreview] = useState<string | null>(currentPhoto ?? null);
  const [error, setError] = useState<string | null>(null);
  const { data, setData, post, transform, processing, reset } = useForm<{
    photo: File | null;
  }>({
    photo: null,
  });

  useEffect(() => {
    setPreview(currentPhoto ?? null);
  }, [currentPhoto, open]);

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];

    if (!file) return;

    setError(null);

    const allowedTypes = ['image/jpeg', 'image/jpg', 'image/png', 'image/webp'];

    if (!allowedTypes.includes(file.type)) {
      setError('Format foto harus JPG, PNG, atau WEBP.');
      return;
    }

    if (file.size > 1 * 1024 * 1024) {
      setError('Ukuran foto maksimal 1 MB.');
      return;
    }

    setData('photo', file);

    const previewUrl = URL.createObjectURL(file);
    setPreview(previewUrl);
  };

  const handleRemovePhoto = () => {
    setPreview(null);
    setData('photo', null);
    setError(null);

    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  const handleUpload = () => {
    if (!data.photo) {
      setError('Silakan pilih foto terlebih dahulu.');
      return;
    }

    transform((data) => ({
      ...data,
      _method: 'PATCH',
    }));

    post(uploadUrl, {
      forceFormData: true,
      onSuccess: () => {
        onOpenChange(false);
        reset();
        router.reload({
          only: reloadProps,
        });
      },
    });
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle>{title}</DialogTitle>

          <DialogDescription>{desc}</DialogDescription>
        </DialogHeader>

        <div className="space-y-5">
          <div className="flex flex-col items-center gap-4">
            <div className="bg-muted relative flex size-40 items-center justify-center overflow-hidden rounded-full border">
              {preview ? (
                <img src={preview} alt="Preview foto swafoto" className="size-full object-cover" />
              ) : (
                <img src={photo_url} alt="Preview foto swafoto" className="size-full object-cover" />
              )}
            </div>

            {preview && (
              <Button type="button" variant="outline" size="sm" onClick={handleRemovePhoto}>
                <Trash2 className="mr-2 size-4" />
                Hapus Foto
              </Button>
            )}
          </div>

          <div className="space-y-2">
            <Input ref={fileInputRef} type="file" accept="image/jpeg,image/jpg,image/png,image/webp" onChange={handleFileChange} />

            <p className="text-muted-foreground text-xs">JPG, PNG, WEBP. Maksimal 5 MB.</p>

            {error && <p className="text-destructive text-sm">{error}</p>}
          </div>

          <div className="flex justify-end gap-2">
            <Button type="button" variant="outline" onClick={() => onOpenChange(false)}>
              Batal
            </Button>

            <Button type="button" onClick={handleUpload} disabled={!data.photo || processing}>
              <Upload className="mr-2 size-4" />
              {processing ? 'Mengupload...' : 'Upload Foto'}
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default UploadPhotoDialog;
