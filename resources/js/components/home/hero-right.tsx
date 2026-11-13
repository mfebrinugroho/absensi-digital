import { CircleCheck, GraduationCap, QrCode, SendHorizontal, ShieldCheck } from 'lucide-react';

const HeroRight = () => {
    return (
        <div className="relative flex justify-center lg:col-span-5">
            <div className="text-primary-700 relative w-full max-w-sm space-y-4 rounded-2xl border border-slate-100 bg-slate-50 p-5 shadow-xl">
                <div className="flex items-center justify-between border-b border-emerald-700 pb-3">
                    <div className="flex items-center gap-2">
                        <GraduationCap className="h-6 w-6" />
                        <div>
                            <p className="text-xs font-semibold tracking-wider uppercase">KARTU SANTRI DIGITAL</p>
                            <p className="text-xs font-semibold">MI Nurul Hikmah Jakarta</p>
                        </div>
                    </div>
                    <ShieldCheck className="h-5 w-5 text-amber-500" />
                </div>
                <div className="flex items-center gap-4">
                    <div className="border-primary relative h-20 w-20 overflow-hidden rounded-xl border-2 shadow-sm">
                        <img
                            className="h-full w-full object-cover"
                            alt="Student Portrait"
                            src="https://lh3.googleusercontent.com/aida-public/AB6AXuCP12764-aJbLj64lT_lUHtr2WUWEDYXWftzmV3sqthl_4WkW1jxCAQpDGkwdrcYjzm761d-6Fm23dAPYByFx_BR4BdK87-mEChbtz6mlWXCx1s-urZE0O5RhzPaego4aYbq8-5CrIlfezQ-Sjv3nzbrF5cWxVyOj9maz8_WNpnZIK5QDq9fDmckJHGLsyAT6DV_iCNpnUzVspoiYjogV1H9AVHCzowy8vjqQhzA4Q"
                        />
                        <div className="absolute inset-x-0 bottom-0 bg-emerald-500/80 py-0.5 text-center">
                            <span className="text-[9px] font-bold text-white">TERVERIFIKASI</span>
                        </div>
                    </div>
                    <div className="space-y-1 text-emerald-700">
                        <span className="inline-block rounded-full bg-emerald-100/80 px-2 py-0.5 text-xs font-semibold">Kelas 4-B (Ibnu Sina)</span>
                        <h3 className="text-base font-semibold">Ahmad Rayhan Al-Fatih</h3>
                        <p className="font-mono text-xs">NISN: 0081294821</p>
                    </div>
                </div>
                <div className="border-primary flex items-center justify-between rounded-xl border p-3 text-emerald-700">
                    <div className="space-y-1">
                        <p className="text-xs font-semibold">KODE VERIFIKASI QR</p>
                        <p className="font-mono text-xs font-bold">NH-4B-0428-RAYHAN</p>
                        <div className="flex items-center gap-1 text-[11px]">
                            <CircleCheck className="h-4 w-4" />
                            <span>Siap Discan Kiosk</span>
                        </div>
                    </div>
                    <div className="flex h-16 w-16 items-center justify-center rounded-lg border bg-white p-1.5 shadow-sm">
                        <QrCode className="h-12 w-12 text-slate-950" />
                    </div>
                </div>
                <div className="border-primary flex items-center justify-between rounded-xl border p-3 text-emerald-700">
                    <div className="flex items-center gap-2">
                        <div className="b flex h-7 w-7 items-center justify-center rounded-full text-xs">
                            <SendHorizontal className="h-4 w-4" />
                        </div>
                        <div>
                            <p className="text-xs font-bold">Auto WhatsApp Sent</p>
                            <p className="text-[11px]">Wali santri telah dinotifikasi 06:45 WIB</p>
                        </div>
                    </div>
                    <span className="rounded-full px-2 py-0.5 text-xs font-bold">Hadir</span>
                </div>
            </div>
        </div>
    );
};

export default HeroRight;
