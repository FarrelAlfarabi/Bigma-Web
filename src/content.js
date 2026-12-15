// Site content in Indonesian (default) and English. Each text item holds { id, en }.
export const site = {
  name: 'Bigma',
  email: 'businessbigma@gmail.com',
  whatsapp: '6281536096663', // country code, no + or spaces
  whatsappLabel: '+62 815-3609-6663',
  city: 'Jakarta',
}

export const services = [
  {
    key: 'web',
    id: { title: 'Website', text: 'Website cepat dan rapi yang mudah ditemukan di Google.' },
    en: { title: 'Website', text: 'Fast, clean websites that are easy to find on Google.' },
  },
  {
    key: 'webapp',
    id: { title: 'Aplikasi Web', text: 'Dashboard, booking, katalog, dan lainnya.' },
    en: { title: 'Web Apps', text: 'Dashboards, bookings, catalogues, and more.' },
  },
  {
    key: 'mobile',
    id: { title: 'Aplikasi Mobile', text: 'Aplikasi untuk Android dan iPhone.' },
    en: { title: 'Mobile Apps', text: 'Apps for Android and iPhone.' },
  },
  {
    key: 'internal',
    id: { title: 'Sistem Internal', text: 'Ganti spreadsheet dan catatan manual dengan sistem yang rapi.' },
    en: { title: 'Internal Systems', text: 'Replace spreadsheets and manual notes with a tidy system.' },
  },
  {
    key: 'other',
    id: { title: 'Software Lainnya', text: 'Punya kebutuhan lain? Ceritakan ke kami.' },
    en: { title: 'Other Software', text: 'Something else in mind? Tell us.' },
  },
]

export const steps = [
  { id: { title: 'Diskusi', text: 'Kami dengar kebutuhan Anda.' }, en: { title: 'Discuss', text: 'We listen to what you need.' } },
  { id: { title: 'Rancang', text: 'Kami buat rencana dan harga yang jelas.' }, en: { title: 'Design', text: 'We prepare a clear plan and price.' } },
  { id: { title: 'Bangun', text: 'Anda bisa lihat progresnya.' }, en: { title: 'Build', text: 'You can see the progress.' } },
  { id: { title: 'Rilis', text: 'Kami luncurkan dan tetap membantu.' }, en: { title: 'Launch', text: 'We go live and keep helping.' } },
]

export const projects = [
  {
    title: 'Nomiko',
    image: '/previews/nomiko.jpg',
    url: 'https://nomiko-web.vercel.app',
    id: { kind: 'Website brand produk (contoh desain)', text: 'Website brand makanan anak dengan halaman produk.' },
    en: { kind: 'Product brand website (design example)', text: 'Brand website for a kids food product, with product pages.' },
  },
  {
    title: 'KHN',
    image: '/previews/khn.jpg',
    url: 'https://khn-web.vercel.app',
    id: { kind: 'Website asosiasi profesi (contoh desain)', text: 'Website asosiasi dengan kegiatan, pustaka, toko, dan data anggota.' },
    en: { kind: 'Professional association website (design example)', text: 'Association website with activities, library, shop, and member data.' },
  },
  {
    title: 'Lumenify',
    image: '/previews/lumenify.jpg',
    url: 'https://lumenify.id',
    id: { kind: 'Website portofolio dan tim', text: 'Menampilkan karya dan profil tim.' },
    en: { kind: 'Portfolio and team website', text: 'Shows the work and team profiles.' },
  },
  {
    title: 'Farrel Alfarabi Saleh',
    image: '/previews/farrelsaleh.jpg',
    url: 'https://www.farrelalfarabisaleh.my.id',
    id: { kind: 'Website portofolio pribadi', text: 'Portofolio strategi pemasaran dan business intelligence.' },
    en: { kind: 'Personal portfolio website', text: 'Portfolio on marketing strategy and business intelligence.' },
  },
  {
    title: 'Farrel Alfarabi (Creative Developer)',
    image: '/previews/farrelcreative.jpg',
    url: 'https://farrelportfolio.netlify.app',
    id: { kind: 'Website portofolio dengan animasi', text: 'Portofolio dengan animasi WebGL dan studi kasus.' },
    en: { kind: 'Portfolio website with animation', text: 'Portfolio with WebGL animation and case studies.' },
  },
  {
    title: 'Nabila Siregar',
    image: '/previews/nabila.jpg',
    url: 'https://nabila-site-drab.vercel.app',
    id: { kind: 'Website portofolio', text: 'Portofolio brand dan pemasaran.' },
    en: { kind: 'Portfolio website', text: 'Brand and marketing portfolio.' },
  },
  {
    title: 'Faishal Zuhair',
    image: '/previews/faishal.jpg',
    url: 'https://faishal-portofolio-five.vercel.app',
    id: { kind: 'Website portofolio', text: 'Portofolio konsultan bisnis dan strategi pemasaran.' },
    en: { kind: 'Portfolio website', text: 'Portfolio of a business consultant and marketing strategist.' },
  },
  {
    title: 'Thomas Raditya',
    image: '/previews/thomas.jpg',
    url: 'https://thomas-portfolio-five.vercel.app',
    id: { kind: 'Website portofolio', text: 'Portofolio pemasaran dan branding.' },
    en: { kind: 'Portfolio website', text: 'Marketing and branding portfolio.' },
  },
  {
    title: 'Zonein',
    image: '/previews/zonein.jpg',
    url: 'https://zonein-preview.vercel.app',
    id: { kind: 'Aplikasi sales lapangan (pratinjau desain)', text: 'Absensi selfie dan GPS, kunjungan toko, cek rak dengan AI, dan dasbor manajer.' },
    en: { kind: 'Field sales app (design preview)', text: 'Selfie and GPS check-in, store visits, AI shelf checks, and a manager dashboard.' },
  },
  {
    title: 'Lingkaran',
    image: '/previews/lingkaran.jpg',
    url: 'https://lingkaran-preview.vercel.app',
    id: { kind: 'Aplikasi jejaring alumni (pratinjau desain)', text: 'Direktori alumni, lowongan, usaha alumni, permintaan kontak, dan alat admin.' },
    en: { kind: 'Alumni network app (design preview)', text: 'Alumni directory, job posts, alumni businesses, contact requests, and admin tools.' },
  },
]
