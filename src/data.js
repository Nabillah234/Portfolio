// src/data.js

// 1. Hero Image
const HeroImage = "/assets/Hero.png";
// 2. Tools Images (Sudah Benar pakai ./)
import Tools1 from "./assets/tools/vscode.png";
import Tools2 from "./assets/tools/reactjs.png";
import Tools3 from "./assets/tools/wordpress.png";
import Tools4 from "./assets/tools/tailwind.png";
import Tools5 from "./assets/tools/bootstrap.png";
import Tools6 from "./assets/tools/js.png";
import Tools7 from "./assets/tools/nodejs.png";
import Tools8 from "./assets/tools/github.png";
import Tools9 from "./assets/tools/canva.png";
import Tools10 from "./assets/tools/figma.png";

// 3. Proyek Images (PERBAIKAN: Tambahkan titik ./)
import Proyek1 from "./assets/proyek/proyek1.webp";
import Proyek2 from "./assets/proyek/proyek2.webp";
import Proyek3 from "./assets/proyek/proyek3.webp";
import Proyek4 from "./assets/proyek/proyek4.webp";
import Proyek5 from "./assets/proyek/proyek5.webp";
import Proyek6 from "./assets/proyek/proyek6.webp";

export const listTools = [
  { id: 1, gambar: Tools1, nama: "Visual Studio Code", ket: "Code Editor" },
  { id: 2, gambar: Tools2, nama: "React JS", ket: "Framework" },
  { id: 3, gambar: Tools3, nama: "WordPress", ket: "CMS" },
  { id: 4, gambar: Tools4, nama: "Tailwind CSS", ket: "Framework" },
  { id: 5, gambar: Tools5, nama: "Bootstrap", ket: "Framework" },
  { id: 6, gambar: Tools6, nama: "Javascript", ket: "Language" },
  { id: 7, gambar: Tools7, nama: "Node JS", ket: "Javascript Runtime" },
  { id: 8, gambar: Tools8, nama: "Github", ket: "Repository" },
  { id: 9, gambar: Tools9, nama: "Canva", ket: "Design App" },
  { id: 10, gambar: Tools10, nama: "Figma", ket: "Design App" },
];

export const listProyek = [
  {
    id: 1,
    gambar: Proyek1,
    nama: "Company Profile",
    desk: "Website ini adalah profil perusahaan  PT Sagara Arsa Atmaja, distributor besar di bidang komoditas pangan.",
    tools: ["HTML", "CSS", "WordPress",],
    link: "https://sagaraarsaatmaja.co.id"
  },
  {
    id: 2,
    gambar: Proyek2,
    nama: "Company Profile",
    desk: "Website ini adalah profil perusahaan PT Respekta Media Bersama, agensi kreatif asal Bandung yang bergerak di industri hiburan dan musik.",
    tools: ["HTML", "CSS", "WordPress",],
    link: "https://respekta.id"
  },
  {
    id: 3,
    gambar: Proyek3,
    nama: "Website Organisasi Non-Profit",
    desk: "Website ini adalah platform resmi Gerakan Nusantara Hijau, sebuah organisasi non-profit yang berfokus pada restorasi hutan, konservasi mangrove, dan edukasi lingkungan di Indonesia.",
    tools: ["HTML", "CSS", "WordPress"],
    link: "https://nusantarahijau.or.id"
  },
  {
    id: 4,
    gambar: Proyek4,
    nama: "Service Company Profile",
    desk: "Website ini adalah profil perusahaan resmi Bizencio, penyedia jasa profesional yang berfokus pada perizinan usaha, legalitas, dan pendirian perusahaan di Indonesia.",
    tools: ["HTML", "CSS", "WordPress"],
    link: "https://bizencio.co.id"
  },
  {
    id: 5,
    gambar: Proyek5,
    nama: "Desain Website",
    desk: "Desain ini adalah UI/UX Landing Page untuk profil perusahaan PT Sagara Arsa Atmaja, yang dirancang dengan estetika profesional dan bersih untuk menonjolkan kredibilitas perusahaan di sektor distribusi pangan.",
    tools: ["Figma",],
    link: "https://www.figma.com/design/j4ma4AiFedbiAn5vY0ntKU/Saga?node-id=0-1&t=IbZfr7y80VORuatF-1"
  },
  {
    id: 6,
    gambar: Proyek6,
    nama: "Map Roblox",
    desk: "Sebuah map Obby kompetitif bertema Ninja Warrior yang mengutamakan desain level dinamis dan presisi kontrol karakter untuk memberikan pengalaman bermain yang menantang namun adil.",
    tools: ["Roblox Studio", "Luau", ],
    link: "https://www.roblox.com/share?code=413c6110acf8134180571d44d4cb30db&type=ExperienceDetails&stamp=1776094227732"
  },
];

// Export HeroImage agar bisa di-import di App.jsx
export { HeroImage };