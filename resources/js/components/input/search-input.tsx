import { SearchIcon, X } from 'lucide-react';
import { InputGroup, InputGroupAddon, InputGroupInput } from '../ui/input-group';

interface Props {
  value: string;
  onChange: (value: string) => void;
}

const SearchInput = ({ value, onChange }: Props) => {
  return (
    <InputGroup className="rounded-full px-2 py-4 shadow-md dark:border-white/20 dark:shadow-black/80">
      <InputGroupInput
        id="inline-start-input"
        className="text-muted-foreground text-sm"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder="Search..."
      />
      <InputGroupAddon align="inline-start">
        <SearchIcon className="text-muted-foreground" />
      </InputGroupAddon>

      {value && (
        <InputGroupAddon>
          <button
            type="button"
            onClick={() => onChange('')}
            className="text-muted-foreground hover:text-foreground absolute top-1/2 right-3 -translate-y-1/2 cursor-pointer transition-colors"
          >
            <X className="h-4 w-4" />
          </button>
        </InputGroupAddon>
      )}
    </InputGroup>
  );
};

export default SearchInput;
