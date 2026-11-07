import { useEffect, useState } from 'react';

export default function KioskView({ onBackToLanding, isAudioEnabled, playBeepSound }) {
    const [clock, setClock] = useState('');
    const [manualNis, setManualNis] = useState('');
    const [activeState, setActiveState] = useState('tepat_waktu'); // 'tepat_waktu', 'terlambat', 'gagal'

    useEffect(() => {
        const updateClock = () => {
            const now = new Date();
            const hours = String(now.getHours()).padStart(2, '0');
            const minutes = String(now.getMinutes()).padStart(2, '0');
            const seconds = String(now.getSeconds()).padStart(2, '0');
            setClock(`${hours}:${minutes}:${seconds} WIB`);
        };

        updateClock();
        const interval = setInterval(updateClock, 1000);
        return () => clearInterval(interval);
    }, []);

    const triggerSimulation = (type) => {
        if (isAudioEnabled) {
            playBeepSound(type);
        }
        setActiveState(type);
    };

    const handleManualCheck = () => {
        const val = manualNis.trim();
        if (!val) {
            alert('Mohon masukkan Nomor Induk Siswa (NIS) terlebih dahulu.');
            return;
        }
        if (val === '2024091' || val.toLowerCase().includes('rayhan')) {
            triggerSimulation('tepat_waktu');
        } else if (val === '2023044' || val.toLowerCase().includes('fatimah')) {
            triggerSimulation('terlambat');
        } else {
            triggerSimulation('gagal');
        }
    };

    return (
        <div className="flex min-h-[calc(100vh-3.5rem)] flex-col bg-slate-950 text-slate-100">
            {/* Kiosk Status Bar */}
            <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-800 bg-slate-900/90 px-4 py-2.5 md:px-8">
                <div className="flex items-center gap-3">
                    <div className="h-3 w-3 animate-ping rounded-full bg-emerald-500"></div>
                    <div>
                        <div className="font-mono text-lg font-bold tracking-wider text-emerald-400">{clock}</div>
                        <p className="font-mono text-[11px] text-slate-400">Kamis, 15 Rajab 1446 H</p>
                    </div>
                </div>

                <div className="flex items-center gap-3">
                    <div className="flex items-center gap-1.5 rounded-full border border-emerald-500/40 bg-emerald-950/80 px-3 py-1 text-xs font-semibold text-emerald-300">
                        <span className="material-symbols-outlined text-[16px]">videocam</span>
                        <span>Kamera Aktif & Siap</span>
                    </div>
                    <div className="flex items-center gap-1.5 rounded-full border border-amber-500/40 bg-amber-950/70 px-3 py-1 text-xs font-semibold text-amber-300">
                        <span className="material-symbols-outlined text-[16px]">schedule</span>
                        <span>Jam Masuk: 06:30 - 07:00 WIB</span>
                    </div>
                </div>

                <button className="flex items-center gap-1 text-xs font-semibold text-slate-400 hover:text-white" onClick={onBackToLanding}>
                    <span className="material-symbols-outlined text-[16px]">arrow_back</span>
                    <span>Kembali ke Web</span>
                </button>
            </div>

            {/* KIOSK WORKSPACE */}
            <div className="mx-auto grid w-full max-w-7xl flex-grow grid-cols-1 items-start gap-6 p-4 md:p-8 lg:grid-cols-12">
                {/* Left Pane */}
                <div className="flex flex-col space-y-4 lg:col-span-7">
                    <div className="relative flex aspect-[4/3] items-center justify-center overflow-hidden rounded-3xl border-2 border-slate-800 bg-slate-900 shadow-2xl">
                        <div className="absolute inset-0 bg-gradient-to-b from-slate-950 via-slate-900 to-slate-950 opacity-90"></div>
                        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-emerald-950/20 via-transparent to-black/80"></div>

                        <div className="relative flex h-64 w-64 items-center justify-center rounded-2xl border border-slate-700/60 backdrop-blur-[1px] sm:h-80 sm:w-80">
                            <div className="absolute -top-1 -left-1 h-8 w-8 rounded-tl-lg border-t-4 border-l-4 border-emerald-500 shadow-[0_0_12px_#10b981]"></div>
                            <div className="absolute -top-1 -right-1 h-8 w-8 rounded-tr-lg border-t-4 border-r-4 border-emerald-500 shadow-[0_0_12px_#10b981]"></div>
                            <div className="absolute -bottom-1 -left-1 h-8 w-8 rounded-bl-lg border-b-4 border-l-4 border-emerald-500 shadow-[0_0_12px_#10b981]"></div>
                            <div className="absolute -right-1 -bottom-1 h-8 w-8 rounded-br-lg border-r-4 border-b-4 border-emerald-500 shadow-[0_0_12px_#10b981]"></div>

                            <div className="animate-scanline absolute right-2 left-2 h-0.5 bg-gradient-to-r from-transparent via-emerald-400 to-transparent shadow-[0_0_15px_#34d399]"></div>

                            <div className="pointer-events-none space-y-2 p-4 text-center">
                                <span className="material-symbols-outlined animate-pulse text-[48px] text-emerald-400/60">qr_code_scanner</span>
                                <p className="text-xs font-semibold text-emerald-300/80">Posisikan Barcode di Tengah Kotak</p>
                                <p className="text-[11px] text-slate-400">Jarak ideal: 10 - 20 cm dari kamera</p>
                            </div>
                        </div>

                        <div className="absolute inset-x-6 bottom-4 flex items-center justify-between rounded-xl border border-slate-700/80 bg-slate-900/90 px-4 py-2.5 text-sm backdrop-blur-md">
                            <div className="flex items-center gap-2 text-slate-300">
                                <span className="material-symbols-outlined text-[18px] text-emerald-400">help_outline</span>
                                <span>Kendala scan? Gunakan input manual NIS dibawah.</span>
                            </div>
                            <span className="font-mono text-xs text-slate-400">CAM-01 [HD]</span>
                        </div>
                    </div>

                    {/* Manual Input */}
                    <div className="flex flex-col items-center gap-3 rounded-2xl border border-slate-800 bg-slate-900 p-4 sm:flex-row">
                        <div className="relative w-full flex-grow">
                            <span className="material-symbols-outlined absolute top-2.5 left-3 text-[20px] text-slate-400">search</span>
                            <input
                                type="text"
                                value={manualNis}
                                onChange={(e) => setManualNis(e.target.value)}
                                placeholder="Masukkan Nomor Induk Siswa (NIS)... Contoh: 2024091"
                                className="w-full rounded-xl border border-slate-700 bg-slate-950 py-2 pr-4 pl-10 text-sm text-slate-100 placeholder-slate-500 outline-none focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500"
                            />
                        </div>
                        <button
                            onClick={handleManualCheck}
                            className="flex w-full items-center justify-center gap-1.5 rounded-xl border border-slate-700 bg-slate-800 px-5 py-2 font-semibold whitespace-nowrap text-emerald-400 transition-colors hover:bg-slate-700 sm:w-auto"
                        >
                            <span className="material-symbols-outlined text-[18px]">fingerprint</span>
                            <span>Cek Manual</span>
                        </button>
                    </div>

                    {/* Tester Panel */}
                    <div className="space-y-2 rounded-2xl border border-dashed border-slate-700 bg-slate-900/60 p-4">
                        <div className="flex items-center justify-between">
                            <span className="flex items-center gap-1 font-mono text-xs tracking-wider text-slate-400 uppercase">
                                <span className="material-symbols-outlined text-[14px] text-amber-400">science</span>
                                Panel Simulasi Uji Coba Kiosk (Tester Interactive)
                            </span>
                            <span className="font-mono text-[11px] text-emerald-400">Mode Interaktif</span>
                        </div>
                        <div className="grid grid-cols-1 gap-2.5 pt-1 sm:grid-cols-3">
                            <button
                                onClick={() => triggerSimulation('tepat_waktu')}
                                className="flex items-center justify-center gap-1.5 rounded-xl border border-emerald-600/50 bg-emerald-950 px-3 py-2.5 text-xs font-semibold text-emerald-300 transition-all hover:bg-emerald-900 active:scale-95"
                            >
                                <span className="material-symbols-outlined text-[18px] text-emerald-400">check_circle</span>
                                <span>Hadir Tepat Waktu</span>
                            </button>
                            <button
                                onClick={() => triggerSimulation('terlambat')}
                                className="flex items-center justify-center gap-1.5 rounded-xl border border-amber-600/50 bg-amber-950 px-3 py-2.5 text-xs font-semibold text-amber-300 transition-all hover:bg-amber-900 active:scale-95"
                            >
                                <span className="material-symbols-outlined text-[18px] text-amber-400">alarm</span>
                                <span>Simulasi Terlambat</span>
                            </button>
                            <button
                                onClick={() => triggerSimulation('gagal')}
                                className="flex items-center justify-center gap-1.5 rounded-xl border border-rose-600/50 bg-rose-950 px-3 py-2.5 text-xs font-semibold text-rose-300 transition-all hover:bg-rose-900 active:scale-95"
                            >
                                <span className="material-symbols-outlined text-[18px] text-rose-400">error</span>
                                <span>Kartu Tidak Valid</span>
                            </button>
                        </div>
                    </div>
                </div>

                {/* Right Pane */}
                <div className="flex flex-col space-y-4 lg:col-span-5">
                    <div className="flex items-center justify-between px-1">
                        <h3 className="flex items-center gap-2 text-lg font-semibold text-slate-200">
                            <span className="material-symbols-outlined text-emerald-400">id_card</span>
                            <span>Hasil Verifikasi Kartu</span>
                        </h3>
                        <span className="flex items-center gap-1 rounded border border-emerald-800 bg-emerald-950/80 px-2 py-0.5 text-[11px] text-emerald-400">
                            <span className="material-symbols-outlined text-[14px]">{isAudioEnabled ? 'volume_up' : 'volume_off'}</span>
                            <span>{isAudioEnabled ? 'Audio Aktif' : 'Mute'}</span>
                        </span>
                    </div>

                    <div className="transition-all duration-300">
                        {activeState === 'tepat_waktu' && (
                            <div className="space-y-5 rounded-3xl border-2 border-emerald-500/70 bg-slate-900 p-6 shadow-2xl">
                                <div className="flex items-center justify-between border-b border-slate-800 pb-4">
                                    <div className="flex items-center gap-2">
                                        <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-emerald-500/20 text-emerald-400">
                                            <span className="material-symbols-outlined text-[24px]">task_alt</span>
                                        </div>
                                        <div>
                                            <span className="rounded-full border border-emerald-500 bg-emerald-900 px-2.5 py-0.5 text-xs font-bold tracking-wider text-emerald-200 uppercase">
                                                Hadir Tepat Waktu
                                            </span>
                                            <p className="mt-0.5 text-xs text-slate-400">Tercatat: 06:45:10 WIB</p>
                                        </div>
                                    </div>
                                    <div className="text-right">
                                        <span className="font-mono text-xs text-emerald-400">+10 Poin Adab</span>
                                    </div>
                                </div>

                                <div className="flex items-start gap-4">
                                    <div className="h-24 w-20 flex-shrink-0 overflow-hidden rounded-2xl border-2 border-emerald-500 shadow-lg">
                                        <img
                                            className="h-full w-full object-cover"
                                            alt="Student"
                                            src="https://lh3.googleusercontent.com/aida-public/AB6AXuBbmZGx8LkJNGETP4eqASCGou6_dSC5wSdu_Wia_2EPUn8D0izAH3h7KsilKgDA42H9_b_8OPw-oejvV3FtG_78zX63npUXQM3rasRxbl3xc_xxrMW0Jg1rVs8Vsm9k8XvfOC920u7ZNZKeG2kGTOZjyr6Wy0WG1Ap8Q_1fkNW85KtWcpRNiXNoU_MOMWrCL0eRJmEj_qQjN_eNotNcuogA0WHDKyixR9qkMdUj2tE"
                                        />
                                    </div>
                                    <div className="space-y-1">
                                        <span className="rounded-md border border-slate-700 bg-slate-800 px-2 py-0.5 text-[11px] font-semibold text-emerald-400">
                                            Kelas 4-B (Ibnu Sina)
                                        </span>
                                        <h4 className="text-lg font-semibold text-slate-100">Ahmad Rayhan Al-Fatih</h4>
                                        <p className="font-mono text-xs text-slate-400">NIS: 2024091 / NISN: 0081294821</p>
                                        <p className="text-xs text-slate-300">Wali: H. Muhammad Ridwan</p>
                                    </div>
                                </div>

                                <div className="flex items-center gap-3 rounded-2xl border border-emerald-700/60 bg-emerald-950/60 p-3.5">
                                    <div className="flex h-9 w-9 flex-shrink-0 items-center justify-center rounded-xl bg-emerald-500 text-slate-950">
                                        <span className="material-symbols-outlined text-[20px]">send</span>
                                    </div>
                                    <div className="text-xs">
                                        <p className="font-bold text-emerald-300">WhatsApp Otomatis Terkirim</p>
                                        <p className="text-slate-400">Notifikasi kedatangan santri berhasil dikirim ke nomor 0812-****-4491.</p>
                                    </div>
                                </div>

                                <div className="space-y-2 rounded-2xl border border-slate-800 bg-slate-950 p-4">
                                    <div className="flex items-center gap-1.5 text-xs font-bold text-amber-400 uppercase">
                                        <span className="material-symbols-outlined text-[16px]">star</span>
                                        <span>Doa Masuk Kelas & Motivasi Pagi</span>
                                    </div>
                                    <p className="text-xs text-slate-300 italic">
                                        "رَبِّ زِدْنِي عِلْمًا وَارْزُقْنِي فَهْمًا" — Ya Tuhanku, tambahkanlah kepadaku ilmu pengetahuan dan
                                        berikanlah aku pemahaman yang baik.
                                    </p>
                                    <div className="flex items-center justify-between border-t border-slate-900 pt-2 text-[11px] text-slate-400">
                                        <span>Jadwal Shalat Dhuha: 08:30 WIB</span>
                                        <span className="font-semibold text-emerald-400">Semangat Belajar, Rayhan!</span>
                                    </div>
                                </div>
                            </div>
                        )}

                        {activeState === 'terlambat' && (
                            <div className="space-y-5 rounded-3xl border-2 border-amber-500/70 bg-slate-900 p-6 shadow-2xl">
                                <div className="flex items-center justify-between border-b border-slate-800 pb-4">
                                    <div className="flex items-center gap-2">
                                        <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-amber-500/20 text-amber-400">
                                            <span className="material-symbols-outlined text-[24px]">alarm</span>
                                        </div>
                                        <div>
                                            <span className="rounded-full border border-amber-500 bg-amber-950 px-2.5 py-0.5 text-xs font-bold tracking-wider text-amber-200 uppercase">
                                                Terlambat - 18 Menit
                                            </span>
                                            <p className="mt-0.5 text-xs text-slate-400">Tercatat: 07:18:22 WIB (Batas: 07:00 WIB)</p>
                                        </div>
                                    </div>
                                    <div className="text-right">
                                        <span className="font-mono text-xs text-amber-400">Pencatatan Piket</span>
                                    </div>
                                </div>

                                <div className="flex items-start gap-4">
                                    <div className="h-24 w-20 flex-shrink-0 overflow-hidden rounded-2xl border-2 border-amber-500 shadow-lg">
                                        <img
                                            className="h-full w-full object-cover"
                                            alt="Student Girl"
                                            src="https://lh3.googleusercontent.com/aida-public/AB6AXuBklWdnmiOZVyCwlaLfiTRgVmhQM91rY57dUnFhkPBTit4K70SLAOBygT05Rs36IXPGZwCfzZ_Z2UfWw4UbbGfXHVFp-lZoRX4hZAOeSpwHFgNirlptfKA1tl1beSdGN2ocvX6whS9MEoop2xmaNw-RUedRkWxs9WTGLILdSXSdHZTMGlUIfSsQPr0e7ejsdmb6wYVPrfjYkYMu15W7Q5HfQ2l8aZSG3jPU3L-LsVQ"
                                        />
                                    </div>
                                    <div className="space-y-1">
                                        <span className="rounded-md border border-slate-700 bg-slate-800 px-2 py-0.5 text-[11px] font-semibold text-amber-400">
                                            Kelas 5-A (Al-Farabi)
                                        </span>
                                        <h4 className="text-lg font-semibold text-slate-100">Fatimah Az-Zahra</h4>
                                        <p className="font-mono text-xs text-slate-400">NIS: 2023044 / NISN: 0079321840</p>
                                        <p className="text-xs text-slate-300">Wali: Dra. Siti Maryam</p>
                                    </div>
                                </div>

                                <div className="flex items-center gap-3 rounded-2xl border border-amber-700/60 bg-amber-950/60 p-3.5">
                                    <div className="flex h-9 w-9 flex-shrink-0 items-center justify-center rounded-xl bg-amber-500 text-slate-950">
                                        <span className="material-symbols-outlined text-[20px]">chat</span>
                                    </div>
                                    <div className="text-xs">
                                        <p className="font-bold text-amber-300">WhatsApp Terlambat Terkirim</p>
                                        <p className="text-slate-400">Pemberitahuan santri terlambat telah diteruskan ke nomor Ibu Siti Maryam.</p>
                                    </div>
                                </div>

                                <div className="space-y-2 rounded-2xl border border-slate-800 bg-slate-950 p-4">
                                    <div className="flex items-center gap-1.5 text-xs font-bold text-amber-400 uppercase">
                                        <span className="material-symbols-outlined text-[16px]">lightbulb</span>
                                        <span>Pengingat Disiplin & Nasihat Guru</span>
                                    </div>
                                    <p className="text-xs text-slate-300">
                                        "Ketepatan waktu adalah cermin adab seorang penuntut ilmu. Segera menuju guru piket untuk konfirmasi kartu
                                        izin masuk kelas."
                                    </p>
                                </div>
                            </div>
                        )}

                        {activeState === 'gagal' && (
                            <div className="space-y-5 rounded-3xl border-2 border-rose-500/70 bg-slate-900 p-6 shadow-2xl">
                                <div className="flex items-center gap-3 border-b border-slate-800 pb-4">
                                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-rose-500/20 text-rose-400">
                                        <span className="material-symbols-outlined text-[28px]">error_outline</span>
                                    </div>
                                    <div>
                                        <span className="rounded-full border border-rose-500 bg-rose-950 px-2.5 py-0.5 text-xs font-bold text-rose-200 uppercase">
                                            Kartu Tidak Terdaftar
                                        </span>
                                        <p className="mt-0.5 text-xs text-slate-400">Kode Barcode tidak teridentifikasi di basis data madrasah.</p>
                                    </div>
                                </div>
                                <div className="space-y-2 rounded-2xl border border-slate-800 bg-slate-950 p-4 text-xs text-slate-300">
                                    <p className="font-bold text-rose-400">Petunjuk Tindakan:</p>
                                    <ul className="list-inside list-disc space-y-1 text-slate-400">
                                        <li>Pastikan kartu santri bersih dari noda atau lipatan.</li>
                                        <li>Coba gunakan input manual NIS di kolom sebelah kiri.</li>
                                        <li>Hubungi Tata Usaha (TU) untuk aktivasi ulang kartu RFID/QR.</li>
                                    </ul>
                                </div>
                            </div>
                        )}
                    </div>

                    <div className="flex items-center justify-between rounded-2xl border border-slate-800 bg-slate-900/60 p-4 text-xs">
                        <div className="flex items-center gap-2 text-slate-400">
                            <span className="material-symbols-outlined text-[18px] text-emerald-400">sync</span>
                            <span>Sinkronisasi EMIS: Setiap 5 menit</span>
                        </div>
                        <span className="font-mono text-[11px] text-slate-400">Database v2.4.9</span>
                    </div>
                </div>
            </div>
        </div>
    );
}
