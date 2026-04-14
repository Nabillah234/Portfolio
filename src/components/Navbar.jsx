import { useState, useEffect } from 'react'; // Hapus 'use' yang tidak terpakai agar tidak error

const Navbar = () => {
    const [active, setActive] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            if (window.scrollY > 100) { // Angka 100 biasanya lebih responsif untuk sticky nav
                setActive(true);
            } else {
                setActive(false);
            }
        };

        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    return (
        // Tambahkan z-50 agar navbar tidak tertutup foto
        <nav className="navbar py-7 flex items-center justify-between relative z-50">
            <div className="logo">
                {/* Agar konsisten, saya buat teks tetap putih jika background gelap */}
                <h1 className="text-3xl font-bold">Portfolio</h1>
            </div>
            
            <ul 
                className={`menu flex items-center sm:gap-10 gap-4 md:static fixed left-1/2 
                -translate-x-1/2 md:-translate-x-0 md:opacity-100 
                /* PERBAIKAN DI SINI: Warna bg dipertebal dan z-index ditambah */
                bg-white-900/90 backdrop-blur-lg border border-zinc-600 p-4 
                rounded-br-2xl rounded-bl-2xl md:bg-transparent md:border-none transition-all duration-300 ${
                    active ? "top-0 opacity-100" : "-top-20 opacity-0"
                }`}>
                <li>
                    <a href="#beranda" className="sm:text-lg text-base font-medium hover:text-blue-400">Beranda</a>
                </li>
                <li>
                    <a href="#tentang" className="sm:text-lg text-base font-medium hover:text-blue-400">Tentang</a>
                </li>
                <li>
                    <a href="#proyek" className="sm:text-lg text-base font-medium hover:text-blue-400">Proyek</a>
                </li>
                <li>
                    <a href="#kontak" className="sm:text-lg text-base font-medium hover:text-blue-400">Kontak</a>
                </li>
            </ul>
        </nav>
    );
};

export default Navbar;