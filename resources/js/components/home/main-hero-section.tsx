import HeroLeft from './hero-left';
import HeroRight from './hero-right';

const MainHeroSection = ({ id }: { id: string }) => {
    return (
        <section className="relative overflow-hidden bg-emerald-700 pt-20 pb-16 text-white md:pt-12" id={id}>
            {/* <div className="khatim-pattern pointer-events-none absolute inset-0"></div> */}
            <div className="relative mx-auto max-w-7xl px-4 pt-2 pb-12 sm:px-6 sm:pt-16 sm:pb-20 lg:px-8">
                <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
                    <HeroLeft />

                    <HeroRight />
                </div>
            </div>
        </section>
    );
};

export default MainHeroSection;
