import { Link } from '@inertiajs/react';

interface BottomNavProps {
    isActive?: boolean;
    children: React.ReactNode;
    url: string;
}

const BottomNavList = ({ isActive = false, children, url }: BottomNavProps) => {
    return (
        <Link
            href={url}
            className={`flex flex-col items-center justify-center rounded-xl px-4 py-1 ${isActive ? 'bg-emerald-700 text-white shadow-md' : 'text-emerald-700'}`}
        >
            {children}
        </Link>
    );
};

export default BottomNavList;
