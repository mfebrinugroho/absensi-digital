import { Component } from 'lucide-react';

const NavBrand = () => {
    return (
        <div className="flex items-center gap-2">
            <div className="bg-primary text-primary-foreground ring-primary/20 flex h-9 w-9 items-center justify-center rounded-xl shadow-sm ring-2">
                <Component className="text-primary-foreground h-4 w-4" />
            </div>
            <div>
                <div className="flex items-center gap-2">
                    <span className="text-primary text-lg font-bold tracking-tight">MI Smart Absensi</span>
                    <span className="bg-primary-soft/30 text-primary-soft-foreground border-primary/20 hidden items-center rounded-full border px-2 py-0.5 text-xs font-semibold sm:inline-flex">
                        MI Nurul Hikmah
                    </span>
                </div>
            </div>
        </div>
    );
};

export default NavBrand;
