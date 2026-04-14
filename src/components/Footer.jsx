import React from 'react';

const Footer = () => {
    return (
        <footer className="flex flex-col md:flex-row items-center justify-between border-t border-gray-200 pt-10 pb-10 mt-20">
            <h1 className="text-2xl font-bold italic">Portfolio</h1>
            
            <div className="flex gap-6 my-4 md:my-0">
                <a href="#beranda" className="hover:text-blue-500 transition-all">Beranda</a>
                <a href="#proyek" className="hover:text-blue-500 transition-all">Tentang</a>
                <a href="#tentang" className="hover:text-blue-500 transition-all">Proyek</a>
            </div>

            <div className="flex gap-4">
                <a href="https://github.com/Nabillah234" className="hover:scale-110 transition-transform">
                    <i className="ri-github-fill text-2xl"></i>
                </a>
                <a href="https://www.instagram.com/nabillah__n?igsh=MTBhcmo2Mmljdnp3MA==" className="hover:scale-110 transition-transform">
                    <i className="ri-instagram-fill text-2xl text-pink-600"></i>
                </a>
                <a href="https://www.linkedin.com/in/nabillah-novitania-9747ab3b3?utm_source=share_via&utm_content=profile&utm_medium=member_android" className="hover:scale-110 transition-transform">
                    <i className="ri-linkedin-box-fill text-2xl text-blue-700"></i>
                </a>
            </div>   
        </footer>
    );
};

export default Footer;