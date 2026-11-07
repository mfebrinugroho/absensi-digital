import HomeLayout from '@/layouts/home-layout';
import { Head } from '@inertiajs/react';

const ScanPage = () => {
    return (
        <>
            <Head title="Scan Page" />
            <HomeLayout>
                <div className="h-500">ScanPage</div>
            </HomeLayout>
        </>
    );
};

export default ScanPage;
