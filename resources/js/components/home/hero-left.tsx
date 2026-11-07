import { ArrowRight, BadgeCheck, ScanQrCode, Sparkles } from 'lucide-react';

const HeroLeft = () => {
    return (
        <div className="space-y-6 text-center lg:col-span-7 lg:text-left">
            <div className="bg-background border-primary-soft/50 inline-flex items-center gap-2 rounded-full border px-3 py-1.5 shadow-sm">
                <BadgeCheck className="text-primary h-4 w-4" />
                <span className="text-primary text-xs font-semibold">Sistem Presensi Generasi Qur'ani 4.0</span>
                <span className="bg-secondary-soft text-secondary-soft-foreground rounded-full px-2 py-0.5 text-xs font-bold">100% Real-Time</span>
            </div>
            <h1 className="text-2xl font-bold tracking-tight sm:text-3xl lg:text-4xl">
                Sistem Absensi Digital Presisi & Real-time untuk{' '}
                <span className="text-primary decoration-secondary underline decoration-wavy decoration-2">Madrasah Ibtidaiyah</span>
            </h1>
            <p className="text-muted-foreground mx-auto max-w-2xl text-base lg:mx-0">
                Kemudahan pencatatan kehadiran siswa dengan teknologi QR Code & Notifikasi Otomatis ke Orang Tua via WhatsApp. Membangun kedisiplinan
                dan adab islami sejak dini.
            </p>
            <div className="flex flex-col items-center justify-center gap-4 pt-2 sm:flex-row lg:justify-start">
                <button className="bg-primary text-primary-foreground shadow-primary/20 hover:bg-primary/80 hover:text-primary-foreground/80 border-primary flex h-12 w-full items-center justify-center gap-2.5 rounded-xl px-6 font-semibold shadow-md transition-all active:scale-[0.98] sm:w-auto">
                    <ScanQrCode className="h-6 w-6" />
                    <span>Buka Kiosk Scan</span>
                    <ArrowRight className="h-6 w-6" />
                </button>
                <a
                    href="#"
                    className="border-secondary bg-secondary hover:bg-secondary/80 dark:text-secondary-foreground flex h-12 w-full items-center justify-center gap-2 rounded-xl border px-6 font-semibold text-white transition-all sm:w-auto"
                >
                    <Sparkles className="h-5 w-5" />
                    <span>Pelajari Fitur</span>
                </a>
            </div>
            {/* Metric Strip */}
            <div className="border-primary/50 mx-auto grid max-w-lg grid-cols-3 gap-3 border-t pt-6 lg:mx-0">
                <div className="text-center lg:text-left">
                    <p className="text-primary text-xl font-bold"> 0.8 dtk</p>
                    <p className="text-neutral text-xs">Kecepatan Scan</p>
                </div>
                <div className="text-center lg:text-left">
                    <p className="text-secondary text-xl font-bold">420+ Siswa</p>
                    <p className="text-neutral text-xs">Terdata Aktif</p>
                </div>
                <div className="text-center lg:text-left">
                    <p className="text-neutral text-xl font-bold">99.8%</p>
                    <p className="text-neutral text-xs">Notifikasi WA Terkirim</p>
                </div>
            </div>
        </div>
    );
};

export default HeroLeft;
