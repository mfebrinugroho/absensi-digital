import NavBrand from '@/components/home/nav-brand';
import NavList from '@/components/home/nav-list';
import { Button } from '@/components/ui/button';
import UseScrolled from '@/hooks/use-scrolled';
import { NavItem } from '@/types';
import { Link, usePage } from '@inertiajs/react';
import { LogIn } from 'lucide-react';

const Navbar = ({ items = [] }: { items: NavItem[] }) => {
    const page = usePage();
    const isScrolled = UseScrolled();

    return (
        <header
            className={`fixed top-0 z-50 w-full transition-all duration-300 ${isScrolled ? 'border-b border-slate-200/80 bg-white/95 shadow-lg backdrop-blur-md' : 'border-transparent bg-transparent'}`}
        >
            <nav className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
                <NavBrand />

                <div className="hidden items-center gap-8 md:flex">
                    {items.map((item) => (
                        <NavList url={item.url} key={item.title}>
                            {item.icon && <item.icon className="h-4 w-4" />}
                            <span>{item.title}</span>
                        </NavList>
                    ))}
                </div>

                <div className="flex items-center gap-2">
                    <div className="flex items-center gap-2 pl-2">
                        <Button
                            asChild
                            size="sm"
                            className={`font-semibold ${isScrolled ? 'bg-emerald-700 text-white hover:bg-emerald-700/80' : 'bg-white text-emerald-700 hover:bg-white/80'}`}
                        >
                            <Link href={route('login')}>
                                Login <LogIn />
                            </Link>
                        </Button>
                        {/* <NavAppreance /> */}
                    </div>
                </div>
            </nav>

            {/* <nav className="hidden items-center gap-1 md:flex lg:gap-1.5" role="tablist">
                    {items.map((item) => (
                        <NavList url={item.url} key={item.title} isScrolled={isScrolled}>
                            {item.icon && <item.icon className="h-4 w-4" />}
                            <span>{item.title}</span>
                        </NavList>
                    ))}
                </nav> */}
            {/* <div className="flex items-center gap-2">
                    <div className="flex items-center gap-2 pl-2">
                        <Button asChild size="sm" variant="outline" className="font-semibold">
                            <Link href={route('login')}>
                                Login <LogIn />
                            </Link>
                        </Button>
                        <NavAppreance />
                    </div>
                </div> */}
        </header>
    );
};

export default Navbar;
