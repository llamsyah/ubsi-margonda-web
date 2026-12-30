import type { Program } from './programs';

interface ProfileEntry {
  readonly name: string;
  readonly description: string;
}

interface ProfileSource {
  readonly label: string;
  readonly url: string;
}

interface ProgramProfile {
  readonly id: string;
  readonly facultyId?: Program['facultyId'];
  readonly academicFacts: {
    readonly code?: string;
    readonly credits?: number;
    readonly semesters: number;
    readonly award: string;
  };
  readonly creditNote?: string;
  readonly summary: string;
  readonly overviewTitle?: string;
  readonly vision: string;
  readonly graduateProfile: string;
  readonly learningFocus: readonly ProfileEntry[];
  readonly topics: readonly ProfileEntry[];
  readonly careers: readonly ProfileEntry[];
  readonly questions: readonly { readonly question: string; readonly answer: string }[];
  readonly sources: readonly ProfileSource[];
  readonly campusNote?: string;
  readonly campusScheduleSource?: ProfileSource;
  readonly campusEvidence: ProfileSource;
  readonly alumniSource?: ProfileSource & { readonly description?: string };
}

const facultySource = { label: 'Profil Fakultas Teknik & Informatika', url: 'https://www.bsi.ac.id/Fakultas-Teknik-dan-Informatika' };
const academicGuide = 'https://bsi.ac.id/storage/Pedoman%20Akademik%202026%20revisi.pdf';
const informaticsSource = { label: 'Profil Informatika · UBSI', url: 'https://bsi.ac.id/Program-Studi-Informatika-S1-55200-Jakarta' };
const economicsFacultySource = { label: 'Profil Fakultas Ekonomi & Bisnis', url: 'https://www.bsi.ac.id/Fakultas-Ekonomi-dan-Bisnis' };
const accountingSource = { label: 'Profil Akuntansi S1 · UBSI', url: 'https://www.bsi.ac.id/Program-Studi-Akuntansi-S1-62201-Jakarta' };
const communicationFacultySource = { label: 'Profil Fakultas Komunikasi & Bahasa', url: 'https://www.bsi.ac.id/Fakultas-Komunikasi-dan-Bahasa' };
const englishLiteratureSource = { label: 'Profil Sastra Inggris S1 · UBSI', url: 'https://www.bsi.ac.id/Program-Studi-Sastra-Inggris-S1-79213-Jakarta' };

export const margondaUndergraduateScheduleSource = {
  label: 'Pilihan kelas Margonda · PMB September 2027',
  url: 'https://pmbubsi.id/kampus/depok',
} as const;

export const programProfiles: readonly ProgramProfile[] = [
  {
    id: 'informatika',
    academicFacts: { code: '55200', credits: 144, semesters: 8, award: 'S.Kom' },
    summary: 'Informatika mempelajari cara memecahkan masalah dengan komputasi. Mahasiswa menghubungkan pemrograman dan algoritma dengan pengembangan aplikasi, pengolahan data, serta kecerdasan buatan.',
    vision: 'Visi keilmuan Informatika UBSI menekankan kemampuan menganalisis masalah, merancang solusi komputasi, dan menerapkannya sesuai kebutuhan masyarakat dan ekonomi kreatif.',
    graduateProfile: 'Profil lulusan UBSI mencakup kemampuan merancang dan menguji aplikasi, mengolah serta memvisualisasikan data, dan mengembangkan sistem yang menggunakan model kecerdasan buatan.',
    learningFocus: [
      { name: 'Pengembangan perangkat lunak', description: 'Menerjemahkan kebutuhan pengguna menjadi aplikasi, kemudian menguji dan memperbaikinya.' },
      { name: 'Sains data', description: 'Menyiapkan data, mencari pola dengan statistik, dan menyajikan temuan dalam bentuk yang mudah dipahami.' },
      { name: 'Kecerdasan buatan', description: 'Melatih dan mengevaluasi model agar dapat membantu tugas seperti pengenalan objek.' },
    ],
    topics: [
      { name: 'Data Mining dan Big Data Analytics', description: 'Membersihkan data dan menggunakan metode seperti pengelompokan untuk menemukan pola. Contohnya, mengelompokkan produk dengan pola penjualan yang serupa.' },
      { name: 'Rekayasa Perangkat Lunak', description: 'Mengikuti siklus pengembangan aplikasi, mulai dari memahami kebutuhan pengguna hingga merancang, menguji, dan memeliharanya.' },
      { name: 'Pemrograman Berorientasi Objek', description: 'Mengorganisasi kode dengan kelas dan objek agar bagian aplikasi dapat digunakan dan diuji secara terpisah.' },
      { name: 'Pemrosesan Citra Digital', description: 'Memperbaiki kualitas gambar, memisahkan bagian penting, dan mengambil ciri yang dapat dipakai untuk mengenali objek.' },
    ],
    questions: [
      { question: 'Perlu bisa coding sebelum kuliah?', answer: 'Materi pemrograman dimulai dari konsep dasar dan berkembang bertahap. Latihan logika dan pemrograman sederhana bisa membantu persiapan.' },
      { question: 'Apa bedanya Informatika dan Sistem Informasi?', answer: 'Informatika lebih menekankan komputasi dan cara membangun perangkat lunak. Sistem Informasi menekankan penerapan teknologi untuk proses bisnis dan kebutuhan organisasi.' },
      { question: 'Bagaimana melihat estimasi biaya Informatika Margonda?', answer: 'Buka Lihat Estimasi Biaya. Simulator akan memilih Informatika S1, lalu kamu dapat memilih gelombang untuk melihat rincian estimasinya.' },
    ],
    careers: [
      { name: 'Software Developer', description: 'Membangun dan memelihara aplikasi.' },
      { name: 'Data Scientist', description: 'Menganalisis data dan membangun model untuk menjawab pertanyaan.' },
      { name: 'AI Engineer', description: 'Mengembangkan dan mengintegrasikan model AI ke dalam aplikasi.' },
    ],
    sources: [
      informaticsSource,
      facultySource,
      { label: 'Mata kuliah Informatika · BSINews', url: 'https://news.bsi.ac.id/prodi/s1-informatika/' },
    ],
    campusEvidence: { label: 'Profil Informatika Margonda di BSINews', url: 'https://news.bsi.ac.id/pendidikan/prospek-kerja-lulusan-prodi-informatika-ubsi-di-era-transformasi-digital/' },
    alumniSource: { label: 'Baca Testimoni di Situs UBSI', url: informaticsSource.url },
  },
  {
    id: 'rekayasa-perangkat-lunak',
    academicFacts: { code: '58201', credits: 145, semesters: 8, award: 'S.Kom' },
    summary: 'Pelajari cara menerjemahkan kebutuhan pengguna menjadi perangkat lunak yang dapat diuji, dipelihara, dan dikembangkan kembali.',
    vision: 'Visi keilmuan RPL UBSI menempatkan analisis kebutuhan, perancangan, dan implementasi perangkat lunak sebagai inti studi, termasuk aplikasi bergerak dan layanan berbasis komputasi awan.',
    graduateProfile: 'Profil lulusan mencakup pengembangan perangkat lunak, pembuatan aplikasi mobile, serta penerapan teknologi komputasi awan.',
    learningFocus: [
      { name: 'Perancangan sistem', description: 'Mengubah kebutuhan pengguna menjadi spesifikasi dan rancangan komponen aplikasi.' },
      { name: 'Pengembangan aplikasi', description: 'Membuat aplikasi web atau mobile dan memahami layanan awan yang mendukungnya.' },
      { name: 'Kualitas perangkat lunak', description: 'Merencanakan pengujian dan menjaga kualitas selama aplikasi dikembangkan.' },
    ],
    topics: [
      { name: 'Arsitektur dan Desain Perangkat Lunak', description: 'Menata komponen aplikasi dan hubungan antarkomponen agar lebih mudah dikembangkan.' },
      { name: 'Pengujian Perangkat Lunak', description: 'Menyusun skenario uji, memeriksa perilaku aplikasi, dan mencatat temuan untuk perbaikan.' },
      { name: 'Proyek Perangkat Lunak', description: 'Menggabungkan analisis kebutuhan, pengembangan, dan pengujian dalam satu pekerjaan terstruktur.' },
    ],
    careers: [
      { name: 'Software Developer', description: 'Membangun, menguji, dan memelihara aplikasi sesuai spesifikasi.' },
      { name: 'QA Engineer', description: 'Menyiapkan skenario pengujian dan membantu tim menemukan masalah kualitas.' },
      { name: 'System Analyst', description: 'Menerjemahkan kebutuhan organisasi menjadi rancangan teknis yang dapat dikerjakan tim.' },
    ],
    questions: [
      { question: 'Apakah RPL hanya belajar pemrograman?', answer: 'Pemrograman menjadi bagian dari proses yang lebih luas, bersama analisis kebutuhan, perancangan, pengujian, dan pemeliharaan aplikasi.' },
      { question: 'Apa perbedaan fokus RPL dan Informatika?', answer: 'RPL mengulas siklus pengembangan perangkat lunak secara mendalam. Informatika juga mencakup komputasi, pengolahan data, dan kecerdasan buatan.' },
    ],
    sources: [
      { label: 'Profil RPL · UBSI', url: 'https://bsi.ac.id/Program-Studi-Rekayasa-Perangkat-Lunak-S1-58201-Jakarta' },
      { label: 'Tebaran mata kuliah RPL · Pedoman Akademik', url: `${academicGuide}#page=33` },
      facultySource,
    ],
    campusEvidence: { label: 'Arsip kegiatan mahasiswa RPL di Margonda (2022)', url: 'https://news.bsi.ac.id/berita/bsi-sertifikasi-analis-program/' },
  },
  {
    id: 'teknologi-informasi',
    academicFacts: { code: '55202', credits: 145, semesters: 8, award: 'S.Kom' },
    summary: 'Pelajari infrastruktur di balik layanan digital, dari sistem komputer dan jaringan hingga pengelolaan layanan serta keamanan informasi.',
    vision: 'Teknologi Informasi UBSI berfokus pada pengembangan infrastruktur TI dan solusi komputasi yang mendukung kebutuhan organisasi serta ekonomi kreatif.',
    graduateProfile: 'Profil lulusannya mencakup pengelolaan infrastruktur, perlindungan sistem dan data, serta pemrograman berorientasi objek.',
    learningFocus: [
      { name: 'Operasional sistem', description: 'Memahami bagaimana server, jaringan, dan layanan pendukung bekerja bersama.' },
      { name: 'Keamanan informasi', description: 'Mengenali risiko serta memahami perlindungan sistem, jaringan, dan data dari sudut pandang defensif.' },
      { name: 'Pengembangan aplikasi', description: 'Menyusun kode yang modular dan memahami integrasinya dengan lingkungan teknologi organisasi.' },
    ],
    topics: [
      { name: 'Arsitektur Enterprise', description: 'Mempelajari cara menyelaraskan kebutuhan organisasi dengan aplikasi, data, dan infrastruktur.' },
      { name: 'Kriptografi', description: 'Mengenal prinsip perlindungan kerahasiaan, integritas, dan keaslian informasi digital.' },
      { name: 'Virtual Augmented Reality', description: 'Mengenal aplikasi interaktif yang menggabungkan lingkungan fisik dengan elemen digital.' },
    ],
    careers: [
      { name: 'System Administrator', description: 'Mengelola konfigurasi, pemeliharaan, dan keandalan sistem serta layanan TI.' },
      { name: 'Cyber Security Analyst', description: 'Memantau keamanan, menilai risiko, dan membantu melindungi sistem organisasi.' },
      { name: 'Object-Oriented Programmer', description: 'Mengembangkan aplikasi yang komponennya dapat dipelihara dan digunakan kembali.' },
    ],
    questions: [
      { question: 'Apa perbedaan Teknologi Informasi dan Informatika?', answer: 'Teknologi Informasi menonjolkan infrastruktur dan operasional TI. Informatika menekankan komputasi, termasuk pengembangan perangkat lunak, sains data, dan AI.' },
      { question: 'Apakah Teknologi Informasi juga belajar membuat aplikasi?', answer: 'Ya. Profil prodi mencakup pemrograman berorientasi objek selain pengelolaan sistem dan keamanan informasi.' },
    ],
    sources: [
      { label: 'Profil Teknologi Informasi · UBSI', url: 'https://bsi.ac.id/Program-Studi-Teknologi-Informasi-S1-55202-Jakarta' },
      { label: 'Tebaran mata kuliah TI · Pedoman Akademik', url: `${academicGuide}#page=25` },
      facultySource,
    ],
    campusEvidence: { label: 'Teknologi Informasi Margonda di BSINews', url: 'https://news.bsi.ac.id/pendidikan/prospek-kerja-lulusan-teknologi-informasi-ubsi-semakin-terbuka/' },
  },
  {
    id: 'sistem-informasi',
    academicFacts: { code: '57201', semesters: 8, award: 'S.Kom' },
    creditNote: 'Daftar fakultas mencantumkan 144 SKS, sementara tabel Sistem Informasi S1 dalam Pedoman Akademik 2026 mencantumkan 145 SKS. Total yang berlaku untuk angkatan Margonda perlu konfirmasi.',
    summary: 'Pelajari bagaimana aplikasi dan data bisa membantu organisasi memperbaiki proses kerja dan mengambil keputusan.',
    vision: 'Visi keilmuan Sistem Informasi UBSI menekankan analisis data dan transformasi digital untuk kebutuhan organisasi, bisnis, dan ekonomi kreatif.',
    graduateProfile: 'Lulusan diarahkan untuk mengembangkan produk digital, menganalisis kebutuhan sistem dan bisnis, serta memanfaatkan data untuk mendukung keputusan.',
    learningFocus: [
      { name: 'Proses bisnis', description: 'Memetakan cara organisasi bekerja lalu menyusun kebutuhan untuk perbaikan proses.' },
      { name: 'Perancangan sistem', description: 'Menyusun rancangan aplikasi dan basis data yang sesuai dengan kebutuhan pengguna.' },
      { name: 'Analisis data', description: 'Mengolah data operasional untuk menjawab pertanyaan dan menyajikan informasi bagi organisasi.' },
    ],
    topics: [
      { name: 'Sistem Informasi Manajemen', description: 'Mempelajari cara sistem informasi mendukung kegiatan operasional dan keputusan manajerial.' },
      { name: 'Pemodelan dan Perancangan Sistem Informasi', description: 'Menggambarkan alur kerja, kebutuhan, dan hubungan data sebelum sistem dibangun.' },
      { name: 'Business Intelligence', description: 'Mengubah data organisasi menjadi laporan dan visualisasi untuk membaca perubahan kinerja.' },
    ],
    careers: [
      { name: 'IT Business Analyst', description: 'Memetakan kebutuhan bisnis dan merumuskannya menjadi kebutuhan sistem.' },
      { name: 'Program Analyst', description: 'Menganalisis solusi perangkat lunak dan menilai kesesuaiannya dengan proses kerja.' },
      { name: 'Database Administrator', description: 'Menjaga struktur, keamanan, dan ketersediaan data yang dipakai aplikasi.' },
    ],
    questions: [
      { question: 'Apa bedanya Sistem Informasi dan Informatika?', answer: 'Sistem Informasi berangkat dari kebutuhan dan proses organisasi. Informatika memberi penekanan lebih besar pada komputasi dan pengembangan solusi teknis.' },
      { question: 'Mengapa total SKS belum ditampilkan di ringkasan?', answer: 'Publikasi fakultas dan Pedoman Akademik 2026 mencantumkan angka berbeda. Gunakan rujukan akademik yang berlaku untuk angkatan dan kampusmu.' },
    ],
    sources: [
      { label: 'Profil Sistem Informasi · UBSI', url: 'https://bsi.ac.id/Program-Studi-Sistem-Informasi-S1-57201-Jakarta' },
      { label: 'Tabel SKS Sistem Informasi · Pedoman Akademik', url: `${academicGuide}#page=22` },
      facultySource,
    ],
    campusEvidence: { label: 'Cerita mahasiswa Sistem Informasi Margonda di BSINews', url: 'https://news.bsi.ac.id/berita/dio-okta-rovelino-kuliah-sambil-kerja-sebagai-software-engineer/' },
  },
  {
    id: 'teknik-elektro',
    academicFacts: { code: '20201', credits: 146, semesters: 8, award: 'S.T' },
    summary: 'Pelajari rangkaian elektronik, sistem kendali, dan integrasi sensor untuk merancang perangkat serta otomasi.',
    vision: 'Visi keilmuan Teknik Elektro UBSI berfokus pada pengembangan dan penerapan sistem elektronika cerdas untuk menjawab kebutuhan teknologi.',
    graduateProfile: 'Profil lulusannya mencakup rekayasa otomasi dan kendali, integrasi perangkat yang terhubung, serta pengembangan produk elektro.',
    learningFocus: [
      { name: 'Elektronika', description: 'Mengenali komponen dan perilaku rangkaian analog maupun digital.' },
      { name: 'Kendali dan otomasi', description: 'Memahami bagaimana sistem menerima masukan dan mengatur perangkat secara otomatis.' },
      { name: 'Perangkat terhubung', description: 'Mengintegrasikan sensor, mikrokontroler, dan komunikasi data dalam sistem pemantauan.' },
    ],
    topics: [
      { name: 'Sistem Kendali Digital', description: 'Menganalisis bagaimana sistem kendali membaca masukan dan menjaga respons perangkat.' },
      { name: 'Programmable Logic Controller (PLC)', description: 'Mengenal pengendalian berbasis logika untuk urutan kerja mesin industri.' },
      { name: 'Elektronika Daya', description: 'Mempelajari prinsip konversi serta pengendalian energi listrik menggunakan rangkaian elektronik.' },
    ],
    careers: [
      { name: 'Automation and Control Engineer', description: 'Merancang dan menguji kendali otomatis untuk perangkat atau proses industri.' },
      { name: 'IoT Engineer', description: 'Menghubungkan sensor dan perangkat dengan sistem yang menerima serta mengolah data.' },
      { name: 'Teknopreneur bidang elektro', description: 'Merancang produk atau layanan elektronik yang menyelesaikan kebutuhan pengguna.' },
    ],
    questions: [
      { question: 'Apakah Teknik Elektro juga belajar pemrograman?', answer: 'Ya, misalnya melalui pemrograman mikrokontroler dan PLC. Pemrograman dipakai bersama rangkaian dan perangkat fisik.' },
      { question: 'Apa bedanya Teknik Elektro dan Teknik Industri?', answer: 'Teknik Elektro berfokus pada perangkat, rangkaian, dan kendali. Teknik Industri berfokus pada mutu, produktivitas, dan rancangan proses kerja.' },
    ],
    sources: [
      { label: 'Profil Teknik Elektro · UBSI', url: 'https://bsi.ac.id/Program-Studi-Teknik-Elektro-S1-20201-Jakarta' },
      { label: 'Tebaran mata kuliah Teknik Elektro · Pedoman Akademik', url: `${academicGuide}#page=31` },
      facultySource,
    ],
    campusEvidence: { label: 'Profil Teknik Elektro Margonda di BSINews', url: 'https://news.bsi.ac.id/pendidikan/program-studi-teknik-elektro-ubsi-kampus-margonda-perkuat-branding-pendidikan-teknik-berbasis-kebutuhan-industri/' },
  },
  {
    id: 'teknik-industri',
    academicFacts: { code: '26201', credits: 145, semesters: 8, award: 'S.T' },
    summary: 'Pelajari cara memperbaiki sistem produksi dan layanan dengan melihat hubungan manusia, mesin, persediaan, dan data.',
    vision: 'Visi keilmuan Teknik Industri UBSI menekankan penerapan teknik industri untuk meningkatkan produktivitas, kualitas, dan pemasaran dalam ekonomi kreatif.',
    graduateProfile: 'Profil lulusannya mencakup perencanaan operasi, pengendalian mutu, dan analisis pengembangan pasar serta produk.',
    learningFocus: [
      { name: 'Perencanaan operasi', description: 'Menyesuaikan kapasitas, jumlah persediaan, dan jadwal dengan kebutuhan produksi.' },
      { name: 'Mutu dan perbaikan proses', description: 'Memakai data untuk menemukan masalah mutu serta mengevaluasi perubahan proses.' },
      { name: 'Produk dan sistem kerja', description: 'Mempertimbangkan kebutuhan pengguna dan tata letak kerja saat merancang perbaikan.' },
    ],
    topics: [
      { name: 'Perencanaan dan Pengendalian Produksi', description: 'Menyusun rencana produksi dan persediaan dengan memperhatikan permintaan dan kapasitas.' },
      { name: 'Pengendalian Kualitas', description: 'Menggunakan pengukuran dan metode statistik untuk menilai konsistensi mutu.' },
      { name: 'Manajemen Rantai Pasok', description: 'Memahami aliran barang dan informasi dari pemasok hingga produk diterima pelanggan.' },
    ],
    careers: [
      { name: 'Production & Operations Specialist', description: 'Menyusun dan memantau pekerjaan produksi, kapasitas, dan persediaan.' },
      { name: 'Quality Management Specialist', description: 'Mengukur mutu dan membantu merancang langkah perbaikan proses.' },
      { name: 'Market & Product Development Analyst', description: 'Menganalisis kebutuhan pasar sebagai masukan untuk pengembangan produk.' },
    ],
    questions: [
      { question: 'Apakah Teknik Industri hanya untuk pekerjaan di pabrik?', answer: 'Konsep pengukuran kinerja, tata letak, dan perbaikan proses juga bisa diterapkan pada operasi layanan dan logistik.' },
      { question: 'Apa contoh masalah yang dianalisis?', answer: 'Sebagai ilustrasi, mahasiswa dapat mempelajari cara menyesuaikan jadwal dan persediaan saat permintaan berubah.' },
    ],
    sources: [
      { label: 'Profil Teknik Industri · UBSI', url: 'https://bsi.ac.id/Program-Studi-Teknik-Industri-S1-26201-Jakarta' },
      { label: 'Visi, lulusan, dan mata kuliah Teknik Industri · Pedoman Akademik', url: `${academicGuide}#page=26` },
      facultySource,
    ],
    campusEvidence: { label: 'Kegiatan mahasiswa Teknik Industri Margonda (2026)', url: 'https://kemahasiswaan.bsi.ac.id/readnews/2026/10/2883/mahasiswa-ubsi-kampus-margonda-perkuat-tim-futsal-putra-kota-depok-di-porprov-jawa-barat.html' },
  },
  {
    id: 'akuntansi',
    academicFacts: { code: '62201', credits: 145, semesters: 8, award: 'S.Ak' },
    summary: 'Pelajari cara mencatat transaksi, menyusun laporan keuangan, dan memeriksa apakah informasi di balik laporan dapat diandalkan.',
    vision: 'Visi keilmuan Akuntansi UBSI menekankan kemampuan menyusun dan menganalisis laporan keuangan dengan dukungan teknologi informasi untuk kebutuhan profesi dan ekonomi kreatif.',
    graduateProfile: 'Lulusan dipersiapkan untuk menyajikan informasi keuangan sesuai standar, memeriksa bukti dan pengendalian internal, serta membantu organisasi memahami biaya dan kinerja usaha.',
    learningFocus: [
      { name: 'Pelaporan keuangan', description: 'Menelusuri transaksi dari bukti awal sampai laporan yang dipakai untuk menilai kondisi perusahaan.' },
      { name: 'Audit dan pengendalian', description: 'Memeriksa bukti, menilai risiko kesalahan pencatatan, dan memahami kontrol yang menjaga keandalan laporan.' },
      { name: 'Akuntansi digital', description: 'Memahami alur data dan penggunaan aplikasi dalam pencatatan, pelaporan, dan perpajakan.' },
    ],
    topics: [
      { name: 'Akuntansi Keuangan Menengah', description: 'Mempelajari pengakuan dan pengukuran transaksi serta penyajiannya dalam laporan keuangan.' },
      { name: 'Sistem Informasi Akuntansi', description: 'Menelusuri bagaimana data transaksi diproses, diperiksa, dan disajikan sebagai informasi yang dapat digunakan manajemen.' },
      { name: 'Pemeriksaan Akuntansi', description: 'Mengenal perencanaan audit, pengumpulan bukti, dan penilaian atas informasi dalam laporan.' },
      { name: 'Financial Report Project', description: 'Menerapkan pencatatan, penyesuaian, dan penyajian dalam proyek penyusunan laporan keuangan.' },
    ],
    careers: [
      { name: 'Akuntan perusahaan', description: 'Mengelola transaksi dan menyusun laporan keuangan untuk kebutuhan operasional dan manajemen.' },
      { name: 'Auditor internal', description: 'Meninjau pengendalian dan proses kerja untuk menemukan risiko serta mengusulkan perbaikan.' },
      { name: 'Analis biaya', description: 'Mengolah data biaya dan membantu tim menilai efisiensi usaha.' },
    ],
    questions: [
      { question: 'Apa perbedaan Akuntansi dan Manajemen?', answer: 'Akuntansi lebih mendalami penyusunan dan pemeriksaan informasi keuangan. Manajemen memakai informasi tersebut bersama data pasar dan operasional untuk menentukan langkah bisnis.' },
      { question: 'Apakah ada mata kuliah yang memakai aplikasi?', answer: 'Pedoman Akademik UBSI memuat Aplikasi Komputer Akuntansi dan Aplikasi Komputer Perpajakan sebagai bagian dari kurikulum.' },
    ],
    sources: [
      accountingSource,
      { label: 'Mata kuliah dan total SKS Akuntansi · Pedoman Akademik', url: `${academicGuide}#page=112` },
      economicsFacultySource,
    ],
    campusEvidence: { label: 'Akuntansi Margonda di BSINews', url: 'https://news.bsi.ac.id/pendidikan/program-studi-akuntansi-ubsi-kampus-margonda-pilihan-favorit-dengan-prospek-kerja-menjanjikan/' },
    alumniSource: { label: 'Baca Testimoni di Situs UBSI', url: accountingSource.url },
  },
  {
    id: 'manajemen',
    academicFacts: { code: '61201', credits: 145, semesters: 8, award: 'S.M' },
    summary: 'Pelajari cara mengelola tim, membaca pasar, dan menilai keputusan bisnis dari sisi pemasaran, keuangan, serta operasional.',
    vision: 'Manajemen UBSI menekankan penerapan prinsip manajemen untuk menganalisis masalah organisasi, merancang solusi, dan mengembangkan usaha dalam ekonomi kreatif.',
    graduateProfile: 'Lulusan dipersiapkan untuk mengelola tim dan sumber daya, menganalisis kinerja organisasi, serta merencanakan dan menjalankan usaha.',
    learningFocus: [
      { name: 'Pemasaran', description: 'Membaca kebutuhan pelanggan dan menentukan segmen pasar, produk, harga, serta cara menjangkau konsumen.' },
      { name: 'Keuangan bisnis', description: 'Membaca indikator keuangan dan memakai anggaran ketika menilai pilihan pendanaan atau investasi.' },
      { name: 'Tim dan operasional', description: 'Menghubungkan pengelolaan orang, alur kerja, dan sumber daya dengan target organisasi.' },
    ],
    topics: [
      { name: 'Manajemen Pemasaran', description: 'Menyusun pendekatan pemasaran berdasarkan kebutuhan pelanggan dan kondisi pasar.' },
      { name: 'Manajemen Keuangan', description: 'Mengenal analisis rasio, modal kerja, pendanaan, dan penilaian investasi.' },
      { name: 'Manajemen Sumber Daya Manusia', description: 'Memahami perencanaan tenaga kerja, pengembangan keterampilan, dan penilaian kinerja.' },
      { name: 'Studi Kelayakan Bisnis', description: 'Menilai rencana usaha dengan mempertimbangkan pasar, biaya, kebutuhan operasional, dan risiko.' },
    ],
    careers: [
      { name: 'Analis bisnis', description: 'Menelaah data dan proses kerja untuk merumuskan pilihan perbaikan bagi organisasi.' },
      { name: 'Staf pemasaran', description: 'Mempelajari pelanggan, membantu menyusun kampanye, dan mengukur hasilnya.' },
      { name: 'Supervisor operasional', description: 'Mengatur pekerjaan harian tim dan menjaga agar layanan atau produksi mengikuti target.' },
    ],
    questions: [
      { question: 'Apakah Manajemen juga belajar akuntansi?', answer: 'Ya. Kurikulum UBSI memuat akuntansi dasar dan analisis laporan keuangan untuk membantu mahasiswa menilai keputusan bisnis.' },
      { question: 'Apakah Manajemen cocok untuk mempersiapkan usaha?', answer: 'Materi pemasaran, operasional, dan studi kelayakan membantu menilai ide usaha sebelum menentukan cara menjalankannya.' },
    ],
    sources: [
      { label: 'Profil Manajemen S1 · UBSI', url: 'https://www.bsi.ac.id/Program-Studi-Manajemen-S1-61201-Jakarta' },
      { label: 'Tebaran mata kuliah Manajemen · Pedoman Akademik', url: `${academicGuide}#page=108` },
      economicsFacultySource,
    ],
    campusEvidence: { label: 'Cerita mahasiswa Manajemen Margonda di BSINews', url: 'https://news.bsi.ac.id/berita/berani-keluar-zona-nyaman-mahasiswi-ubsi-kampus-margonda-cerita-pengalaman-internasional-yang-menginspirasi/' },
  },
  {
    id: 'magister-manajemen',
    facultyId: 'ekonomi-bisnis',
    academicFacts: { credits: 38, semesters: 3, award: 'M.M' },
    summary: 'Perdalam strategi bisnis, kepemimpinan, dan transformasi digital dengan memakai riset untuk mengevaluasi pilihan organisasi.',
    vision: 'Magister Manajemen UBSI berfokus pada pengembangan kemampuan memimpin organisasi dan menyusun keputusan strategis berdasarkan data serta perubahan lingkungan bisnis.',
    graduateProfile: 'Lulusan diarahkan untuk mengambil keputusan strategis, mengembangkan usaha berbasis ekonomi kreatif, dan merumuskan rekomendasi manajemen melalui riset terapan.',
    learningFocus: [
      { name: 'Kepemimpinan strategis', description: 'Menilai pilihan organisasi dan memimpin tim ketika strategi bisnis berubah.' },
      { name: 'Transformasi digital', description: 'Menelaah bagaimana teknologi mengubah proses, layanan, dan cara sebuah usaha menghasilkan pendapatan.' },
      { name: 'Riset bisnis', description: 'Merumuskan masalah manajerial, mengevaluasi bukti, dan menyusun rekomendasi yang bisa dipertanggungjawabkan.' },
    ],
    topics: [
      { name: 'Digital Transformation & Creative Business Model', description: 'Menelaah perubahan yang diperlukan saat organisasi memakai teknologi untuk membangun layanan atau model pendapatan baru.' },
      { name: 'Data-Driven Decision Making & Business Research Methodology', description: 'Memilih data dan metode penelitian yang sesuai untuk menguji asumsi sebelum membuat rekomendasi.' },
    ],
    careers: [
      { name: 'Pengembang usaha rintisan', description: 'Menguji kebutuhan pengguna dan membangun model bisnis yang dapat dikembangkan.' },
      { name: 'Peneliti bisnis dan manajemen', description: 'Mengumpulkan dan menganalisis bukti untuk menjawab pertanyaan tentang organisasi atau pasar.' },
      { name: 'Konsultan manajemen', description: 'Mendampingi organisasi dalam merancang perubahan strategi, proses, atau layanan.' },
    ],
    questions: [
      { question: 'Apa bedanya Manajemen S1 dan Magister Manajemen?', answer: 'S1 membangun dasar pengelolaan bisnis dan sumber daya. Magister memperdalam kepemimpinan, strategi, dan riset untuk mengambil keputusan pada tingkat organisasi.' },
      { question: 'Lokasi mana yang tercantum untuk penerimaan terbaru?', answer: 'Portal PMB yang diperiksa mencantumkan Kramat/Salemba. Arsip UBSI mendokumentasikan pembukaan di Margonda pada 2026.' },
    ],
    sources: [
      { label: 'Profil Magister Manajemen · UBSI', url: 'https://bsi.ac.id/Program-Studi-manajemen-61114-jakarta-pusat' },
      economicsFacultySource,
    ],
    campusNote: 'Arsip UBSI mencatat pembukaan di Margonda pada 2026. Daftar lokasi PMB yang diperiksa sekarang mencantumkan Kramat/Salemba.',
    campusScheduleSource: { label: 'Daftar lokasi PMB Magister Manajemen', url: 'https://pmbubsi.id/prodi/25' },
    campusEvidence: { label: 'Arsip Magister Manajemen Margonda · BSINews', url: 'https://news.bsi.ac.id/berita/informatika/saat-karier-butuh-upgrade-ubsi-kampus-margonda-hadirkan-s2-manajemen-dan-magister-ti/' },
  },
  {
    id: 'sastra-inggris',
    academicFacts: { code: '79213', credits: 146, semesters: 8, award: 'S.S.' },
    summary: 'Kaji bahasa, sastra, dan budaya berbahasa Inggris sambil berlatih menerjemahkan, menyunting, dan menulis untuk berbagai pembaca.',
    vision: 'Sastra Inggris UBSI menghubungkan kajian bahasa, sastra, dan budaya dengan penggunaan teknologi serta pengembangan karya di bidang ekonomi kreatif.',
    graduateProfile: 'Lulusan dipersiapkan untuk mengalihkan makna antarbahasa, menyunting naskah, menulis materi untuk media, dan menggunakan keterampilan berbahasa Inggris dalam pengajaran.',
    learningFocus: [
      { name: 'Linguistik', description: 'Mempelajari bagaimana bunyi, struktur kalimat, dan konteks memengaruhi makna bahasa.' },
      { name: 'Sastra dan budaya', description: 'Membaca puisi, prosa, dan drama dengan memperhatikan cara bahasa dan latar budaya membentuk penafsiran.' },
      { name: 'Penerjemahan dan penyuntingan', description: 'Menjaga makna saat menerjemahkan dan menyesuaikan gaya tulisan dengan pembacanya.' },
    ],
    topics: [
      { name: 'Introduction to English Linguistics', description: 'Mengenal cara kerja bahasa Inggris, dari bunyi dan susunan kata hingga makna dalam penggunaan sehari-hari.' },
      { name: 'Poetry Appreciation', description: 'Membaca puisi berbahasa Inggris dengan memperhatikan citraan, pilihan kata, dan hubungan bentuk dengan makna.' },
      { name: 'Interpreting', description: 'Berlatih menyampaikan kembali isi pembicaraan secara lisan dengan mempertahankan maksud pembicara.' },
      { name: 'Translation Projects', description: 'Menerjemahkan naskah dan meninjau pilihan istilah, gaya, serta keterbacaan hasilnya.' },
    ],
    careers: [
      { name: 'Penerjemah atau juru bahasa', description: 'Mengalihbahasakan naskah atau membantu dua pihak berkomunikasi secara lisan.' },
      { name: 'Penyunting bahasa', description: 'Meninjau struktur naskah, ketepatan makna, dan konsistensi gaya sebelum terbit.' },
      { name: 'Penulis konten', description: 'Menulis dan menyesuaikan materi editorial untuk kebutuhan pembaca dan kanal digital.' },
    ],
    questions: [
      { question: 'Apa saja yang dipelajari selain percakapan bahasa Inggris?', answer: 'Kurikulum mencakup linguistik, analisis karya sastra, penulisan akademik, penerjemahan, dan komunikasi lintas budaya.' },
      { question: 'Apa perbedaan penerjemahan tertulis dan interpreting?', answer: 'Penerjemahan tertulis menghasilkan naskah yang dapat diperiksa dan disunting. Interpreting menyampaikan kembali pesan pembicara secara lisan saat komunikasi berlangsung.' },
    ],
    sources: [
      englishLiteratureSource,
      { label: 'Kurikulum Sastra Inggris · Pedoman Akademik', url: `${academicGuide}#page=128` },
      communicationFacultySource,
    ],
    campusEvidence: { label: 'Sastra Inggris Margonda di BSINews', url: 'https://news.bsi.ac.id/pendidikan/prodi-sastra-inggris-ubsi-tawarkan-kompetensi-global-dan-prospek-karier-menjanjikan/' },
    alumniSource: { label: 'Baca Testimoni di Situs UBSI', url: englishLiteratureSource.url },
  },
  {
    id: 'ilmu-komunikasi',
    academicFacts: { code: '70201', semesters: 8, award: 'S.I.Kom' },
    creditNote: 'Profil prodi dan daftar fakultas mencantumkan 144 SKS. Pedoman Akademik 2026 mencantumkan 145 SKS untuk Digital Public Relations dan Digital Broadcasting Media. Total yang berlaku untuk angkatan Margonda masih perlu dikonfirmasi.',
    summary: 'Pelajari cara merancang pesan untuk audiens, mengelola komunikasi organisasi, dan memproduksi konten untuk media digital.',
    vision: 'Ilmu Komunikasi UBSI menggabungkan kajian komunikasi dan teknologi informasi untuk mengembangkan karya serta strategi yang relevan dengan industri kreatif.',
    graduateProfile: 'Lulusan dipersiapkan untuk mengelola reputasi dan hubungan dengan publik, merancang strategi media sosial, serta merencanakan dan mengevaluasi produksi media digital.',
    learningFocus: [
      { name: 'Hubungan masyarakat digital', description: 'Memetakan pihak yang perlu dijangkau, menyiapkan pesan organisasi, dan menilai cara merespons isu publik.' },
      { name: 'Strategi media sosial', description: 'Memahami audiens, memilih format dan kanal, lalu membaca indikator untuk mengevaluasi konten.' },
      { name: 'Produksi media', description: 'Mengembangkan konsep tayangan dan mengatur pekerjaan tim dari perencanaan hingga penyuntingan.' },
    ],
    topics: [
      { name: 'Social Media Strategies', description: 'Menyusun tujuan dan rencana konten yang sesuai dengan audiens, lalu memilih cara mengukur hasilnya.' },
      { name: 'Kampanye Public Relations', description: 'Merancang pesan komunikasi publik berdasarkan situasi, tujuan, dan pihak yang ingin dijangkau.' },
      { name: 'Manajemen Produksi', description: 'Mengatur pembagian peran, kebutuhan produksi, dan jadwal pengerjaan sebuah proyek media.' },
      { name: 'Digital Video Editing', description: 'Menata gambar dan suara menjadi rangkaian yang runtut dan mudah diikuti penonton.' },
    ],
    careers: [
      { name: 'Spesialis hubungan masyarakat digital', description: 'Menjaga komunikasi organisasi dengan publik dan media, termasuk saat muncul isu reputasi.' },
      { name: 'Spesialis media sosial', description: 'Merencanakan dan mengevaluasi konten, kampanye, serta interaksi dengan audiens.' },
      { name: 'Produser media digital', description: 'Mengawal konsep, sumber daya, dan proses kerja tim agar tayangan siap dipublikasikan.' },
    ],
    questions: [
      { question: 'Apa bedanya Digital Public Relations dan Digital Broadcasting Media?', answer: 'Digital Public Relations berfokus pada hubungan organisasi dengan publik. Digital Broadcasting Media mendalami perencanaan, produksi, dan penyajian tayangan.' },
      { question: 'Peminatan apa yang terdokumentasi di Margonda?', answer: 'Liputan UBSI tahun 2026 menyebut Digital Broadcasting Media di Margonda. Pilihan peminatan untuk tiap angkatan masih perlu dikonfirmasi.' },
    ],
    sources: [
      { label: 'Profil Ilmu Komunikasi S1 · UBSI', url: 'https://bsi.ac.id/Program-Studi-Ilmu-Komunikasi-S1-70201-Jakarta' },
      { label: 'Kurikulum dan peminatan · Pedoman Akademik', url: `${academicGuide}#page=124` },
      communicationFacultySource,
    ],
    campusEvidence: { label: 'Digital Broadcasting Media di Margonda · BSINews', url: 'https://news.bsi.ac.id/pendidikan/lulusan-ilmu-komunikasi-ubsi-dilirik-industri-sebagai-produser-media-digital/' },
    alumniSource: {
      label: 'Baca Kisah Inas di BSINews',
      url: 'https://news.bsi.ac.id/berita/kisah-inspiratif-inas-zhafirah-lulusan-tangguh-dari-ubsi-kampus-margonda/',
      description: 'Inas Zhafirah lulus dari Ilmu Komunikasi Margonda pada 2025. Ia sempat bekerja sebagai jurnalis televisi sebelum kembali berkarier di bidang pendidikan.',
    },
  },
  {
    id: 'psikologi',
    academicFacts: { code: '73201', credits: 144, semesters: 8, award: 'S.Psi.' },
    summary: 'Pelajari cara manusia berpikir, merasa, dan bertindak, serta bagaimana lingkungan belajar, pekerjaan, dan teknologi memengaruhi perilaku.',
    overviewTitle: 'Profil dan Cakupan Studi',
    vision: 'Perkuliahan Psikologi UBSI bergerak dari dasar perilaku dan perkembangan manusia ke penelitian, pengukuran psikologis, dan penerapannya di bidang pendidikan, organisasi, serta lingkungan digital.',
    graduateProfile: 'Pembelajaran melatih mahasiswa menyusun pertanyaan penelitian, mengumpulkan dan menafsirkan data perilaku, serta mempertimbangkan etika saat bekerja dengan informasi tentang individu atau kelompok.',
    learningFocus: [
      { name: 'Perilaku dan perkembangan', description: 'Mempelajari perubahan cara berpikir serta peran lingkungan keluarga, sekolah, dan masyarakat dalam perkembangan individu.' },
      { name: 'Dinamika organisasi', description: 'Mengkaji motivasi, kepemimpinan, dan cara individu bekerja bersama dalam organisasi.' },
      { name: 'Riset dan pengukuran', description: 'Menyusun pertanyaan yang dapat diteliti dan menilai kualitas data serta alat ukur sebelum menarik kesimpulan.' },
    ],
    topics: [
      { name: 'Psikologi Perkembangan', description: 'Mempelajari perubahan kognitif, emosional, dan sosial sepanjang kehidupan.' },
      { name: 'Psikologi Industri & Organisasi', description: 'Mengkaji hubungan antara perilaku individu, kerja tim, dan lingkungan kerja.' },
      { name: 'Psikometri', description: 'Mempelajari bagaimana alat ukur psikologis dikembangkan dan bagaimana kualitas hasil ukurnya dinilai.' },
      { name: 'Human-Technology Interaction', description: 'Mengkaji cara manusia berinteraksi dengan teknologi, termasuk perhatian dan pengambilan keputusan saat menggunakan antarmuka digital.' },
    ],
    careers: [
      { name: 'Staf rekrutmen dan pengembangan SDM', description: 'Mendukung proses rekrutmen, orientasi pegawai, dan pelaksanaan program pelatihan.' },
      { name: 'Asisten penelitian perilaku', description: 'Membantu menyiapkan pengumpulan data, mengelola hasil survei atau observasi, dan merangkum temuan.' },
      { name: 'Staf program pendidikan atau komunitas', description: 'Membantu merencanakan kegiatan, mendokumentasikan kebutuhan peserta, dan mengevaluasi pelaksanaan program.' },
    ],
    questions: [
      { question: 'Apakah kuliah Psikologi juga belajar statistik?', answer: 'Ya. Kurikulum UBSI mencantumkan metodologi penelitian, statistika multivariat, dan psikometri untuk mempelajari data perilaku dan menilai kualitas pengukuran.' },
      { question: 'Apa jalur pendidikan untuk menjadi psikolog?', answer: 'Psikologi S1 menghasilkan gelar akademik S.Psi. Untuk memperoleh gelar profesi Psikolog, lulusan perlu melanjutkan pendidikan profesi psikologi dan memenuhi ketentuan yang berlaku.' },
    ],
    sources: [
      { label: 'Profil Psikologi S1 · UBSI', url: 'https://www.bsi.ac.id/Program-Studi-psikologi-73201-jakarta-pusat' },
      { label: 'Kurikulum Psikologi · BSINews', url: 'https://news.bsi.ac.id/berita/psikologi-ubsi-pelajari-manusia/' },
      { label: 'Profil Fakultas Ilmu Kesehatan', url: 'https://www.bsi.ac.id/Fakultas-Ilmu-Kesehatan' },
      { label: 'UU Pendidikan dan Layanan Psikologi', url: 'https://peraturan.bpk.go.id/Details/218816/uu-no-23-tahun-2022' },
    ],
    campusEvidence: { label: 'Liputan pengenalan Psikologi di Margonda · BSINews', url: 'https://news.bsi.ac.id/berita/dunia-kuliah-makin-dekat-open-booth-ubsi-kampus-margonda-hadir-di-cfd-dengan-beasiswa-free-ssp/' },
  },
  {
    id: 'magister-teknologi-informasi',
    facultyId: 'teknik-informatika',
    academicFacts: { credits: 38, semesters: 3, award: 'M.Ti' },
    summary: 'Perdalam kecerdasan buatan, analisis data, dan arsitektur keamanan melalui riset serta perancangan solusi untuk organisasi.',
    vision: 'Magister Teknologi Informasi UBSI menekankan pengembangan teknologi untuk inovasi digital, sistem cerdas, perlindungan informasi, dan pengambilan keputusan berbasis data.',
    graduateProfile: 'Lulusan diarahkan untuk merancang dan mengevaluasi sistem cerdas atau arsitektur keamanan, mengelola risiko TI, serta menguji dan mendokumentasikan suatu solusi melalui riset terapan.',
    learningFocus: [
      { name: 'Intelligent Computing and AI', description: 'Mengembangkan dan mengevaluasi model yang membantu organisasi memahami data atau mendukung suatu keputusan.' },
      { name: 'Cyber Security Architecture', description: 'Merancang perlindungan data dan sistem dengan mempertimbangkan risiko, kebutuhan organisasi, dan pengendalian keamanan.' },
      { name: 'Riset dan tesis', description: 'Merumuskan pertanyaan penelitian, memilih metode evaluasi, dan menyajikan hasil secara sistematis.' },
    ],
    topics: [
      { name: 'Big Data Analytics', description: 'Mengkaji cara mengolah dan menganalisis data berskala besar untuk menjawab pertanyaan organisasi.' },
      { name: 'Cyber Security Risk Management', description: 'Memetakan aset dan dampak risiko, lalu memprioritaskan pengendalian yang sesuai.' },
      { name: 'IT Change and Risk Management', description: 'Menilai dampak perubahan sistem dan merencanakan transisi layanan beserta pengendalian risikonya.' },
      { name: 'Tesis Magister', description: 'Menyusun penelitian lanjutan yang menghubungkan masalah, metode, bukti, dan kesimpulan.' },
    ],
    careers: [
      { name: 'Data Scientist', description: 'Menguji model dan menganalisis data untuk menjawab kebutuhan pengambilan keputusan.' },
      { name: 'Arsitek keamanan TI', description: 'Menerjemahkan kebutuhan perlindungan organisasi menjadi rancangan pengendalian untuk sistem dan layanan.' },
      { name: 'Peneliti terapan TI', description: 'Menguji pendekatan teknologi dan mendokumentasikan hasilnya untuk pengembangan sistem atau publikasi.' },
    ],
    questions: [
      { question: 'Apa perbedaan kedua konsentrasi MTI?', answer: 'Intelligent Computing and AI berfokus pada sistem cerdas dan analisis data. Cyber Security Architecture berfokus pada perancangan perlindungan sistem dan pengelolaan risiko keamanan.' },
      { question: 'Di mana MTI tercantum untuk periode September terbaru?', answer: 'Daftar lokasi PMB mencantumkan Kramat/Salemba. Tabel Kampus Kramat menunjukkan kelas Jumat/Sabtu. Riwayat pembukaan di Margonda berasal dari publikasi tahun 2026.' },
    ],
    sources: [
      { label: 'Profil Magister Teknologi Informasi · UBSI', url: 'https://www.bsi.ac.id/Program-Studi-teknologi-informasi-59110-jakarta-pusat' },
      { label: 'Konsentrasi dan kurikulum MTI · Pedoman Akademik', url: `${academicGuide}#page=15` },
      { label: 'Jadwal September 2027 · PMB Kampus Kramat', url: 'https://pmbubsi.id/kampus/kramat' },
    ],
    campusNote: 'BSINews mencatat pembukaan MTI di Margonda pada 2026. Untuk September 2027, daftar PMB yang diperiksa mencantumkan Kramat/Salemba dengan kelas Jumat/Sabtu.',
    campusScheduleSource: { label: 'Daftar lokasi PMB Magister Teknologi Informasi', url: 'https://pmbubsi.id/prodi/16' },
    campusEvidence: { label: 'Arsip Magister Teknologi Informasi Margonda · BSINews', url: 'https://news.bsi.ac.id/berita/informatika/saat-karier-butuh-upgrade-ubsi-kampus-margonda-hadirkan-s2-manajemen-dan-magister-ti/' },
  },
];
