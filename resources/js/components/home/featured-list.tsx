import { Badge } from '../ui/badge';

interface FeaturedListProps {
    children: React.ReactNode;
    textBadge: string;
    title: string;
    text: string;
}

const FeaturedList = ({ children, textBadge, title, text }: FeaturedListProps) => {
    return (
        <div className={`group rounded-2xl border border-emerald-300 p-6 shadow-sm transition-all hover:border-emerald-500 hover:shadow-md`}>
            <div
                className={`mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-emerald-200 text-emerald-600 transition-colors group-hover:bg-emerald-300 group-hover:text-emerald-800`}
            >
                {children}
            </div>
            <Badge variant="success">{textBadge}</Badge>
            <h3 className="text-neutral mt-2 mb-1 text-lg font-semibold">{title}</h3>
            <p className="text-neutral text-sm">{text}</p>
        </div>
    );
};

export default FeaturedList;
