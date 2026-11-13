import { Link } from '@inertiajs/react';
import { ArrowRight, ScanQrCode, Sparkles } from 'lucide-react';
import { Button } from '../ui/button';

const HeroLeft = () => {
    return (
        <div className="space-y-6 px-2 lg:col-span-7">
            <h1 className="text-3xl font-bold tracking-tight sm:text-3xl lg:text-4xl">
                Sistem Absensi Digital Presisi & Real-time untuk{' '}
                <span className="underline decoration-amber-500 decoration-wavy decoration-2">Madrasah Ibtidaiyah</span>
            </h1>
            <p className="mx-auto max-w-2xl text-base text-emerald-50/90 lg:mx-0">
                Kemudahan pencatatan kehadiran siswa dengan teknologi QR Code & Notifikasi Otomatis ke Orang Tua via WhatsApp. Membangun kedisiplinan
                dan adab islami sejak dini.
            </p>
            <div className="flex flex-col items-center justify-center gap-4 pt-2 sm:flex-row lg:justify-start">
                <Button className="flex h-12 w-full cursor-pointer items-center justify-center gap-2.5 rounded-xl bg-white px-6 font-semibold text-emerald-900 shadow-md transition-all hover:scale-105 hover:bg-emerald-50 active:scale-95 sm:w-auto">
                    <ScanQrCode className="h-6 w-6 text-emerald-600" />
                    <span>Buka Kiosk Scan</span>
                    <ArrowRight className="h-6 w-6" />
                </Button>
                <Button
                    asChild
                    className="flex h-12 w-full cursor-pointer items-center justify-center gap-2.5 rounded-xl border border-white/40 bg-white/10 px-6 font-semibold text-white shadow-md transition-all hover:scale-105 hover:bg-white/20 sm:w-auto"
                >
                    <Link href="#">
                        <Sparkles className="h-5 w-5" />
                        <span>Pelajari Fitur</span>
                    </Link>
                </Button>
            </div>
            {/* Metric Strip */}
            <div className="mx-auto grid max-w-lg grid-cols-3 gap-3 border-t pt-6 lg:mx-0">
                <div className="text-center lg:text-left">
                    <p className="text-xl font-bold"> 0.8 dtk</p>
                    <p className="text-xs">Kecepatan Scan</p>
                </div>
                <div className="text-center lg:text-left">
                    <p className="text-xl font-bold">420+ </p>
                    <p className="text-xs">Siswa Terdata Aktif</p>
                </div>
                <div className="text-center lg:text-left">
                    <p className="text-xl font-bold">99.8%</p>
                    <p className="text-xs">Notifikasi WA Terkirim</p>
                </div>
            </div>
        </div>
    );
};

export default HeroLeft;
