/* =========================================================
   data.js — SEMUA ISI WEBSITE ADA DI SINI
   Ganti teks di dalam tanda kutip. Gambar taruh di folder img/
   lalu tulis path-nya, contoh: "img/career-match.png"

   Teks dalam [KURUNG SIKU] = data yang belum ada.
   Ganti dengan data asli sebelum website di-publish / dikirim ke HRD.
   ========================================================= */

const PROFILE = {
  name: "Isna Inun Wulan Sari",
  fullTitle: "Isna Inun Wulan Sari",
  initials: "IW",
  photo: "",                       // foto sudah dipasang di index.html → img/isna-photo.png
  role: "Web & Mobile Developer",
  degree: "Information Technology Education, Universitas Lampung",
  tagline: "I build web and mobile applications end to end, from interface design to backend and database. My past projects include learning platforms, a career-guidance system, and information systems for institutions. Open to internships and entry-level roles.",
  university: "Universitas Lampung",
  honors: "Class of 2024",
  email: "isnainunwulansari@gmail.com",
  location: "Lampung, Indonesia",
  priority: "Available for internships and entry-level roles, on-site or remote.",
  whatsapp: "6285838492321",       // format 62..., tanpa + dan tanpa 0 di depan
  instagram: "https://instagram.com/isnainunwulansari_",
  github: "https://github.com/Isnainun21",
  linkedin: "https://linkedin.com/in/username",   // [GANTI] link LinkedIn
  cv: "CV-Isna-Inun-Wulan-Sari.pdf",              // [TAMBAHKAN] file PDF ini di folder utama
  // 3 sorotan di bawah tombol pada tampilan awal: [judul, keterangan]
  highlights: [
    ["20+ Projects", "19 repositories on GitHub"],
    ["DPM U KBM Unila", "Expert Staff"],
    ["Cavina Hijab", "Founder & Owner"],
  ],
};

const ABOUT = {
  paragraphs: [
    "I'm a web and mobile developer and an Information Technology Education student at Universitas Lampung. I work across the full process of building an application: understanding what users need, designing the interface, writing the code, and getting it live. So far my projects have covered education, counseling, and public institutions, including Career Match, a career-guidance platform, learning apps used in and outside schools, and institutional websites and information systems.",
    "Outside of coding, I run Cavina Hijab, my own hijab business. Handling products, customers, and promotion every day has taught me to think about who will actually use what I build, and to finish what I start.",
  ],
  focus: ["Web Development", "Mobile Apps", "Educational Technology", "Business & Branding"],
  stats: [["20+", "Projects Built"], ["19", "GitHub Repositories"], ["1", "Business Founded"]],
};

// [nama, singkatan ikon, warna]
// [CEK] Hapus skill yang belum dikuasai, tambahkan yang belum ada.
const SKILLS = [
  { title: "Web Development", icon: "code", items: [
    ["HTML5","5","#e34f26"],["CSS3","3","#1572b6"],["JavaScript","JS","#f7df1e"],["PHP","php","#777bb4"],
    ["MySQL","My","#4479a1"],["Python","Py","#3776ab"] ] },
  { title: "Mobile Development", icon: "cpu", items: [
    ["[Framework, e.g. Flutter]","M","#02569b"],["[Language, e.g. Dart / Kotlin]","Ln","#7f52ff"],["Firebase","F","#ffca28"] ] },   // [GANTI] sesuai tools mobile yang dipakai
  { title: "UI & Design", icon: "palette", items: [
    ["Figma","F","#f24e1e"],["Canva","C","#00c4cc"],["CapCut","▶","#e5e7eb"] ] },
  { title: "Tools", icon: "laptop", items: [
    ["Git","G","#f05032"],["GitHub","●","#e5e7eb"],["VS Code","{}","#007acc"],
    ["Microsoft Office","O","#d83b01"],["Google Workspace","G","#4285f4"],["Notion","N","#e5e7eb"] ] },
];

const EDUCATION = {
  logo: "",                        // [TAMBAHKAN] contoh: "img/logo-unila.png"
  abbr: "UNILA",
  university: "Universitas Lampung",
  degree: "Bachelor of Education in Information Technology Education · Faculty of Teacher Training and Education",
  period: "2024 – PRESENT",
  highlight: "Active student, <em>Class of 2024</em>. Current GPA: <b>[X.XX] / 4.00</b>. Relevant coursework: <em>[Web Programming, Database Systems, Mobile Programming, Instructional Media]</em>.",
  thesisLabel: "",
  thesis: "",                      // isi kalau sudah ada judul skripsi; kosong = kotaknya tidak tampil
  note: "Transcript & certificates available on request",
  docs: [ ["Academic Transcript", "#"], ["Certificates", "#"] ],   // [GANTI] "#" dengan link Google Drive
};

// icon: code | laptop | building | cpu | file | megaphone | wand | feather
const EXPERIENCE = [
  { role: "Web & Mobile Developer", org: "Freelance & Academic Projects", period: "[Year] – Present", icon: "code",
    tasks: ["Built Career Match, a career-guidance website used to support school counseling (BK)",
            "Built learning apps and websites used in schools and in non-formal education",
            "Built websites and information systems for institutions",
            "Built mobile apps, from interface design to a working build"] },
  { role: "Founder & Owner", org: "Cavina Hijab", period: "[Year] – Present", icon: "wand",
    tasks: ["Started and run a hijab business",
            "Choose products, set prices, and manage stock",
            "Handle social media promotion, orders, and customer service"] },
  { role: "Team Leader, Student Innovation Program (PKM-KC)", org: "Universitas Lampung", period: "[Year]", icon: "cpu",
    tasks: ["Led a team building ResQ-Net, an emergency communication system",
            "Split tasks, tracked progress, and wrote the proposal and documentation"] },
  { role: "[Committee Role]", org: "[Event Name] · Universitas Lampung", period: "[Year]", icon: "file",
    tasks: ["[Main responsibility 1]", "[Main responsibility 2]", "[Main responsibility 3]"] },
];

// featured: true = disorot biru (contoh: jabatan ketua)
const ORGS = [
  { abbr: "DPM", color: "#2563eb", logo: "", category: "Student Representative Council · University Level", name: "DPM U KBM Universitas Lampung", role: "Expert Staff (Staf Ahli)", year: "[Year] – Present", instagram: "#", featured: true },   // [GANTI] tahun & link IG DPM U
  { abbr: "RQN", color: "#dc2626", logo: "", category: "Student Innovation Team · Universitas Lampung", name: "ResQ-Net", role: "Team Leader", year: "[Year]", instagram: "#" },   // [GANTI] tahun & link IG ResQ-Net
  { abbr: "HMS", color: "#16a34a", logo: "", category: "Student Association · Dept. of Mathematics & Science Education, FKIP", name: "HIMASAKTA", role: "Member", year: "[Year] – Present", instagram: "#" },   // [GANTI] tahun & link IG HIMASAKTA
];

// cat: kategori untuk tab filter. image: screenshot karya. link: link demo / GitHub (opsional)
// [TAMBAHKAN] screenshot tiap proyek di img/ lalu isi image & link. Mau tambah proyek? Copy satu baris.
const WORKS = [
  { title: "Career Match: Career Guidance Website", cat: "Education", image: "", link: "" },
  { title: "[Guidance & Counseling (BK) Website]", cat: "Education", image: "", link: "" },
  { title: "[Learning App Title]", cat: "Education", image: "", link: "" },
  { title: "[Institution Website Title]", cat: "Institution", image: "", link: "" },
  { title: "[Information System Title]", cat: "Institution", image: "", link: "" },
  { title: "[Mobile App Title]", cat: "Mobile App", image: "", link: "" },
  { title: "[Mobile App Title]", cat: "Mobile App", image: "", link: "" },
  { title: "ResQ-Net: Emergency Communication System", cat: "Innovation", image: "", link: "" },
  { title: "Cavina Hijab", cat: "Business", image: "", link: "" },   // link: IG / toko online Cavina Hijab
];

// highlight: true = label biru (juara / prestasi utama)
const CREDENTIALS = [
  { tab: "Certifications", title: "Certifications", icon: "award", button: "View Certificates", link: "#", items: [
    { rank: "Certified", highlight: true, title: "[Certification Title]", issuer: "[Issuer]", year: "[Year]" },
    { rank: "Certified", title: "[Certification Title]", issuer: "[Issuer]", year: "[Year]" } ] },
  { tab: "Competitions & Programs", title: "Competitions & Programs", icon: "trophy", button: "View Certificates", link: "#", items: [
    { rank: "[Achievement]", highlight: true, title: "[Competition Name]", issuer: "[Organizer]", year: "[Year]" },
    { rank: "Team Leader", title: "Program Kreativitas Mahasiswa – Karsa Cipta (PKM-KC)", issuer: "Belmawa, Kemdiktisaintek", year: "[Year]" } ] },
  { tab: "Trainings", title: "Trainings & Workshops", icon: "mic", button: "View Certificates", link: "#", items: [
    { rank: "Participant", title: "[Training / Workshop Title]", issuer: "[Organizer]", year: "[Year]" },
    { rank: "Participant", title: "[Training / Workshop Title]", issuer: "[Organizer]", year: "[Year]" } ] },
];

/* =========================================================
   TERJEMAHAN BAHASA INDONESIA (tombol EN/ID di navbar)
   ========================================================= */
const ID = {
  tagline:"Saya membangun aplikasi web dan mobile secara menyeluruh, mulai dari desain antarmuka hingga backend dan database. Proyek saya sebelumnya meliputi platform pembelajaran, sistem bimbingan karier, dan sistem informasi untuk instansi. Terbuka untuk magang dan posisi entry-level.",
  enter:"Lihat Portfolio", n_about:"Tentang", n_edu:"Pendidikan", n_exp:"Pengalaman", n_org:"Organisasi", n_port:"Proyek", n_cred:"Sertifikat", n_contact:"Kontak",
  drag:"Tarik Badge", avail:"Terbuka untuk Magang & Posisi Entry-Level", touch:"Hubungi Saya", cv:"Unduh CV (PDF)",
  e_about:"Tentang Saya", stack:"Keahlian & Tools", e_edu:"Pendidikan", h_edu:"Latar Belakang Akademik",
  e_exp:"Pengalaman", h_exp:"Pengalaman Kerja & Usaha", e_org:"Organisasi", h_org:"Pengalaman Organisasi",
  e_port:"Proyek", h_port:"Proyek yang Pernah Saya Kerjakan", e_cred:"Kredensial", h_cred:"Sertifikat, Lomba & Pelatihan",
  e_contact:"Kontak", h_contact:"Mari Bicara", c_details:"Detail Kontak",
  c_intro:"Untuk tawaran magang, pekerjaan, atau proyek, silakan kirim email atau pesan WhatsApp.", c_email:"Email", c_loc:"Lokasi",
  c_send:"Kirim Pesan", f_name:"Nama", f_sub:"Subjek", f_msg:"Pesan", f_btn:"Kirim via WhatsApp",
};
