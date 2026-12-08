import { Button } from '@/components/ui/button';
import { DialogClose } from '@/components/ui/dialog';
import { Field, FieldError, FieldGroup, FieldLabel } from '@/components/ui/field';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Spinner } from '@/components/ui/spinner';
import { SchoolClassesForm } from '@/schemas/school-classes.schema';
import { Major } from '@/types/major.type';
import { useForm } from '@inertiajs/react';

interface Props {
  form: ReturnType<typeof useForm<SchoolClassesForm>>;
  onSubmit: (e: React.FormEvent<HTMLFormElement>) => void;
  majors: Major[];
}

const FormSchoolClasses = ({ form, onSubmit, majors }: Props) => {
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
            onChange={(e) => form.setData('grade', Number(e.target.value))}
            aria-invalid={!!form.errors.grade}
          />
          {form.errors.grade && <FieldError errors={[{ message: form.errors.grade }]} />}
        </Field>
        <Field className="gap-2" data-invalid={!!form.errors.major_id}>
          <FieldLabel htmlFor="major_id">Jurusan</FieldLabel>
          <Select value={form.data.major_id.toString()} onValueChange={(value) => form.setData('major_id', Number(value))}>
            <SelectTrigger aria-invalid={!!form.errors.major_id}>
              <SelectValue placeholder="Pilih jurusan" />
            </SelectTrigger>
            <SelectContent>
              {majors.map((major) => (
                <SelectItem key={major.id} value={major.id.toString()}>
                  {major.name} ( {major.code} )
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
          {form.errors.major_id && <FieldError errors={[{ message: form.errors.major_id }]} />}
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

export default FormSchoolClasses;
