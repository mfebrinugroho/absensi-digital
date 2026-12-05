import { Button } from '@/components/ui/button';
import { Calendar } from '@/components/ui/calendar';
import { Field, FieldError, FieldGroup, FieldLabel } from '@/components/ui/field';
import { Input } from '@/components/ui/input';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Spinner } from '@/components/ui/spinner';
import { StudentsForm } from '@/schemas/students.schema';
import { SchoolClassSelect } from '@/types/school-class.type';
import { Link, useForm } from '@inertiajs/react';
import { format } from 'date-fns/format';
import { id } from 'date-fns/locale/id';
import { Calendar as CalendarIcon } from 'lucide-react';
import { useState } from 'react';

interface Props {
  form: ReturnType<typeof useForm<StudentsForm>>;
  onSubmit: (e: React.FormEvent<HTMLFormElement>) => void;
  schoolClasses: SchoolClassSelect[];
}

const FormStudent = ({ form, onSubmit, schoolClasses }: Props) => {
  const [openDate, setOpenDate] = useState(false);
  const [date, setDate] = useState<Date | undefined>(undefined);

  return (
    <form onSubmit={onSubmit} className="mt-6 w-full space-y-6">
      <FieldGroup>
        <div className="grid grid-cols-2 gap-4">
          <Field className="gap-2" data-invalid={!!form.errors.nis}>
            <FieldLabel htmlFor="nis">NIS</FieldLabel>
            <Input
              id="nis"
              type="text"
              placeholder="Nomor Induk Siswa"
              value={form.data.nis}
              onChange={(e) => form.setData('nis', e.target.value)}
              aria-invalid={!!form.errors.nis}
            />
            {form.errors.nis && <FieldError errors={[{ message: form.errors.nis }]} />}
          </Field>
          <Field className="gap-2" data-invalid={!!form.errors.school_class_id}>
            <FieldLabel htmlFor="school_class_id">Kelas</FieldLabel>
            <Select value={form.data.school_class_id} onValueChange={(value) => form.setData('school_class_id', value)}>
              <SelectTrigger aria-invalid={!!form.errors.school_class_id}>
                <SelectValue placeholder="Pilih kelas" />
              </SelectTrigger>
              <SelectContent>
                {schoolClasses.map((schoolClass) => (
                  <SelectItem key={schoolClass.id} value={schoolClass.id.toString()}>
                    {schoolClass.name}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
            {form.errors.school_class_id && <FieldError errors={[{ message: form.errors.school_class_id }]} />}
          </Field>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <Field className="gap-2" data-invalid={!!form.errors.name}>
            <FieldLabel htmlFor="name">Nama</FieldLabel>
            <Input
              id="name"
              type="text"
              placeholder="Nama Siswa"
              value={form.data.name}
              onChange={(e) => form.setData('name', e.target.value)}
              aria-invalid={!!form.errors.name}
            />
            {form.errors.name && <FieldError errors={[{ message: form.errors.name }]} />}
          </Field>
          <Field className="gap-2" data-invalid={!!form.errors.gender}>
            <FieldLabel htmlFor="gender">Jenis Kelamin</FieldLabel>
            <Select value={form.data.gender} onValueChange={(value) => form.setData('gender', value)}>
              <SelectTrigger aria-invalid={!!form.errors.gender}>
                <SelectValue placeholder="Pilih gender" />
              </SelectTrigger>

              <SelectContent>
                <SelectItem value="male">Laki-laki</SelectItem>
                <SelectItem value="female">Perempuan</SelectItem>
              </SelectContent>
            </Select>
            {form.errors.gender && <FieldError errors={[{ message: form.errors.gender }]} />}
          </Field>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <Field className="gap-2" data-invalid={!!form.errors.birth_place}>
            <FieldLabel htmlFor="birth_place">Tempat Lahir</FieldLabel>
            <Input
              id="birth_place"
              type="text"
              placeholder="Tempat Lahir"
              value={form.data.birth_place}
              onChange={(e) => form.setData('birth_place', e.target.value)}
              aria-invalid={!!form.errors.birth_place}
            />
            {form.errors.birth_place && <FieldError errors={[{ message: form.errors.birth_place }]} />}
          </Field>
          <Field className="gap-2" data-invalid={!!form.errors.birth_date}>
            <FieldLabel htmlFor="birth_date">Tanggal Lahir</FieldLabel>
            <Popover open={openDate} onOpenChange={setOpenDate}>
              <PopoverTrigger asChild>
                <Button
                  variant="outline"
                  id="birth_date"
                  className="text-muted-foreground h-8 w-full justify-between rounded-lg text-left font-normal"
                >
                  {date ? format(date, 'dd MMMM yyyy', { locale: id }) : 'Pilih tanggal lahir'}
                  <CalendarIcon />
                </Button>
              </PopoverTrigger>
              <PopoverContent className="w-auto overflow-hidden p-0" align="start">
                <Calendar
                  mode="single"
                  selected={date}
                  defaultMonth={date}
                  captionLayout="dropdown"
                  disabled={{ after: new Date() }}
                  onSelect={(selectedDate) => {
                    setDate(selectedDate);

                    form.setData('birth_date', selectedDate ? format(selectedDate, 'yyyy-MM-dd') : '');

                    setOpenDate(false);
                  }}
                />
              </PopoverContent>
            </Popover>
            {form.errors.birth_date && <FieldError errors={[{ message: form.errors.birth_date }]} />}
          </Field>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <Field className="gap-2" data-invalid={!!form.errors.address}>
            <FieldLabel htmlFor="address">Alamat</FieldLabel>
            <Input
              id="address"
              type="text"
              placeholder="Alamat"
              value={form.data.address}
              onChange={(e) => form.setData('address', e.target.value)}
              aria-invalid={!!form.errors.address}
            />
            {form.errors.address && <FieldError errors={[{ message: form.errors.address }]} />}
          </Field>
          <Field className="gap-2" data-invalid={!!form.errors.phone}>
            <FieldLabel htmlFor="phone">Nomor HP</FieldLabel>
            <Input
              id="phone"
              type="text"
              placeholder="Nomor HP"
              value={form.data.phone}
              onChange={(e) => form.setData('phone', e.target.value)}
              aria-invalid={!!form.errors.phone}
            />
            {form.errors.phone && <FieldError errors={[{ message: form.errors.phone }]} />}
          </Field>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <Field className="gap-2" data-invalid={!!form.errors.email}>
            <FieldLabel htmlFor="email">Email</FieldLabel>
            <Input
              id="email"
              type="text"
              placeholder="Email"
              value={form.data.email}
              onChange={(e) => form.setData('email', e.target.value)}
              aria-invalid={!!form.errors.email}
            />
            {form.errors.email && <FieldError errors={[{ message: form.errors.email }]} />}
          </Field>

          <Field className="gap-2" data-invalid={!!form.errors.status}>
            <FieldLabel htmlFor="status">Status</FieldLabel>
            <Select value={form.data.status} onValueChange={(value) => form.setData('status', value)}>
              <SelectTrigger aria-invalid={!!form.errors.status}>
                <SelectValue placeholder="Pilih Status" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="active">Active</SelectItem>
                <SelectItem value="inactive">Inactive</SelectItem>
                <SelectItem value="graduated">Graduated</SelectItem>
              </SelectContent>
            </Select>
            {form.errors.status && <FieldError errors={[{ message: form.errors.status }]} />}
          </Field>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <Field className="gap-2" data-invalid={!!form.errors.parent_name}>
            <FieldLabel htmlFor="parent_name">Nama Orang Tua</FieldLabel>
            <Input
              id="parent_name"
              type="text"
              placeholder="Nama Orang Tua"
              value={form.data.parent_name}
              onChange={(e) => form.setData('parent_name', e.target.value)}
              aria-invalid={!!form.errors.parent_name}
            />
            {form.errors.parent_name && <FieldError errors={[{ message: form.errors.parent_name }]} />}
          </Field>
          <Field className="gap-2" data-invalid={!!form.errors.parent_phone}>
            <FieldLabel htmlFor="parent_phone">Nomor HP Orang Tua</FieldLabel>
            <Input
              id="parent_phone"
              type="text"
              placeholder="Nomor HP Orang Tua"
              value={form.data.parent_phone}
              onChange={(e) => form.setData('parent_phone', e.target.value)}
              aria-invalid={!!form.errors.parent_phone}
            />
            {form.errors.parent_phone && <FieldError errors={[{ message: form.errors.parent_phone }]} />}
          </Field>
        </div>
      </FieldGroup>

      <div className="mt-6 flex justify-end gap-4">
        <Button asChild variant="destructive" size="default" className="cursor-pointer px-8 py-4">
          <Link href={route('students.index')}>Kembali</Link>
        </Button>
        <Button type="submit" size="default" className="cursor-pointer px-8 py-4" disabled={form.processing}>
          {form.processing && <Spinner />}
          {form.processing ? 'Menyimpan...' : 'Simpan'}
        </Button>
      </div>
    </form>
  );
};

export default FormStudent;
