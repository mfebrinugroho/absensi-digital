import BottomNav from '@/layouts/home/bottom-nav';
import Footer from '@/layouts/home/footer';
import Navbar from '@/layouts/home/navbar';
import { NavItem } from '@/types';
import { House, ScanBarcode } from 'lucide-react';

const navItems: NavItem[] = [
    {
        title: 'Beranda',
        url: '/',
        icon: House,
    },
    {
        title: 'Scanner',
        url: '/scan',
        icon: ScanBarcode,
    },
];

const HomeLayout = ({ children }: { children: React.ReactNode }) => {
    return (
        <div className="bg-background text-foreground flex min-h-screen flex-col font-sans">
            <Navbar items={navItems} />
            <main className="bg-background-secondary flex-1">{children}</main>
            <Footer />
            <BottomNav items={navItems} />
        </div>
    );
};

export default HomeLayout;
