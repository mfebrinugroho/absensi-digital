import { useAppearance } from '@/hooks/use-appearance';
import { Moon, Sun } from 'lucide-react';

const NavAppreance = () => {
    const { appearance, updateAppearance } = useAppearance();

    const toggleTheme = () => {
        updateAppearance(appearance === 'dark' ? 'light' : 'dark');
    };
    return (
        <button
            className="hover:bg-background-secondary flex h-8 w-8 items-center justify-center rounded-lg transition-colors"
            onClick={toggleTheme}
            title="Mode Siang / Gelap"
        >
            {appearance === 'dark' ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
        </button>
    );
};

export default NavAppreance;
