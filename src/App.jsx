import DataImage from "./assets/tools/Hero.png";
import { listTools, listProyek } from "./data";

function App() {
  return (
  <>
    {/* Hero Section */}
<div className="hero grid md:grid-cols-2 items-center pt-10 md:pt-16 lg:pt-20 xl:gap-20 gap-10 grid-cols-1 min-h-[80vh]">
  
  {/* Bagian Teks: Ubah order-2 menjadi order-1 (Muncul duluan di HP) */}
  <div className="order-1 md:order-1">
    <div className="flex items-center gap-3 mb-6 bg-zinc-900/50 border border-zinc-800 w-fit p-3 pr-6 rounded-2xl backdrop-blur-sm">
      <img src={DataImage} alt="Avatar" className="w-10 h-10 rounded-full object-cover border-2 border-blue-500" loading="lazy"/>
      <q className="text-sm italic opacity-80 font-medium">
        Setiap detik adalah tiket sekali jalan... 🌝
      </q>
    </div>

    <h1 className="text-5xl md:text-6xl font-bold mb-6 leading-[1.1]">
      Hi, Saya <span className="bg-gradient-to-r from-blue-500 to-cyan-400 bg-clip-text text-transparent">Nabillah Novitania</span>
    </h1>

    <p className="text-lg/loose mb-8 opacity-60 max-w-lg text-pretty">
      Saya memiliki ketertarikan besar di bidang desain dan senang mengembangkan kreativitas melalui Figma, 
      menciptakan tampilan aplikasi yang menarik serta mudah digunakan.
    </p>

    <div className="flex flex-wrap items-center sm:gap-4 gap-3">
  {/* Tambahkan atribut download di sini */}
  <a 
    href="/cv.pdf" 
    download="CV_Nabillah_Novitania.pdf" 
    className="bg-blue-600 px-6 py-4 rounded-2xl hover:bg-blue-700 transition-all font-bold flex items-center gap-2 shadow-lg shadow-blue-600/20"
  >
    Download CV <i className="ri-download-line text-xl"></i>
  </a>

  <a href="#proyek" className="bg-zinc-800 px-6 py-4 rounded-2xl hover:bg-zinc-700 transition-all font-bold flex items-center gap-2 border border-zinc-700">
    Lihat Proyek <i className="ri-arrow-down-line text-xl"></i>
  </a>
</div>
  </div>

  {/* Bagian Foto: Ubah order-1 menjadi order-2 (Muncul setelah teks di HP) */}
  <div className="order-2 md:order-2 flex justify-center md:justify-end">
    <div className="relative group">
      {/* Glow Effect */}
      <div className="absolute -inset-1 bg-gradient-to-r from-blue-600 to-cyan-500 rounded-[2rem] blur opacity-20 group-hover:opacity-40 transition duration-1000"></div>
      
      {/* Frame Foto */}
      <div className="relative bg-zinc-900 rounded-[2rem] overflow-hidden border-2 border-zinc-800 shadow-2xl">
        <img 
          src={DataImage} 
          alt="Hero Image" 
          className="w-full max-w-[280px] sm:max-w-[320px] md:max-w-[380px] lg:max-w-[420px] aspect-[4/5] object-cover hover:scale-105 transition-transform duration-700" 
          loading="lazy"
        />
      </div>
    </div>
  </div>
</div>
      {/* tentang */}
      <div className="about mt-32 py-10 " id="tentang">
        <div className="xl:w-2/3 lg:w-3/4 w-full mx-auto p-7 bg-zinc-800 rounded-lg">
        <img src={DataImage} alt=" Image" className="w-12 rounded-md mb-10 sm:hidden" loading="lazy"/>
        <p className="text-base/loose mb-10">
          Perkenalkan, nama saya Nabillah Novitania, lulusan SMK Prakarya Internasional 
          jurusan Pengembangan Perangkat Lunak dan Gim. Saya memiliki ketertarikan yang 
          besar pada bidang desain, khususnya UI (User Interface), serta senang menciptakan 
          tampilan yang menarik dan mudah digunakan.
        </p>

        <div className="flex items-center justify-between ">
  <img src={DataImage} alt="image" className="w-12 rounded-md sm:block hidden" loading="lazy"/>
  <div className="flex gap-10">
    <div className="flex flex-col"> 
      <h1 className="text-4xl mb-1">
           45<span className="text-blue-800">+</span>
      </h1>
      <a href="#proyek" className="text-sm opacity-70">Proyek Selesai</a>
    </div>

    {/* Statistik 2: Pengalaman */}
    <div className="flex flex-col">
      <h1 className="text-4xl  mb-1">
         3<span className="text-blue-800">+</span>
      </h1>
      <p className="text-sm opacity-70">Tahun Pengalaman</p>
    </div>
  </div>
</div>
</div>
<div className="tools mt-32 px-4 ">
  <h1 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-blue-500 to-cyan-400 bg-clip-text text-transparent">Tools yang dipakai</h1>
  <p className="xl:w-2/5 lg:w-2/4 md:w-2/3 sm:w-3/4 w-full text-base/loose opacity-50">Berikut ini beberapa tools yang saya pakai untuk pembuatan desain.</p>
  <div className="tools-box mt-14 grid lg:grid-cols-4 md:grid-cols-3 sm:grid-cols-2 grid-cols-1 gap-4"> 
  {listTools.map((tool) => (
    <div className=" flex items-center gap-2 p-3 border border-zinc-600 rounded-md
     hover:bg-zinc-800 group" key={tool.id}>
      <img src={tool.gambar} alt="tools Image" className="w-14 bg-zinc-800 p-1 group-hover:bg-zinc-900" />
      <div>
         <h4 className="font-bold">{tool.nama}</h4>
         <p className="opacity-50">{tool.ket}</p>
      </div>
    </div>
  ))}
    
  </div>
</div>
</div>
       {/* tentang */}

     {/* Proyek Section */}
<div className="proyek mt-32 py-10 px-4" id="proyek">
  <div className="text-center mb-16">
    <h1 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-blue-500 to-cyan-400 bg-clip-text text-transparent">
      Portofolio Proyek
    </h1>
    <div className="w-20 h-1 bg-blue-500 mx-auto mb-4 rounded-full"></div>
    <p className="text-base/loose max-w-xl mx-auto opacity-60">
      Koleksi karya terbaik yang menggabungkan estetika desain dan fungsionalitas teknologi.
    </p>
  </div>

  <div className="proyek-box grid lg:grid-cols-3 sm:grid-cols-2 grid-cols-1 gap-8">
    {listProyek.map((proyek) => (
      <div 
        key={proyek.id} 
        className="group bg-zinc-900 border border-zinc-800 rounded-2xl overflow-hidden flex flex-col h-full hover:border-blue-500/50 transition-all duration-500 hover:shadow-[0_0_30px_-10px_rgba(37,99,235,0.3)]"
      >
        
        {/* Gambar dengan Efek Zoom */}
        <div className="w-full aspect-video overflow-hidden relative">
          <div className="absolute inset-0 bg-gradient-to-t from-zinc-900 via-transparent to-transparent opacity-0 group-hover:opacity-60 transition-opacity duration-500 z-10"></div>
          <img 
            src={proyek.gambar} 
            alt={proyek.nama} 
            loading="lazy" 
            className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-700 ease-in-out"
          />
        </div>

        {/* Konten Proyek */}
        <div className="p-6 flex flex-col flex-grow relative z-20">
          <div className="flex-grow">
            <h3 className="text-2xl font-bold mb-3 group-hover:text-blue-400 transition-colors duration-300">
              {proyek.nama}
            </h3>
            <p className="text-sm/relaxed mb-6 opacity-60 line-clamp-3">
              {proyek.desk}
            </p>
          </div>

          <div>
            {/* Tag Tools dengan gaya Glassmorphism */}
            <div className="flex flex-wrap gap-2 mb-8">
              {proyek.tools.map((tool, index) => (
                <span 
                  key={index}
                  className="py-1 px-3 bg-zinc-800/50 border border-zinc-700 text-zinc-300 rounded-full text-[10px] uppercase tracking-wider font-bold"
                >
                  {tool}
                </span>
              ))}
            </div>

            {/* Tombol Modern */}
            <div className="text-center">
              <a 
                href={proyek.link} 
                target="_blank" 
                rel="noopener noreferrer" 
                className="group/btn relative inline-flex items-center justify-center w-full overflow-hidden p-3 font-medium text-white transition duration-300 ease-out border-2 border-blue-500 rounded-xl shadow-md group"
              >
                <span className="absolute inset-0 flex items-center justify-center w-full h-full text-white duration-300 -translate-x-full bg-blue-500 group-hover/btn:translate-x-0 ease">
                  <i className="ri-external-link-line text-xl"></i>
                </span>
                <span className="absolute flex items-center justify-center w-full h-full text-blue-500 transition-all duration-300 transform group-hover/btn:translate-x-full ease font-bold uppercase tracking-widest text-xs">
                  Detail Proyek
                </span>
                <span className="relative invisible">Detail Proyek</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    ))}
  </div>
</div>

{/* Kontak Section */}
<div className="kontak mt-32 py-10 px-4" id="kontak">
  <div className="text-center mb-12">
    {/* Judul dengan Gradasi seperti Proyek */}
    <h1 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-blue-500 to-cyan-400 bg-clip-text text-transparent inline-block">
      Kontak
    </h1>
    <div className="w-16 h-1 bg-blue-600 mx-auto mb-4 rounded-full"></div>
    <p className="text-base/loose opacity-50 max-w-md mx-auto">
      Punya pertanyaan atau ingin bekerja sama? Silakan kirim pesan di bawah ini.
    </p>
  </div>

  {/* Form Kontak - Diperbaiki dari 'from' ke 'form' */}
  <form 
    action="https://formsubmit.co/nabillahnovitania@gmail.com" method="POST"
    className="bg-zinc-900 border border-zinc-800 p-8 md:p-10 w-full max-w-2xl mx-auto rounded-2xl shadow-xl"
    autoComplete="off"
  >
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
      {/* Input Nama */}
      <div className="flex flex-col gap-2">
        <label className="text-sm font-semibold ml-1">Nama Lengkap</label>
        <input 
          type="text" 
          name="nama" 
          placeholder="Nama Anda..." 
          className="bg-zinc-800 border border-zinc-700 p-3 rounded-xl focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-all"
          required
        />
      </div>

      {/* Input Email */}
      <div className="flex flex-col gap-2">
        <label className="text-sm font-semibold ml-1">Email</label>
        <input 
          type="email" 
          name="email" 
          placeholder="Email@anda.com" 
          className="bg-zinc-800 border border-zinc-700 p-3 rounded-xl focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-all"
          required
        />
      </div>
    </div>

    {/* Textarea Pesan */}
    <div className="flex flex-col gap-2 mb-8">
      <label className="text-sm font-semibold ml-1">Pesan</label>
      <textarea 
        name="pesan" 
        rows="5" 
        placeholder="Tuliskan pesan Anda di sini..." 
        className="bg-zinc-800 border border-zinc-700 p-4 rounded-xl focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-all resize-none"
        required
      ></textarea>
    </div>

    {/* Tombol Kirim */}
    <button 
      type="submit" 
      className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-4 rounded-xl transition-all transform hover:scale-[1.02] active:scale-[0.98] shadow-lg shadow-blue-600/20 flex items-center justify-center gap-2"
    >
      Kirim Pesan
      <i className="ri-send-plane-fill"></i>
    </button>
  </form>
</div>

  </>
  
  );

}
export default App
