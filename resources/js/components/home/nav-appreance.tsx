import { useAppearance } from '@/hooks/use-appearance';
import { Moon, Sun } from 'lucide-react';
import { Button } from '../ui/button';

const NavAppreance = () => {
    const { appearance, updateAppearance } = useAppearance();

    const toggleTheme = () => {
        updateAppearance(appearance === 'dark' ? 'light' : 'dark');
    };
    return (
        <Button variant="outline" className="hflex h-8 w-8 items-center justify-center rounded-lg" onClick={toggleTheme} title="Mode Siang / Gelap">
            {appearance === 'dark' ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
        </Button>
    );
};

export default NavAppreance;
