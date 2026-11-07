import BottomNavList from '@/components/home/bottom-nav-list';
import { House, ScanQrCode } from 'lucide-react';

const BottomNav = () => {
    return (
        <nav className="bg-navbar border-primary-soft/60 fixed right-0 bottom-0 left-0 z-50 flex h-16 w-full items-center justify-around border-t px-2 py-2 shadow-md md:hidden">
            <BottomNavList isActive={true}>
                <House className="h-5 w-5" />
                <span className="text-xs font-semibold">Beranda</span>
            </BottomNavList>
            <BottomNavList>
                <ScanQrCode className="h-5 w-5" />
                <span className="text-xs font-semibold">Scan QR</span>
            </BottomNavList>
        </nav>
    );
};

export default BottomNav;
