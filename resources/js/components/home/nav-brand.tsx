import UseScrolled from '@/hooks/use-scrolled';
import { Component } from 'lucide-react';

const NavBrand = () => {
    const isScrolled = UseScrolled();

    if (isScrolled) {
        return (
            <div className="flex items-center gap-2">
                <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-emerald-700 shadow-sm">
                    <Component className="h-4 w-4 text-white" />
                </div>

                <div>
                    <div className="flex items-center gap-2">
                        <span className={`text-lg font-bold tracking-tight text-emerald-700`}>Made For Absence</span>
                    </div>
                </div>
            </div>
        );
    } else {
        return (
            <div className="flex items-center gap-2">
                <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-white shadow-sm">
                    <Component className="h-4 w-4 text-emerald-700" />
                </div>

                <div>
                    <div className="flex items-center gap-2">
                        <span className="text-lg font-bold tracking-tight text-white">Made For Absence</span>
                    </div>
                </div>
            </div>
        );
    }
};

export default NavBrand;
