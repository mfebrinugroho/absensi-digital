import { Button } from '@/components/ui/button';
import { DialogClose } from '@/components/ui/dialog';
import { Field, FieldError, FieldGroup, FieldLabel } from '@/components/ui/field';
import { Input } from '@/components/ui/input';
import { Spinner } from '@/components/ui/spinner';
import { MajorsForm } from '@/schemas/majors.schema';
import { useForm } from '@inertiajs/react';

interface Props {
  form: ReturnType<typeof useForm<MajorsForm>>;
  onSubmit: (e: React.FormEvent<HTMLFormElement>) => void;
}

const FormMajors = ({ form, onSubmit }: Props) => {
  return (
    <form onSubmit={onSubmit} className="flex flex-col">
      <FieldGroup className="gap-4">
        <Field className="gap-2" data-invalid={!!form.errors.code}>
          <FieldLabel htmlFor="code">Kode Jurusan</FieldLabel>
          <Input
            id="code"
            type="text"
            placeholder="Kode Jurusan"
            value={form.data.code}
            onChange={(e) => form.setData('code', e.target.value.toUpperCase())}
            aria-invalid={!!form.errors.code}
          />
          {form.errors.code && <FieldError errors={[{ message: form.errors.code }]} />}
        </Field>
        <Field className="gap-2" data-invalid={!!form.errors.name}>
          <FieldLabel htmlFor="name">Nama</FieldLabel>
          <Input
            id="name"
            type="text"
            placeholder="Nama Jurusan"
            value={form.data.name}
            onChange={(e) => form.setData('name', e.target.value)}
            aria-invalid={!!form.errors.name}
          />
          {form.errors.name && <FieldError errors={[{ message: form.errors.name }]} />}
        </Field>
      </FieldGroup>

      <div className="mt-6 flex flex-col-reverse gap-2 sm:flex-row sm:justify-end">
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

export default FormMajors;
