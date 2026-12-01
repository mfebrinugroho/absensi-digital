import CreateFormSchoolClasses from '@/components/form/school-classes/create-form-school-classes';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from '@/components/ui/dialog';

interface Props {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

const SchoolClassDialog = ({ open, onOpenChange }: Props) => {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-sm">
        <DialogHeader>
          <DialogTitle>Tambah Kelas</DialogTitle>
          <DialogDescription>Tambah kelas baru disini. Tekan simpan ketika selesai.</DialogDescription>
        </DialogHeader>

        <CreateFormSchoolClasses />
      </DialogContent>
    </Dialog>
  );
};

export default SchoolClassDialog;
