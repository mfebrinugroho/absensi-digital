import NavAppreance from '@/components/home/nav-appreance';
import NavBrand from '@/components/home/nav-brand';
import NavList from '@/components/home/nav-list';
import { usePage } from '@inertiajs/react';
import { House, ScanBarcode } from 'lucide-react';

const Navbar = () => {
    const { url } = usePage();

    return (
        <header className="bg-navbar text-navbar-foreground border-border sticky top-0 z-50 h-14 border-b px-4 shadow-sm md:px-12">
            <div className="mx-auto flex h-full items-center justify-between md:max-w-7xl">
                <NavBrand />
                <div className="flex items-center gap-2">
                    <nav
                        className="bg-background-secondary border-navbar-border hidden items-center rounded-xl border p-1 shadow-inner md:flex"
                        role="tablist"
                    >
                        <NavList isActive={url === '/'} url={route('home')}>
                            <House className="h-4 w-4" />
                            <span className="hidden md:inline">Beranda</span>
                        </NavList>
                        <NavList isActive={url.startsWith('/scan')} url={route('scan')}>
                            <ScanBarcode className="h-4 w-4" />
                            <span className="hidden md:inline">Kiosk Scan</span>
                        </NavList>
                    </nav>

                    <div className="border-navbar-border flex items-center gap-1 pl-2 md:border-l">
                        <NavAppreance />
                    </div>
                </div>
            </div>
        </header>
    );
};

export default Navbar;
