import UseScrolled from '@/hooks/use-scrolled';
import { Link } from '@inertiajs/react';
import React from 'react';

interface NavListProps {
    children: React.ReactNode;
    isActive?: boolean;
    url: string;
}

const NavList = ({ children, url }: NavListProps) => {
    const isScrolled = UseScrolled();

    return (
        <Link
            href={url}
            className={`flex items-center justify-center gap-2 rounded-lg px-3 py-2 text-sm font-medium transition-colors ${isScrolled ? 'hover:bg-primary hover:text-primary-foreground text-emerald-700' : 'text-white hover:bg-white hover:text-emerald-700'}`}
        >
            {children}
        </Link>
    );
};

export default NavList;
