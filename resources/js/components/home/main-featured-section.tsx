import { House, MessageSquareDot, NotepadText, Zap } from 'lucide-react';
import FeaturedList from './featured-list';

const MainFeaturedSection = () => {
    return (
        <section className="bg-background border-primary-soft/60 border-y py-16" id="fitur">
            <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                <div className="mx-auto mb-12 max-w-3xl text-center">
                    <span className="bg-secondary-soft text-secondary-soft-foreground rounded-full px-3 py-1 text-xs font-bold tracking-wide uppercase">
                        Keunggulan Sistem
                    </span>
                    <h2 className="text-neutral mt-3 text-2xl font-bold md:text-3xl">Dirancang Khusus Menjawab Kebutuhan Madrasah Modern</h2>
                    <p className="text-neutral-variant mt-2 text-base">
                        Kombinasi ketepatan teknologi cloud dan pembentukan karakter akhlakul karimah siswa madrasah.
                    </p>
                </div>
                <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
                    <FeaturedList
                        colorCard="border-emerald-300 hover:border-emerald-500"
                        colorIcon="bg-emerald-200 text-emerald-600 group-hover:bg-emerald-300 group-hover:text-emerald-800"
                        colorBadge="bg-emerald-300 text-emerald-950"
                        textBadge="Ultra Responsif"
                        title="Fast QR Reader"
                        text="Pindai presisi kurang dari 1 detik. Mencegah antrian panjang santri saat jam kedatangan pagi."
                    >
                        <Zap className="h-7 w-7" />
                    </FeaturedList>

                    <FeaturedList
                        colorCard="border-stone-300 hover:border-stone-500"
                        colorIcon="bg-stone-200 text-stone-600 group-hover:bg-stone-300 group-hover:text-stone-800"
                        colorBadge="bg-stone-300 text-stone-950"
                        textBadge="Integrasi WA API"
                        title="WhatsApp Parent Alerts"
                        text="Notifikasi otomatis terkirim langsung ke ponsel wali santri saat kartu siswa berhasil ditempelkan di kiosk."
                    >
                        <MessageSquareDot className="h-7 w-7" />
                    </FeaturedList>

                    <FeaturedList
                        colorCard="border-cyan-300 hover:border-cyan-500"
                        colorIcon="bg-cyan-200 text-cyan-600 group-hover:bg-cyan-300 group-hover:text-cyan-800"
                        colorBadge="bg-cyan-300 text-cyan-950"
                        textBadge="Karakter & Adab"
                        title="Karakter & Disiplin Islami"
                        text="Dilengkapi pemantauan kehadiran Shalat Dhuha & Dzuhur berjama'ah serta kutipan hadits adab penuntut ilmu."
                    >
                        <House className="h-7 w-7" />
                    </FeaturedList>

                    <FeaturedList
                        colorCard="border-orange-300 hover:border-orange-500"
                        colorIcon="bg-orange-200 text-orange-600 group-hover:bg-orange-300 group-hover:text-orange-800"
                        colorBadge="bg-orange-300 text-orange-950"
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
