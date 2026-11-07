import { Link } from '@inertiajs/react';
import React from 'react';

interface NavListProps {
    children: React.ReactNode;
    isActive?: boolean;
    url: string;
}

const NavList = ({ children, isActive, url }: NavListProps) => {
    return (
        <Link
            href={url}
            role="tab"
            className={`flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold transition-all ${isActive ? 'bg-navbar text-primary shadow-sm' : 'hover:text-primary'}`}
        >
            {children}
        </Link>
    );
};

export default NavList;
