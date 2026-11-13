import { Component } from 'lucide-react';

const Footer = () => {
    return (
        <footer className="border-primary-soft/60 border-t bg-emerald-700 pt-12 pb-8 text-white">
            <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                <div className="mb-8 grid grid-cols-1 gap-8 md:grid-cols-4">
                    <div className="space-y-3">
                        <div className="flex items-center gap-2">
                            <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-white">
                                <Component className="h-4 w-4 text-emerald-700" />
                            </div>
                            <span className="text-lg font-bold">MI Smart Absensi</span>
                        </div>
                        <p className="text-xs text-white/80">
                            Sistem tata kelola kehadiran pintar terpadu untuk madrasah ibtidaiyah unggul dan berakhlak mulia.
                        </p>
                    </div>
                    <div>
                        <h5 className="mb-3 text-sm font-semibold">Kontak Madrasah</h5>
                        <p className="text-xs text-white/80">Jl. Pesantren No. 12, Jagakarsa, Jakarta Selatan</p>
                        <p className="mt-1 text-xs text-white/80">Telp: (021) 781-9920</p>
                        <p className="text-xs text-white/80">Email: info@minurulhikmah.sch.id</p>
                    </div>
                    <div>
                        <h5 className="mb-3 text-sm font-semibold">Tautan Cepat</h5>
                        <ul className="space-y-2 text-xs text-white/80">
                            <li>
                                <button className="hover:text-emerald-500">Terminal Scan QR</button>
                            </li>
                            <li>
                                <a className="hover:text-emerald-500" href="#fitur">
                                    Fitur Unggulan
                                </a>
                            </li>
                            <li>
                                <a className="hover:text-emerald-500" href="#">
                                    Portal Wali Santri
                                </a>
                            </li>
                            <li>
                                <a className="hover:text-emerald-500" href="#">
                                    Panduan Guru Piket
                                </a>
                            </li>
                        </ul>
                    </div>
                    <div>
                        <h5 className="mb-3 text-sm font-semibold">Jam Layanan Sekolah</h5>
                        <p className="text-xs text-white/80">Senin - Jum'at: 06.30 - 15.00 WIB</p>
                        <p className="mt-1 text-xs text-white/80">Sabtu (Ekstrakulikuler): 07.30 - 11.30 WIB</p>
                        <div className="mt-3 flex items-center gap-2">
                            <span className="h-2.5 w-2.5 animate-ping rounded-full bg-amber-500"></span>
                            <span className="text-xs font-bold">Server Presensi Online</span>
                        </div>
                    </div>
                </div>
                <div className="mb-16 flex flex-row items-center justify-between border-t border-white pt-6 text-xs md:mb-0">
                    <p>© MFN</p>
                    <p className="mt-2 inline sm:mt-0">Made For Absence</p>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
