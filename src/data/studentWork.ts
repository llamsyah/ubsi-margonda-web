import { campusExperienceContent, type EditorialItem } from './homeEditorial';

interface StudentWorkGallery {
  story: EditorialItem;
  title: string;
  navigationLabel?: string;
  lead: string;
  venue: string;
  venueDetail: string;
  dateLabel: string;
  dateStartLabel?: string;
  recapTitle: string;
  recap: string;
  programSource?: string;
  takeaways: string[];
  photos: (NonNullable<EditorialItem['photo']> & { caption: string; sourceUrl: string })[];
}

const { featured, supporting } = campusExperienceContent.studentLife;
const fairStory = [featured, ...supporting].find(story => story.id === 'entrepreneur-fair-2026');
if (!fairStory?.photo) throw new Error('The Entrepreneur Fair gallery requires its campus story photo');
const cineStory = supporting.find(story => story.id === 'cinesprint-2026');
if (!cineStory) throw new Error('The CineSprint gallery requires its campus story');
const mobilityStory = supporting.find(story => story.id === 'nur-student-mobility');
if (!mobilityStory) throw new Error('The Student Mobility gallery requires its campus story');

export const studentWorkPath = '/kampus/karya-mahasiswa/';

const entrepreneurFairGallery = {
  story: fairStory,
  title: 'Entrepreneur Fair 2026',
  lead: 'Mahasiswa lintas prodi membuka stan, mengenalkan produk, dan mencoba langsung cara menjalankan usaha.',
  venue: 'Margonda A',
  venueDetail: 'Pondok Cina, Depok',
  dateStartLabel: '15',
  dateLabel: '24 Juni 2026',
  recapTitle: 'Belajar dari stan sendiri',
  recap: 'Di Margonda A, mahasiswa memamerkan beragam hasil usaha, dari makanan dan minuman hingga produk fesyen dan aksesori. Stan memberi mereka ruang untuk mempromosikan produk, melayani pembeli, dan mengelola penjualan bersama tim.',
  takeaways: ['Mengenalkan produk kepada pengunjung', 'Melayani pembeli dan mengelola transaksi', 'Membagi peran saat menjalankan stan'],
  photos: [
    {
      ...fairStory.photo,
      caption: 'Stan usaha di selasar Margonda A',
      sourceUrl: fairStory.sourceUrl,
    },
    {
      src: '/images/news/entrepreneur-fair-margonda-stan.png',
      width: 843,
      height: 506,
      alt: 'Mahasiswa dan pengunjung di depan stan makanan di bawah tenda biru',
      caption: 'Pengunjung di antara stan makanan mahasiswa',
      credit: 'Foto · BSINews',
      sourceUrl: 'https://news.bsi.ac.id/event/dorong-semangat-berwirausaha-ubsi-kampus-margonda-sukses-selenggarakan-bsi-entrepreneur-fair-2026/',
    },
  ],
};

const cineSprintGallery = {
  story: cineStory,
  title: 'CineSprint 2026',
  lead: 'Film pendek A Barking Dog dari kelas Ilmu Komunikasi 44.4C.01 UBSI Margonda meraih Best Short Film pada CineSprint 2026.',
  venue: 'Hall C, BSI Convention Center',
  venueDetail: 'Kaliabang, Bekasi',
  dateLabel: '4 Juli 2026',
  recapTitle: 'Dari naskah ke layar',
  recap: 'Sepuluh kelas memutar film pendek pada acara puncak CineSprint di Bekasi. Tim Margonda menjadi salah satu peserta. Melalui proyek ini, mahasiswa mengembangkan ide, bekerja sebagai kru produksi, dan menyunting film sebelum dipresentasikan kepada juri.',
  takeaways: ['Mengembangkan cerita dan menyusun storyboard', 'Membagi peran kru saat produksi', 'Menyunting dan mempresentasikan film pendek'],
  photos: [
    {
      src: '/images/news/cinesprint-2026-awarding.jpg',
      width: 843,
      height: 506,
      alt: 'Foto panggung CineSprint dengan peserta memegang penghargaan di depan layar acara',
      caption: 'Foto panggung Screening & Awarding di Kaliabang',
      credit: 'Foto liputan · BSINews',
      sourceUrl: cineStory.sourceUrl,
    },
    {
      src: '/images/news/cinesprint-2026-poster.png',
      width: 843,
      height: 506,
      alt: 'Poster resmi CineSprint 2026 dengan judul oranye dan ilustrasi gulungan film',
      caption: 'Poster program produksi film CineSprint 2026',
      credit: 'Poster · BSINews',
      sourceUrl: 'https://news.bsi.ac.id/event/cinesprint-2026-bekali-mahasiswa-produksi-film-bersama-praktisi/',
    },
  ],
};

const studentMobilityGallery = {
  story: mobilityStory,
  title: 'International Student Mobility 2025',
  navigationLabel: 'Student Mobility 2025',
  lead: 'Nur Badarul Nashiroh, mahasiswi S1 Manajemen UBSI Margonda, menjalani studi selama satu bulan bersama delegasi UBSI di University of Northern Philippines.',
  venue: 'University of Northern Philippines',
  venueDetail: 'Vigan, Filipina',
  dateLabel: 'April–Mei 2025',
  recapTitle: 'Dari kelas di Vigan ke BKOT Margonda',
  recap: 'Nur berangkat bersama empat mahasiswa UBSI lainnya pada 14 April 2025. Selama studi di kampus mitra, ia beradaptasi dengan cara belajar dan lingkungan budaya yang berbeda. Setelah kembali, Nur berbagi pengalaman itu di Bincang Kampus Bersama Orang Tua (BKOT) UBSI Margonda pada 12 Juli 2025.',
  programSource: 'https://news.bsi.ac.id/berita/sukacita-sambut-kepulangan-lima-mahasiswa-ubsi-dari-filipina/',
  takeaways: ['Menyesuaikan diri dengan sistem perkuliahan di kampus mitra', 'Berkomunikasi dengan teman dari latar budaya berbeda', 'Berbagi pengalaman dengan peserta BKOT Margonda'],
  photos: [
    {
      src: '/images/news/student-mobility-unp.jpeg',
      width: 1600,
      height: 1200,
      alt: 'Lima mahasiswa berjaket biru UBSI berfoto bersama pimpinan University of Northern Philippines',
      caption: 'Delegasi UBSI bertemu pimpinan UNP di Filipina',
      credit: 'Foto · BSINews',
      sourceUrl: 'https://news.bsi.ac.id/berita/sebelum-pamit-lima-mahasiswa-ubsi-ngobrol-santai-dengan-president-university-of-northern-philippines/',
    },
    {
      src: '/images/news/student-mobility-bkot.jpg',
      width: 1024,
      height: 768,
      alt: 'Nur Badarul Nashiroh berjaket almamater biru berdiri di samping pembawa acara BKOT',
      caption: 'Nur berbagi cerita setelah kembali ke Margonda',
      credit: 'Foto · BSINews',
      sourceUrl: mobilityStory.sourceUrl,
    },
  ],
};

export const studentWorkGalleries: StudentWorkGallery[] = [entrepreneurFairGallery, cineSprintGallery, studentMobilityGallery];
