import { Dot } from 'lucide-react';
import { Field, FieldLabel } from '../ui/field';
import { Select, SelectContent, SelectGroup, SelectItem, SelectTrigger, SelectValue } from '../ui/select';

interface Props {
  value: number;
  onChange: (value: number) => void;
  from: number;
  to: number;
  total: number;
}

const PerPage = ({ value, onChange, from, to, total }: Props) => {
  return (
    <div className="flex items-center justify-between gap-2">
      <Field orientation="horizontal" className="w-fit">
        <FieldLabel htmlFor="select-rows-per-page" className="text-muted-foreground text-sm font-normal">
          Tampilkan
        </FieldLabel>
        <Select value={value.toString()} onValueChange={(value) => onChange(Number(value))}>
          <SelectTrigger className="h-8 w-16 text-xs" id="select-rows-per-page">
            <SelectValue />
          </SelectTrigger>
          <SelectContent align="start">
            <SelectGroup>
              <SelectItem value="5">5</SelectItem>
              <SelectItem value="10">10</SelectItem>
              <SelectItem value="50">50</SelectItem>
              <SelectItem value="100">100</SelectItem>
            </SelectGroup>
          </SelectContent>
        </Select>
        <span className="text-muted-foreground text-sm font-normal">baris per halaman</span>
      </Field>
      <Dot className="text-muted-foreground h-6 w-6" />
      <p className="text-muted-foreground text-sm">
        Menampilkan {from ?? 0}-{to ?? 0} dari {total ?? 0} data.
      </p>
    </div>
  );
};

export default PerPage;
