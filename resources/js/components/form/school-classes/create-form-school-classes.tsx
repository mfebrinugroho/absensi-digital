import { Button } from '@/components/ui/button';
import { Field, FieldGroup } from '@/components/ui/field';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';

const CreateFormSchoolClasses = () => {
  return (
    <form>
      <FieldGroup>
        <Field>
          <Label htmlFor="name-1">Nama</Label>
          <Input id="name-1" name="name" defaultValue="Pedro Duarte" />
        </Field>
        <Field>
          <Label htmlFor="username-1">Tingkatan</Label>
          <Input id="username-1" name="username" defaultValue="@peduarte" />
        </Field>
        <Field>
          <Label htmlFor="username-1">Jurusan</Label>
          <Input id="username-1" name="username" defaultValue="@peduarte" />
        </Field>
        <Field>
          <Label htmlFor="username-1">Ruangan</Label>
          <Input id="username-1" name="username" defaultValue="@peduarte" />
        </Field>
      </FieldGroup>

      <div className="mt-4 flex items-center justify-end gap-4">
        <Button variant="destructive" size="sm" className="w-24 cursor-pointer">
          Batal
        </Button>
        <Button type="submit" size="sm" className="w-24 cursor-pointer">
          Simpan
        </Button>
      </div>
    </form>
  );
};

export default CreateFormSchoolClasses;
