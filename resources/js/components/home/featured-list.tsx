interface FeaturedListProps {
    colorCard: string;
    colorIcon: string;
    colorBadge: string;
    children: React.ReactNode;
    textBadge: string;
    title: string;
    text: string;
}

const FeaturedList = ({ colorCard, colorIcon, colorBadge, children, textBadge, title, text }: FeaturedListProps) => {
    return (
        <div className={`bg-background-secondary group rounded-2xl border p-6 shadow-sm transition-all hover:shadow-md ${colorCard}`}>
            <div className={`mb-4 flex h-12 w-12 items-center justify-center rounded-xl transition-colors ${colorIcon}`}>{children}</div>
            <span className={`rounded px-2 py-0.5 text-xs font-bold ${colorBadge}`}>{textBadge}</span>
            <h3 className="text-neutral mt-2 mb-1 text-lg font-semibold">{title}</h3>
            <p className="text-neutral text-sm">{text}</p>
        </div>
    );
};

export default FeaturedList;
