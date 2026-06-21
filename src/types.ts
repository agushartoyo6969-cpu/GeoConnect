/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface GeoLink {
  id: string;
  number: number;
  title: string;
  iconName: string;
  description: string;
  url: string;
  isPrimary?: boolean;
}

export interface BenefitCard {
  title: string;
  description: string;
  iconName: string;
  badge: string;
}

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  school: string;
  message: string;
  avatarUrl: string;
  rating: number;
}

export interface ImplementationStat {
  aspect: string;
  before: number;
  after: number;
  unit: string;
  icon: string;
}

export interface GalleryItem {
  id: string;
  title: string;
  category: string;
  imageUrl: string;
  description: string;
}

export interface Point2D {
  x: number;
  y: number;
  label: string;
}

export type TransformationType = 'translasi';

export const DEFAULT_LINKS: GeoLink[] = [
  {
    id: 'beranda',
    number: 1,
    title: 'Beranda GeoConnect',
    iconName: 'Home',
    description: 'Informasi umum mengenai platform media pembelajaran interaktif GeoConnect.',
    url: 'https://geoconnect-beranda.com/demo-hub',
    isPrimary: true
  },
  {
    id: 'tentang',
    number: 2,
    title: 'Tentang Inovasi',
    iconName: 'BookOpen',
    description: 'Latar belakang, tujuan, keunggulan utama, dan kebaruan (novelty) inovasi pembelajaran GeoConnect.',
    url: 'https://geoconnect-tentang.com/inovasi-inobel',
    isPrimary: true
  },
  {
    id: 'video',
    number: 3,
    title: 'Video Demonstrasi',
    iconName: 'Video',
    description: 'Video petunjuk penggunaan worksheet digital dan aplikasi GeoConnect dalam pembelajaran geometri.',
    url: 'https://youtube.com/watch?v=demo-geoconnect-inobel',
    isPrimary: true
  },
  {
    id: 'worksheet',
    number: 4,
    title: 'Worksheet GeoConnect',
    iconName: 'FileText',
    description: 'Akses Lembar Kerja Siswa (Worksheet) digital interaktif konsep geometri transformasi.',
    url: 'https://geoconnect-worksheet.com/student-portal',
    isPrimary: true
  },
  {
    id: 'aplikasi',
    number: 5,
    title: 'Aplikasi GeoConnect',
    iconName: 'Cpu',
    description: 'Akses aplikasi digital interaktif simulasi real-time transformasi koordinat kartesian.',
    url: 'https://geoconnect-app.com/simulation',
    isPrimary: true
  },
  {
    id: 'hasil',
    number: 6,
    title: 'Hasil Implementasi',
    iconName: 'BarChart3',
    description: 'Data konkret peningkatan pemahaman siswa, hasil belajar, dan analisis efektivitas kelas.',
    url: 'https://geoconnect-data.com/analysis-results',
    isPrimary: false
  },
  {
    id: 'bestpractice',
    number: 7,
    title: 'Best Practice',
    iconName: 'Award',
    description: 'Laporan ilmiah Best Practice dan publikasi inovasi pembelajaran Geometri untuk Guru.',
    url: 'https://geoconnect-read.com/best-practice-pdf',
    isPrimary: false
  },
  {
    id: 'galeri',
    number: 8,
    title: 'Galeri Pembelajaran',
    iconName: 'Image',
    description: 'Dokumentasi visual serunya interaksi siswa di kelas menggunakan media inovatif GeoConnect.',
    url: 'https://geoconnect-gallery.com/school-activities',
    isPrimary: false
  },
  {
    id: 'testimoni',
    number: 9,
    title: 'Testimoni Pengguna',
    iconName: 'MessageSquare',
    description: 'Pendapat positif, apresiasi, dan respon siswa serta rekan guru sejawat mengenai GeoConnect.',
    url: 'https://geoconnect-feedback.com/testimonials',
    isPrimary: false
  },
  {
    id: 'kontak',
    number: 10,
    title: 'Kontak Pengembang',
    iconName: 'PhoneCall',
    description: 'Hubungi pengembang inovasi (Agus Hartoyo, S.Pd.) untuk kolaborasi atau informasi lebih lanjut.',
    url: 'mailto:agushartoyo68@guru.smp.belajar.id',
    isPrimary: false
  }
];

export const ADVANTAGES: BenefitCard[] = [
  {
    title: 'Interaktif',
    description: 'Visualisasi langsung koordinat transformasi Cartesian secara real-time untuk membangun intuisi spasial siswa.',
    iconName: 'MousePointerClick',
    badge: 'Keterlibatan Tinggi'
  },
  {
    title: 'Berbasis Teknologi',
    description: 'Mengintegrasikan Worksheet Digital interaktif dan simulator modern yang dapat diakses dari smartphone maupun laptop.',
    iconName: 'Laptop',
    badge: 'Digital Era'
  },
  {
    title: 'Berpusat pada Siswa',
    description: 'Pembelajaran bermakna (meaningful learning) melalui metode penemuan terbimbing, bukan sekadar menghafal rumus cepat.',
    iconName: 'Users',
    badge: 'Active Student'
  },
  {
    title: 'Mendukung Kurikulum',
    description: 'Selaras sepenuhnya dengan capaian pembelajaran Kurikulum Merdeka topik Geometri Kelas IX dan fase terkait.',
    iconName: 'BookMarked',
    badge: 'Kurikulum Merdeka'
  }
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: 't1',
    name: 'Siti Rahmawati, S.Pd.',
    role: 'Guru Matematika Senior / Rekan Sejawat',
    school: 'SMP Negeri 1 Bojonegoro',
    message: 'Saya sangat terbantu dengan adanya media GeoConnect dari Pak Agus. Konsep translasi (pergeseran) yang biasanya abstrak kini bisa dipahami anak-anak hanya dalam hitungan menit lewat visualisasi interaktif ini! Benar-benar luar biasa untuk inovasi INOBEL.',
    avatarUrl: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=150&h=150&q=80',
    rating: 5
  },
  {
    id: 't2',
    name: 'Bagas Aditya Prasetyo',
    role: 'Siswa Kelas IX',
    school: 'SMP N 2 Sukoharjo',
    message: 'Belajar translasi biasanya bikin bingung karena rumusnya banyak. Tapi pakai aplikasi GeoConnect kami bisa geser segitiga langsung di layar hp. Menghitung koordinat bayangan jadi seru banget!',
    avatarUrl: 'https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?auto=format&fit=crop&w=150&h=150&q=80',
    rating: 5
  },
  {
    id: 't3',
    name: 'Drs. Bambang Wijaya, M.Pd.',
    role: 'Kepala Sekolah / Kolaborator',
    school: 'SMP Negeri Tempat Implementasi',
    message: 'Karya inovatif GeoConnect ini adalah contoh nyata penerapan pembelajaran berdiferensiasi berbasis teknologi. Terjadi peningkatan motivasi siswa yang drastis, serta hasil belajar yang terdokumentasi dengan sangat ilmiah.',
    avatarUrl: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=150&h=150&q=80',
    rating: 5
  }
];

export const IMPLEMENTATION_STATS: ImplementationStat[] = [
  { aspect: 'Pemahaman Konsep (Nilai Rata-rata)', before: 62.5, after: 88.4, unit: '/100', icon: 'Award', },
  { aspect: 'Keaktifan Siswa saat PBM', before: 45, after: 92, unit: '%', icon: 'Activity' },
  { aspect: 'Ketuntasan Belajar Klasikal', before: 40, after: 87.5, unit: '%', icon: 'CheckCircle' },
  { aspect: 'Kepuasan Siswa Terhadap Media', before: 30, after: 95, unit: '%', icon: 'Heart' }
];

export const GALLERY_PHOTOS: GalleryItem[] = [
  {
    id: 'g1',
    title: 'Penemuan Terbimbing worksheet',
    category: 'Aktivitas Kelas',
    imageUrl: 'https://images.unsplash.com/photo-1427504494785-3a9ca7044f45?auto=format&fit=crop&w=600&h=400&q=80',
    description: 'Siswa sedang berdiskusi membuktikan rumus pergeseran menggunakan Worksheet Cetak yang terhubung ke QR Code aplikasi GeoConnect.'
  },
  {
    id: 'g2',
    title: 'Eksplorasi Simulator Smartphone',
    category: 'Aplikasi Digital',
    imageUrl: 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=600&h=400&q=80',
    description: 'Eksplorasi mandiri oleh siswa kelas IX memanfaatkan simulator visual translasi titik pada koordinat kartesius.'
  },
  {
    id: 'g3',
    title: 'Pemaparan Hasil & Presentasi',
    category: 'Presentasi Inovasi',
    imageUrl: 'https://images.unsplash.com/photo-1524178232363-1fb2b075b655?auto=format&fit=crop&w=600&h=400&q=80',
    description: 'Siswa mempresentasikan temuan pola koordinat pergeseran $P(x,y) \\rightarrow P\'(x+a, y+b)$ didepan kelas dengan penuh percaya diri.'
  }
];
