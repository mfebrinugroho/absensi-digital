import Navbar from '@/layouts/home/navbar';
import { NavItem } from '@/types';
import { House, ScanBarcode } from 'lucide-react';
import BottomNav from './home/bottom-nav';
import Footer from './home/footer';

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
        <div className="min-h-screen bg-slate-50 font-sans text-slate-900 antialiased">
            <div className="animate-fadeIn">
                <Navbar items={navItems} />
                <main className="flex-1">{children}</main>
                <Footer />
                <BottomNav items={navItems} />
            </div>
        </div>
    );
};

export default HomeLayout;
