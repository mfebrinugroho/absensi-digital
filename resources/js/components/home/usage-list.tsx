interface UsageListProps {
    children: React.ReactNode;
    title: string;
    text: string;
    number: string;
}

const UsageList = ({ children, title, text, number }: UsageListProps) => {
    return (
        <div className="bg-background border-primary-soft/60 relative flex flex-col items-center rounded-2xl border p-6 text-center shadow-sm">
            <div className="bg-primary text-primary-foreground ring-primary/40 mb-4 flex h-12 w-12 items-center justify-center rounded-full text-lg font-bold ring-4">
                {number}
            </div>
            <div className="bg-card text-primary mb-3 flex h-16 w-16 items-center justify-center rounded-2xl">{children}</div>
            <h4 className="text-neutral text-base font-semibold">{title}</h4>
            <p className="text-neutral mt-2 text-xs">{text}</p>
        </div>
    );
};

export default UsageList;
