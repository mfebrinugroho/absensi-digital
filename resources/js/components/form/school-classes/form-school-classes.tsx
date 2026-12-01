import { Button } from '@/components/ui/button';
import { DialogClose } from '@/components/ui/dialog';
import { Field, FieldError, FieldGroup, FieldLabel } from '@/components/ui/field';
import { Input } from '@/components/ui/input';
import { Spinner } from '@/components/ui/spinner';
import { SchoolClassesForm } from '@/schemas/school-classes.schema';
import { useForm } from '@inertiajs/react';

interface Props {
  form: ReturnType<typeof useForm<SchoolClassesForm>>;
  onSubmit: (e: React.FormEvent<HTMLFormElement>) => void;
}

const FormSchoolClasses = ({ form, onSubmit }: Props) => {
  return (
    <form onSubmit={onSubmit} className="flex flex-col">
      <FieldGroup className="gap-4">
        <Field className="gap-2" data-invalid={!!form.errors.name}>
          <FieldLabel htmlFor="name">Nama</FieldLabel>
          <Input
            id="name"
            type="text"
            placeholder="Nama Kelas"
            value={form.data.name}
            onChange={(e) => form.setData('name', e.target.value)}
            aria-invalid={!!form.errors.name}
          />
          {form.errors.name && <FieldError errors={[{ message: form.errors.name }]} />}
        </Field>
        <Field className="gap-2" data-invalid={!!form.errors.grade}>
          <FieldLabel htmlFor="grade">Tingkatan</FieldLabel>
          <Input
            id="grade"
            type="text"
            placeholder="Tingkatan Kelas"
            value={form.data.grade}
            onChange={(e) => form.setData('grade', e.target.value)}
            aria-invalid={!!form.errors.grade}
          />
          {form.errors.grade && <FieldError errors={[{ message: form.errors.grade }]} />}
        </Field>
        <Field className="gap-2" data-invalid={!!form.errors.major}>
          <FieldLabel htmlFor="major">Jurusan</FieldLabel>
          <Input
            id="major"
            type="text"
            placeholder="Jurusan Kelas"
            value={form.data.major}
            onChange={(e) => form.setData('major', e.target.value)}
            aria-invalid={!!form.errors.major}
          />
          {form.errors.major && <FieldError errors={[{ message: form.errors.major }]} />}
        </Field>
        <Field className="gap-2" data-invalid={!!form.errors.room}>
          <FieldLabel htmlFor="room">Ruangan</FieldLabel>
          <Input
            id="room"
            type="text"
            placeholder="Ruangan Kelas"
            value={form.data.room}
            onChange={(e) => form.setData('room', e.target.value)}
            aria-invalid={!!form.errors.room}
          />
          {form.errors.room && <FieldError errors={[{ message: form.errors.room }]} />}
        </Field>
      </FieldGroup>

      <div className="border-border/70 mt-6 flex flex-col-reverse gap-2 border-t pt-5 sm:flex-row sm:justify-end">
        <DialogClose asChild>
          <Button variant="outline" size="default" className="w-full cursor-pointer rounded-xl sm:w-auto sm:min-w-24">
            Batal
          </Button>
        </DialogClose>
        <Button type="submit" size="default" className="w-full cursor-pointer rounded-xl shadow-sm sm:w-auto sm:min-w-24" disabled={form.processing}>
          {form.processing && <Spinner />}
          {form.processing ? 'Menyimpan...' : 'Simpan'}
        </Button>
      </div>
    </form>
  );
};

export default FormSchoolClasses;
