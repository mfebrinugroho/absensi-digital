import NavAppreance from '@/components/home/nav-appreance';
import NavBrand from '@/components/home/nav-brand';
import NavList from '@/components/home/nav-list';
import { Button } from '@/components/ui/button';
import { NavItem } from '@/types';
import { Link, usePage } from '@inertiajs/react';
import { LogIn } from 'lucide-react';

const Navbar = ({ items = [] }: { items: NavItem[] }) => {
    const page = usePage();

    return (
        <header className="bg-navbar text-navbar-foreground border-border sticky top-0 z-50 h-14 border-b px-4 shadow-sm md:px-12">
            <div className="mx-auto flex h-full items-center justify-between md:max-w-7xl">
                <NavBrand />
                <div className="flex items-center gap-2">
                    <nav
                        className="bg-background-secondary border-navbar-border hidden items-center rounded-xl border p-1 shadow-inner md:flex"
                        role="tablist"
                    >
                        {items.map((item) => (
                            <NavList isActive={item.url === page.url} url={item.url} key={item.title}>
                                {item.icon && <item.icon className="h-4 w-4" />}
                                <span className="hidden md:inline">{item.title}</span>
                            </NavList>
                        ))}
                    </nav>

                    <div className="border-navbar-border flex items-center gap-1 pl-2 md:border-l">
                        <Button asChild size="sm" variant="outline" className="font-semibold">
                            <Link href={route('login')}>
                                {' '}
                                Login <LogIn />
                            </Link>
                        </Button>
                        <NavAppreance />
                    </div>
                </div>
            </div>
        </header>
    );
};

export default Navbar;
