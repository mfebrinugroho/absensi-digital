import BottomNavList from '@/components/home/bottom-nav-list';
import { NavItem } from '@/types';
import { usePage } from '@inertiajs/react';

const BottomNav = ({ items = [] }: { items: NavItem[] }) => {
    const page = usePage();

    return (
        <nav className="bg-navbar border-primary fixed right-0 bottom-0 left-0 z-50 flex h-16 w-full items-center justify-around border-t px-2 py-2 shadow-lg md:hidden">
            {items.map((item) => (
                <BottomNavList isActive={item.url === page.url} key={item.title} url={item.url}>
                    {item.icon && <item.icon className="h-5 w-5" />}
                    <span className="text-xs font-semibold">{item.title}</span>
                </BottomNavList>
            ))}
        </nav>
    );
};

export default BottomNav;
