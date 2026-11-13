import { IdCard, MessageSquareText, ScanText, ShieldCheck } from 'lucide-react';
import { Badge } from '../ui/badge';
import UsageList from './usage-list';

const MainUsageSection = ({ id }: { id: string }) => {
    return (
        <section className="py-16" id={id}>
            <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                <div className="mx-auto mb-14 max-w-2xl text-center">
                    <Badge variant="success" className="px-3 py-1 font-semibold text-emerald-800 dark:text-emerald-300">
                        Alur Penggunaan
                    </Badge>
                    <h2 className="text-neutral mt-3 text-2xl font-bold md:text-3xl">4 Langkah Mudah Hadir di Madrasah</h2>
                    <p className="text-neutral/80 mt-2 text-base">Proses presensi sederhana, ramah untuk santri kelas 1 hingga kelas 6.</p>
                </div>
                <div className="relative grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-4">
                    <UsageList number="1" title="Siswa Tempelkan Kartu" text="Siswa mendekatkan QR Code ID Card ke arah kamera scanner kiosk.">
                        <IdCard className="h-8 w-8" />
                    </UsageList>

                    <UsageList number="2" title="Siswa Tempelkan Kartu" text="Sensor mendeteksi dan memvalidasi NISN siswa dalam hitungan milidetik.">
                        <ScanText className="h-8 w-8" />
                    </UsageList>

                    <UsageList number="3" title="Presensi Terverifikasi" text="Muncul pesan sapaan Islami di layar beserta status ketepatan waktu.">
                        <ShieldCheck className="h-8 w-8" />
                    </UsageList>

                    <UsageList
                        number="4"
                        title="Orang Tua Terima WA"
                        text="Pesan WhatsApp otomatis tiba di HP wali santri mengonfirmasi jam tiba santri."
                    >
                        <MessageSquareText className="h-8 w-8" />
                    </UsageList>
                </div>
            </div>
        </section>
    );
};

export default MainUsageSection;
