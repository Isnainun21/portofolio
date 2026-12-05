/* =========================================================
   data.js — SEMUA ISI WEBSITE ADA DI SINI
   Ganti teks di dalam tanda kutip. Gambar taruh di folder img/
   lalu tulis path-nya, contoh: "img/foto.png"
   ========================================================= */

const PROFILE = {
  name: "Isna Inun Wulan Sari",
  fullTitle: "Isna Inun Wulan Sari, S.Kom.",
  initials: "IS",
  photo: "",                       // contoh: "img/foto.png" (PNG tanpa background paling bagus)
  role: "Web Developer & Front-End Engineer",
  degree: "Bachelor’s Degree in Informatics Engineering (S.Kom.)",
  tagline: "Building fast, responsive, and accessible websites — from UI implementation and front-end development to API integration and deployment.",
  university: "University Name",
  honors: "Cum Laude (3.80)",
  email: "email-kamu@gmail.com",
  location: "Your City, Indonesia",
  priority: "Open for Remote Projects & On-site Roles in Indonesia",
  whatsapp: "6281234567890",       // format 62..., tanpa + dan tanpa 0 di depan
  instagram: "https://instagram.com/username",
  linkedin: "https://linkedin.com/in/username",
  cv: "CV-Isna-Inun-Wulan-Sari.pdf",
};

const ABOUT = {
  paragraphs: [
    "Informatics Engineering graduate from University Name focused on modern web development — turning designs into fast, responsive, and maintainable websites and web applications.",
    "Experienced in building 15+ web projects for clients, organizations, and personal products, from company profiles and landing pages to dashboards and full-stack web apps.",
  ],
  focus: ["Front-End Development", "Responsive & Accessible UI", "API Integration & Deployment"],
  stats: [["15+", "Websites Built"], ["10+", "Clients Served"], ["3+", "Years Coding"]],
};

// [nama, singkatan ikon, warna]
const SKILLS = [
  { title: "Front-End Development", icon: "code", items: [
    ["HTML5","5","#e34f26"],["CSS3","3","#1572b6"],["JavaScript","JS","#f7df1e"],["TypeScript","TS","#3178c6"],
    ["React","⚛","#61dafb"],["Next.js","N","#e5e7eb"],["Tailwind CSS","~","#38bdf8"],["Bootstrap","B","#7952b3"] ] },
  { title: "Back-End & Database", icon: "cpu", items: [
    ["Node.js","N","#5fa04e"],["Express","ex","#e5e7eb"],["PHP","php","#777bb4"],["Laravel","L","#ff2d20"],
    ["MySQL","My","#4479a1"],["Firebase","F","#ffca28"] ] },
  { title: "Tools & Workflow", icon: "laptop", items: [
    ["Git","G","#f05032"],["GitHub","●","#e5e7eb"],["VS Code","{}","#007acc"],["Figma","F","#f24e1e"],
    ["Postman","P","#ff6c37"],["Vercel","▲","#e5e7eb"],["Netlify","◆","#00c7b7"] ] },
  { title: "AI & Productivity", icon: "chart", items: [
    ["ChatGPT","AI","#10a37f"],["Claude","✱","#d97757"],["GitHub Copilot","✦","#8b5cf6"],["Notion","N","#e5e7eb"],["Trello","T","#0079bf"] ] },
];

const EDUCATION = {
  logo: "",                        // contoh: "img/logo-kampus.png"
  abbr: "UN",
  university: "University Name",
  degree: "Bachelor's Degree in Informatics Engineering (S.Kom.)",
  period: "AUG 2022 – MAR 2026",
  highlight: "Completed a Bachelor’s degree in <em>3.5 years</em> with <b>Cum Laude</b> distinction and a <em>GPA of 3.80 / 4.00</em>.",
  thesis: "“Write Your Undergraduate Thesis Title Here, e.g. Development of a Web-Based Information System Using Laravel”",
  note: "Linked with Thesis, Journals, & Copyrights",
  docs: [ ["Undergraduate Thesis", "#"], ["Journal Article", "#"], ["Copyright Certificate (HKI)", "#"] ],
};

// icon: code | laptop | building | cpu | file | megaphone | wand | feather
const EXPERIENCE = [
  { role: "Front-End Developer (Internship)", org: "Tech Company Name • Software House", period: "Feb — Jun 2025", icon: "code",
    tasks: ["Built responsive pages with React and Tailwind CSS", "Integrated REST APIs into the dashboard", "Fixed UI bugs and improved page speed"] },
  { role: "Web Developer (Contract)", org: "Digital Agency Name • Creative Agency", period: "Aug — Dec 2025", icon: "laptop",
    tasks: ["Developed company profile websites for clients", "Converted Figma designs into pixel-accurate pages", "Deployed sites to hosting and handled domains"] },
  { role: "Web Developer (Internship)", org: "Government Agency Name", period: "Aug — Dec 2024", icon: "building",
    tasks: ["Built an internal data input system with Laravel & MySQL", "Created user and role management", "Wrote technical documentation"] },
  { role: "Freelance Web Developer", org: "Self-Employed", period: "2023 — Present", icon: "cpu",
    tasks: ["Built landing pages and online stores for small businesses", "Handled maintenance and updates", "Set up SEO basics and analytics"] },
  { role: "Teaching Assistant — Web Programming", org: "Informatics Department, University Name", period: "2024 — 2025", icon: "file",
    tasks: ["Guided lab sessions on HTML, CSS, JS, and PHP", "Reviewed student projects", "Prepared practicum materials"] },
];

// featured: true = disorot biru (contoh: jabatan pemimpin)
const ORGS = [
  { abbr: "DSC", color: "#2563eb", logo: "", category: "University Name", name: "Developer Student Club", role: "Web Development Member", year: "2023", instagram: "#" },
  { abbr: "HMIF", color: "#dc2626", logo: "", category: "Student Association", name: "Informatics Student Association", role: "Tech Division Staff", year: "2023 — 2024", instagram: "#" },
  { abbr: "CODE", color: "#0891b2", logo: "", category: "Tech Community", name: "Campus Coding Community", role: "Mentor", year: "2024", instagram: "#" },
  { abbr: "LEAD", color: "#c026d3", logo: "", category: "Leadership Role • Student Club", name: "Web & IT Division", role: "Head of Division", year: "2024 — 2025", instagram: "#", featured: true },
  { abbr: "KKN", color: "#16a34a", logo: "", category: "Community Service", name: "Community Service Program", role: "Village Website Developer", year: "2025", instagram: "#" },
];

// cat: kategori untuk tab filter. image: screenshot karya. link: link demo / GitHub (opsional)
const WORKS = [
  { title: "Company Profile Website", cat: "Landing Page", image: "", link: "" },
  { title: "Admin Dashboard — Sales Report", cat: "Web App", image: "", link: "" },
  { title: "Online Booking System", cat: "Web App", image: "", link: "" },
  { title: "Product Launch Landing Page", cat: "Landing Page", image: "", link: "" },
  { title: "Mobile Banking App UI", cat: "UI Design", image: "", link: "" },
  { title: "School Information System", cat: "Web App", image: "", link: "" },
];

// highlight: true = label biru (juara / prestasi utama)
const CREDENTIALS = [
  { tab: "Competitions", title: "National Competitions", icon: "trophy", button: "View Competition Certificates", link: "#", items: [
    { rank: "1st Winner", highlight: true, title: "National Web Design Competition", issuer: "Organizer Name", year: "2024" },
    { rank: "Best UI/UX", highlight: true, title: "National Hackathon", issuer: "Organizer Name", year: "2025" },
    { rank: "Top 10 Finalist", title: "Web Development Competition", issuer: "University Name", year: "2024" },
    { rank: "Finalist", title: "Student Innovation Challenge", issuer: "Organizer Name", year: "2023" } ] },
  { tab: "Certifications", title: "Professional Certifications", icon: "award", button: "View Certificates", link: "#", items: [
    { rank: "Certified", highlight: true, title: "Front-End Web Developer", issuer: "Certification Provider", year: "2024" },
    { rank: "Certified", title: "Responsive Web Design", issuer: "Certification Provider", year: "2023" },
    { rank: "Certified", title: "JavaScript Algorithms & Data Structures", issuer: "Certification Provider", year: "2023" } ] },
  { tab: "Jury & Speaker", title: "Jury & Speaker Roles", icon: "mic", button: "View Official Decree", link: "#", items: [
    { rank: "Speaker", highlight: true, title: "Intro to Web Development Workshop", issuer: "Organizer Name", year: "2025" },
    { rank: "Jury", title: "High School Website Competition", issuer: "School Name", year: "2024" } ] },
  { tab: "Scholarships & Programs", title: "Scholarships & Programs", icon: "cap", button: "View Documents", link: "#", items: [
    { rank: "Awardee", highlight: true, title: "Certified Internship & Study Program", issuer: "Program Organizer", year: "2024" } ] },
];

/* =========================================================
   TERJEMAHAN BAHASA INDONESIA (tombol EN/ID di navbar)
   ========================================================= */
const ID = {
  enter:"Masuk Portfolio", n_about:"Tentang", n_edu:"Pendidikan", n_exp:"Pengalaman", n_org:"Organisasi", n_port:"Proyek", n_cred:"Prestasi", n_contact:"Kontak",
  drag:"Tarik Tali & Badge", avail:"Terbuka untuk Freelance & Kerja Penuh Waktu", touch:"Hubungi Saya", cv:"Unduh CV (PDF)",
  e_about:"Profil Profesional", stack:"Tech Stack & Tools", e_edu:"Rekam Akademik", h_edu:"Pendidikan & Latar Belakang Akademik",
  e_exp:"Pengalaman Kerja", h_exp:"Pengalaman Profesional", e_org:"Pengalaman Organisasi", h_org:"Kepemimpinan & Pengalaman Organisasi",
  e_port:"Proyek Pilihan", h_port:"Proyek Web Development & UI", e_cred:"Penghargaan & Kredensial", h_cred:"Penghargaan, Sertifikasi & Pengakuan Profesional",
  e_contact:"Hubungi Saya", h_contact:"Mari Terhubung & Berkolaborasi", c_details:"Detail Kontak",
  c_intro:"Punya proyek website, aplikasi web, atau peluang kerja sama? Silakan hubungi saya.", c_email:"Alamat Email", c_loc:"Lokasi",
  c_send:"Kirim Pesan Langsung", f_name:"Nama Kamu", f_sub:"Subjek", f_msg:"Pesan", f_btn:"Kirim via WhatsApp",
};
