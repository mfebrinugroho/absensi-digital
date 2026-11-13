import MainFeaturedSection from '@/components/home/main-featured-section';
import MainHeroSection from '@/components/home/main-hero-section';
import MainUsageSection from '@/components/home/main-usage-section';
import HomeLayout from '@/layouts/home-layout';
import { type SharedData } from '@/types';
import { Head, usePage } from '@inertiajs/react';

const LandingPage = () => {
    const { auth } = usePage<SharedData>().props;

    return (
        <>
            <Head title="Landing Page" />
            <HomeLayout>
                <MainHeroSection id="#hero" />
                <MainFeaturedSection id="#feature" />
                <MainUsageSection id="#usage" />
            </HomeLayout>
        </>
    );
};

export default LandingPage;
