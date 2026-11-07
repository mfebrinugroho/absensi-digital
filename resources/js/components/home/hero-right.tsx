import { CircleCheck, GraduationCap, QrCode, SendHorizontal, ShieldCheck } from 'lucide-react';

const HeroRight = () => {
    return (
        <div className="relative flex justify-center lg:col-span-5">
            <div className="bg-background border-border relative w-full max-w-sm space-y-4 rounded-2xl border p-5 shadow-xl">
                <div className="border-primary/60 flex items-center justify-between border-b pb-3">
                    <div className="flex items-center gap-2">
                        <GraduationCap className="text-primary h-6 w-6" />
                        <div>
                            <p className="text-primary text-xs font-semibold tracking-wider uppercase">KARTU SANTRI DIGITAL</p>
                            <p className="text-neutral text-xs font-semibold">MI Nurul Hikmah Jakarta</p>
                        </div>
                    </div>
                    <ShieldCheck className="h-5 w-5 text-amber-500" />
                </div>
                <div className="flex items-center gap-4">
                    <div className="border-primary-soft relative h-20 w-20 overflow-hidden rounded-xl border-2 shadow-sm">
                        <img
                            className="h-full w-full object-cover"
                            alt="Student Portrait"
                            src="https://lh3.googleusercontent.com/aida-public/AB6AXuCP12764-aJbLj64lT_lUHtr2WUWEDYXWftzmV3sqthl_4WkW1jxCAQpDGkwdrcYjzm761d-6Fm23dAPYByFx_BR4BdK87-mEChbtz6mlWXCx1s-urZE0O5RhzPaego4aYbq8-5CrIlfezQ-Sjv3nzbrF5cWxVyOj9maz8_WNpnZIK5QDq9fDmckJHGLsyAT6DV_iCNpnUzVspoiYjogV1H9AVHCzowy8vjqQhzA4Q"
                        />
                        <div className="bg-primary/80 absolute inset-x-0 bottom-0 py-0.5 text-center">
                            <span className="text-[9px] font-bold text-white">TERVERIFIKASI</span>
                        </div>
                    </div>
                    <div className="space-y-1">
                        <span className="bg-primary text-primary-foreground inline-block rounded-full px-2 py-0.5 text-xs font-semibold">
                            Kelas 4-B (Ibnu Sina)
                        </span>
                        <h3 className="text-neutral text-base font-semibold">Ahmad Rayhan Al-Fatih</h3>
                        <p className="text-neutral font-mono text-xs">NISN: 0081294821</p>
                    </div>
                </div>
                <div className="bg-card border-border flex items-center justify-between rounded-xl border p-3">
                    <div className="space-y-1">
                        <p className="text-neutral text-xs font-semibold">KODE VERIFIKASI QR</p>
                        <p className="text-primary font-mono text-xs font-bold">NH-4B-0428-RAYHAN</p>
                        <div className="text-primary flex items-center gap-1 text-[11px]">
                            <CircleCheck className="h-4 w-4" />
                            <span>Siap Discan Kiosk</span>
                        </div>
                    </div>
                    <div className="border-border flex h-16 w-16 items-center justify-center rounded-lg border bg-white p-1.5 shadow-sm">
                        <QrCode className="h-12 w-12 text-slate-950" />
                    </div>
                </div>
                <div className="bg-primary-soft/30 border-primary-soft flex items-center justify-between rounded-xl border p-3">
                    <div className="flex items-center gap-2">
                        <div className="bg-primary text-primary-foreground flex h-7 w-7 items-center justify-center rounded-full text-xs">
                            <SendHorizontal className="h-4 w-4" />
                        </div>
                        <div>
                            <p className="text-primary text-xs font-bold">Auto WhatsApp Sent</p>
                            <p className="text-neutral text-[11px]">Wali santri telah dinotifikasi 06:45 WIB</p>
                        </div>
                    </div>
                    <span className="rounded-full bg-emerald-300/80 px-2 py-0.5 text-xs font-bold text-emerald-900">Hadir</span>
                </div>
            </div>
        </div>
    );
};

export default HeroRight;
