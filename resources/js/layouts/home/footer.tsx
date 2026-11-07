import { Component } from 'lucide-react';

const Footer = () => {
    return (
        <footer className="bg-background border-primary-soft/60 border-t pt-12 pb-8">
            <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                <div className="mb-8 grid grid-cols-1 gap-8 md:grid-cols-4">
                    <div className="space-y-3">
                        <div className="flex items-center gap-2">
                            <div className="bg-primary text-primary-foreground flex h-7 w-7 items-center justify-center rounded-lg">
                                <Component className="text-primary-foreground h-4 w-4" />
                            </div>
                            <span className="text-primary text-lg font-bold">MI Smart Absensi</span>
                        </div>
                        <p className="text-neutral text-xs">
                            Sistem tata kelola kehadiran pintar terpadu untuk madrasah ibtidaiyah unggul dan berakhlak mulia.
                        </p>
                    </div>
                    <div>
                        <h5 className="text-neutral mb-3 text-sm font-semibold">Kontak Madrasah</h5>
                        <p className="text-neutral text-xs">Jl. Pesantren No. 12, Jagakarsa, Jakarta Selatan</p>
                        <p className="text-neutral mt-1 text-xs">Telp: (021) 781-9920</p>
                        <p className="text-neutral text-xs">Email: info@minurulhikmah.sch.id</p>
                    </div>
                    <div>
                        <h5 className="text-neutral mb-3 text-sm font-semibold">Tautan Cepat</h5>
                        <ul className="text-neutral space-y-2 text-xs">
                            <li>
                                <button className="hover:text-primary">Terminal Scan QR</button>
                            </li>
                            <li>
                                <a className="hover:text-primary" href="#fitur">
                                    Fitur Unggulan
                                </a>
                            </li>
                            <li>
                                <a className="hover:text-primary" href="#">
                                    Portal Wali Santri
                                </a>
                            </li>
                            <li>
                                <a className="hover:text-primary" href="#">
                                    Panduan Guru Piket
                                </a>
                            </li>
                        </ul>
                    </div>
                    <div>
                        <h5 className="text-neutral mb-3 text-sm font-semibold">Jam Layanan Sekolah</h5>
                        <p className="text-neutral text-xs">Senin - Jum'at: 06.30 - 15.00 WIB</p>
                        <p className="text-neutral mt-1 text-xs">Sabtu (Ekstrakulikuler): 07.30 - 11.30 WIB</p>
                        <div className="mt-3 flex items-center gap-2">
                            <span className="h-2.5 w-2.5 animate-ping rounded-full bg-emerald-500"></span>
                            <span className="text-primary text-xs font-bold">Server Presensi Online</span>
                        </div>
                    </div>
                </div>
                <div className="border-primary/40 text-neutral mb-16 flex flex-row items-center justify-between border-t pt-6 text-xs md:mb-0">
                    <p>© MFN</p>
                    <p className="mt-2 inline sm:mt-0">Sistem Presensi EMIS Berkelanjutan</p>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
