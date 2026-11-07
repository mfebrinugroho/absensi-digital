import BottomNav from '@/layouts/home/bottom-nav';
import Footer from '@/layouts/home/footer';
import Navbar from '@/layouts/home/navbar';

const HomeLayout = ({ children }: { children: React.ReactNode }) => {
    return (
        <div className="bg-background text-foreground flex min-h-screen flex-col font-sans">
            <Navbar />
            <main className="bg-background-secondary flex-1">{children}</main>
            <Footer />
            <BottomNav />
        </div>
    );
};

export default HomeLayout;
