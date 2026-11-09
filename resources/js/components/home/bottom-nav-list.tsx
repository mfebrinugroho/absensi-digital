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
            className={`flex flex-col items-center justify-center rounded-xl px-4 py-1 ${
                isActive ? 'bg-primary text-primary-foreground' : 'text-neutral'
            }`}
        >
            {children}
        </Link>
    );
};

export default BottomNavList;
