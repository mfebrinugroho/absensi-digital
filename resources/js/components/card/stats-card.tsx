import { Card, CardContent } from '@/components/ui/card';
import { LucideIcon } from 'lucide-react';

interface StatsCardProps {
  title: string;
  value: number | string;
  description: string;
  icon: LucideIcon;
}

const StatsCard = ({ title, value, description, icon: Icon }: StatsCardProps) => {
  return (
    <Card className="border-muted border shadow-md dark:border-white/20 dark:shadow-black/80">
      <CardContent className="px-4">
        <div className="flex items-center justify-between">
          <p className="text-sm font-semibold uppercase"> {title}</p>

          <Icon className="text-muted-foreground size-5" />
        </div>

        <div className="mt-3">
          <h3 className="text-2xl font-bold tracking-tight">{value}</h3>

          <p className="text-muted-foreground mt-1 text-xs">{description}</p>
        </div>
      </CardContent>
    </Card>
  );
};

export default StatsCard;
