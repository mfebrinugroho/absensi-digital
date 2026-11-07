interface BottomNavProps {
    isActive?: boolean;
    children: React.ReactNode;
}

const BottomNavList = ({ isActive = false, children }: BottomNavProps) => {
    return (
        <button
            className={`flex flex-col items-center justify-center rounded-xl px-4 py-1 ${
                isActive ? 'bg-primary text-primary-foreground' : 'text-neutral'
            }`}
        >
            {children}
        </button>
    );
};

export default BottomNavList;
