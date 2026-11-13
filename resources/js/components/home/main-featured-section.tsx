import { House, MessageSquareDot, NotepadText, Zap } from 'lucide-react';
import { Badge } from '../ui/badge';
import FeaturedList from './featured-list';

const MainFeaturedSection = ({ id }: { id: string }) => {
    return (
        <section className="bg-card border-primary/60 border-y py-16" id={id}>
            <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                <div className="mx-auto mb-12 max-w-3xl text-center">
                    <Badge variant="success" className="px-3 py-1 font-semibold text-emerald-800 dark:text-emerald-300">
                        Keunggulan Sistem
                    </Badge>
                    <h2 className="text-neutral mt-3 text-2xl font-bold md:text-3xl">Dirancang Khusus Menjawab Kebutuhan Madrasah Modern</h2>
                    <p className="text-neutral/80 mt-2 text-base">
                        Kombinasi ketepatan teknologi cloud dan pembentukan karakter akhlakul karimah siswa madrasah.
                    </p>
                </div>
                <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
                    <FeaturedList
                        textBadge="Ultra Responsif"
                        title="Fast QR Reader"
                        text="Pindai presisi kurang dari 1 detik. Mencegah antrian panjang santri saat jam kedatangan pagi."
                    >
                        <Zap className="h-7 w-7" />
                    </FeaturedList>

                    <FeaturedList
                        textBadge="Integrasi WA API"
                        title="WhatsApp Parent Alerts"
                        text="Notifikasi otomatis terkirim langsung ke ponsel wali santri saat kartu siswa berhasil ditempelkan di kiosk."
                    >
                        <MessageSquareDot className="h-7 w-7" />
                    </FeaturedList>

                    <FeaturedList
                        textBadge="Karakter & Adab"
                        title="Karakter & Disiplin Islami"
                        text="Dilengkapi pemantauan kehadiran Shalat Dhuha & Dzuhur berjama'ah serta kutipan hadits adab penuntut ilmu."
                    >
                        <House className="h-7 w-7" />
                    </FeaturedList>

                    <FeaturedList
                        textBadge="Format EMIS Ready"
                        title="Rekap Otomatis Guru"
                        text="Satu klik export rekap kehadiran kelas bulanan ke Excel dan kompatibel standar pelaporan Kementerian Agama."
                    >
                        <NotepadText className="h-7 w-7" />
                    </FeaturedList>
                </div>
            </div>
        </section>
    );
};

export default MainFeaturedSection;
