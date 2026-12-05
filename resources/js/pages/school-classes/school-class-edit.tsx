import EditFormSchoolClasses from '@/components/form/school-classes/edit-form-school-classes';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { SchoolClass } from '@/types/school-class.type';
import { GraduationCap } from 'lucide-react';

interface Props {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  schoolClass: SchoolClass | null;
}

const SchoolClassEdit = ({ open, onOpenChange, schoolClass }: Props) => {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="border-border/70 gap-6 rounded-2xl p-6 shadow-2xl sm:max-w-md sm:p-7">
        <DialogHeader className="gap-4 text-left sm:text-left">
          <div className="flex items-start gap-4">
            <div className="bg-primary/10 text-primary flex size-11 shrink-0 items-center justify-center rounded-xl">
              <GraduationCap className="size-5" aria-hidden="true" />
            </div>
            <div className="space-y-1.5">
              <DialogTitle className="text-xl font-semibold tracking-tight">Edit Kelas</DialogTitle>
              <DialogDescription className="max-w-xs leading-relaxed">Perbarui informasi kelas untuk memperbarui data sekolah.</DialogDescription>
            </div>
          </div>
          <div className="bg-border/70 h-px w-full" aria-hidden="true" />
        </DialogHeader>

        <EditFormSchoolClasses onSuccess={() => onOpenChange(false)} schoolClass={schoolClass} />
      </DialogContent>
    </Dialog>
  );
};

export default SchoolClassEdit;
