// ╔══════════════════════════════════════════════════════════════════════╗
// ║  FILE INI ADALAH PUSAT DATA WEBSITE BARBILLA                       ║
// ║  Ubah teks, harga, dan link gambar di sini tanpa menyentuh HTML!   ║
// ╚══════════════════════════════════════════════════════════════════════╝
//
// CARA EDIT:
// 1. Buka file ini di Notepad / VS Code / editor apapun.
// 2. Cari bagian yang ingin diubah menggunakan Ctrl+F.
// 3. Ubah teks di antara tanda kutip "..." lalu SIMPAN.
// 4. Refresh browser — perubahan langsung terlihat!


// ═══════════════════════════════════════════════════════════════
// BAGIAN 1: INFO BRAND / IDENTITAS USAHA
// ═══════════════════════════════════════════════════════════════

const BRAND = {
  // UBAH NAMA USAHA DI BARIS INI
  nama: "Barbilla",

  // UBAH PATH LOGO DI BARIS INI
  // Logo melingkar merah Barbilla
  logo: "images/logo barbilla rv bg.png",

  // UBAH TAGLINE SINGKAT DI BARIS INI
  tagline: "Jajanan khas daerah Tuban. Dibuat dengan cinta oleh pengrajin lokal berpengalaman.",

  // UBAH TAHUN COPYRIGHT DI BARIS INI
  tahunCopyright: "2026",
};


// ═══════════════════════════════════════════════════════════════
// BAGIAN 2: MENU NAVIGASI
// ═══════════════════════════════════════════════════════════════
// - "label" = Teks yang tampil di menu
// - "page"  = ID halaman internal (jangan diubah kecuali tahu caranya)

const MENU_NAVIGASI = [
  { label: "HOME", page: "home" },
  { label: "KATALOG JAJANAN", page: "katalog" },
  { label: "GALERI", page: "galeri" },
  { label: "KEMITRAAN", page: "kemitraan" },
];


// ═══════════════════════════════════════════════════════════════
// BAGIAN 3: LOADING / LOGIN SCREEN
// ═══════════════════════════════════════════════════════════════

const LOADING_SCREEN = {
  // UBAH TEKS LOADING DI BARIS INI
  teksUtama: "Menyajikan cita rasa Nusantara...",
  teksSub: "Resep warisan, dibuat dengan cinta",

  // DURASI LOADING DALAM MILIDETIK (3000 = 3 detik)
  durasi: 3500,
};


// ═══════════════════════════════════════════════════════════════
// BAGIAN 4: HALAMAN HOME — SEJARAH BARBILLA
// ═══════════════════════════════════════════════════════════════

const SEJARAH = {
  // UBAH LABEL KECIL DI ATAS JUDUL
  label: "Cerita Kami",

  // UBAH JUDUL UTAMA
  judul: "Awal Mula Barbilla",

  // UBAH ISI SEJARAH — tulis paragraf-paragraf yang dipisahkan koma
  // Setiap string "..." adalah satu paragraf
  paragraf: [
    "Berawal dari sebuah dedikasi untuk mengangkat kekayaan kuliner lokal, Barbila hadir sejak tahun 2015 sebagai pelopor UMKM makanan ringan tradisional kebanggaan Tuban. Kami memulai langkah pertama dengan sebuah produk sederhana yang lahir dari resep otentik: Keripik Singkong Pedas Manis. Cita rasa khas yang memadukan gurihnya singkong pilihan dengan balutan bumbu pedas manis ini bukan sekadar camilan, melainkan representasi dari kehangatan tradisi Tuban.",

    "Seiring berjalannya waktu, semangat kami untuk terus bertumbuh tidak pernah padam. Barbila menyadari bahwa kekayaan rasa lokal harus mampu bersaing di pasar yang lebih luas. Oleh karena itu, kami terus berinovasi dalam proses produksi dan penyempurnaan kualitas, menghadirkan ragam varian produk baru yang higienis dan dikemas secara modern.",

    "Fokus utama kami tetap teguh menjadikan camilan tradisional khas Tuban naik kelas dan menjadikannya buah tangan (oleh-oleh) yang pantas serta berkesan bagi konsumen di seluruh pelosok kota Kini, Barbila bukan hanya sekadar merek makanan ringan, melainkan komitmen nyata dalam melestarikan warisan kuliner Tuban untuk dinikmati oleh berbagai generasi.",

  ],

  // UBAH LINK GAMBAR SEJARAH DI BARIS INI
  // (Foto vintage / dapur tradisional / tangan nenek mengadon)
  gambar: "images/Images 1/Menu.jpg",
  gambarAlt: "Eyang Rahayu menyiapkan camilan kering tradisional di dapur Semarang",

  // TOMBOL CTA
  tombolTeks: "Kenapa Memilih Kami?",
  tombolLink: "kemitraan",
};


// ═══════════════════════════════════════════════════════════════
// BAGIAN 5: SECTION "KENAPA MEMILIH JAJANAN KAMI?"
// ═══════════════════════════════════════════════════════════════

const KENAPA_KAMI = {
  label: "Kenapa Barbilla?",
  judulDepan: "Kenapa Memilih",
  judulAksen: "Camilan Kami?",
  deskripsi: "Kami menjaga kualitas dari bahan baku hingga pengiriman ke tangan Anda.",

  items: [
    {
      ikon: "daun",
      judul: "Bahan Pilihan & Resep Asli",
      deskripsi: "Setiap camilan dibuat dari bahan alami berkualitas tinggi dengan resep autentik yang dijaga turun-temurun.",
    },
    {
      ikon: "paket",
      judul: "Kemasan Aman untuk Pengiriman",
      deskripsi: "Dikemas rapi dan kedap udara agar camilan kering tiba dalam kondisi renyah sempurna, ke mana pun tujuannya.",
    },
    {
      ikon: "orang",
      judul: "Dibuat oleh Pengrajin Lokal",
      deskripsi: "Mendukung kolaborasi dengan para pengrajin camilan lokal berpengalaman dari berbagai daerah di Indonesia.",
    },
  ],
};


// ═══════════════════════════════════════════════════════════════
// BAGIAN 5.5: TESTIMONI PELANGGAN (MARQUEE FOTO)
// ═══════════════════════════════════════════════════════════════
// Dua baris foto yang bergerak otomatis:
//   - Baris 1: bergerak dari KIRI ke KANAN
//   - Baris 2: bergerak dari KANAN ke KIRI
// Tambahkan/hapus foto di bawah ini sesuai kebutuhan.

const TESTIMONI = {
  label: "Testimoni Pelanggan",
  judul: "Apa Kata",
  judulAksen: "Pelanggan Kami?",
  deskripsi: "Kepuasan pelanggan adalah prioritas utama kami. Lihat testimoni dari pelanggan setia Barbilla.",

  // BARIS 1 — bergerak dari kiri ke kanan
  baris1: [
    { gambar: "images/Testimoni/Screenshot from 2026-04-29 17-11-17.png", alt: "Testimoni pelanggan 1" },
    { gambar: "images/Testimoni/Screenshot from 2026-04-29 17-11-33.png", alt: "Testimoni pelanggan 2" },
    { gambar: "images/Testimoni/Screenshot from 2026-04-29 17-11-39.png", alt: "Testimoni pelanggan 3" },
    { gambar: "images/Testimoni/Screenshot from 2026-04-29 17-11-43.png", alt: "Testimoni pelanggan 4" },
    { gambar: "images/Testimoni/Screenshot from 2026-04-29 17-11-49.png", alt: "Testimoni pelanggan 5" },
    { gambar: "images/Testimoni/Screenshot from 2026-04-29 17-12-05.png", alt: "Testimoni pelanggan 6" },
    { gambar: "images/Testimoni/Screenshot from 2026-04-29 17-12-13.png", alt: "Testimoni pelanggan 7" },
    { gambar: "images/Testimoni/Screenshot from 2026-04-29 17-12-18.png", alt: "Testimoni pelanggan 8" },
    { gambar: "images/Testimoni/Screenshot from 2026-04-29 17-12-23.png", alt: "Testimoni pelanggan 9" },
    { gambar: "images/Testimoni/Screenshot from 2026-04-29 17-12-28.png", alt: "Testimoni pelanggan 10" },
    { gambar: "images/Testimoni/Screenshot from 2026-04-29 17-12-32.png", alt: "Testimoni pelanggan 11" },
    { gambar: "images/Testimoni/Screenshot from 2026-04-29 17-12-52.png", alt: "Testimoni pelanggan 12" },
    { gambar: "images/Testimoni/Screenshot from 2026-04-29 17-12-56.png", alt: "Testimoni pelanggan 13" },
    { gambar: "images/Testimoni/Screenshot from 2026-04-29 17-12-58.png", alt: "Testimoni pelanggan 14" },
    { gambar: "images/Testimoni/Screenshot from 2026-04-29 17-13-00.png", alt: "Testimoni pelanggan 15" },
  ],

  // BARIS 2 — bergerak dari kanan ke kiri
  baris2: [
    { gambar: "images/Testimoni/Screenshot from 2026-04-29 17-13-05.png", alt: "Testimoni pelanggan 16" },
    { gambar: "images/Testimoni/Screenshot from 2026-04-29 17-13-25.png", alt: "Testimoni pelanggan 17" },
    { gambar: "images/Testimoni/Screenshot from 2026-04-29 17-13-37.png", alt: "Testimoni pelanggan 18" },
    { gambar: "images/Testimoni/Screenshot from 2026-04-29 17-13-41.png", alt: "Testimoni pelanggan 19" },
    { gambar: "images/Testimoni/Screenshot from 2026-04-29 17-13-45.png", alt: "Testimoni pelanggan 20" },
    { gambar: "images/Testimoni/Screenshot from 2026-04-29 17-11-17 (Copy).png", alt: "Testimoni pelanggan 21" },
    { gambar: "images/Testimoni/WhatsApp Image 2026-04-28 at 08.54.45 (1).jpeg", alt: "Testimoni pelanggan 22" },
    { gambar: "images/Testimoni/WhatsApp Image 2026-04-28 at 08.54.45.jpeg", alt: "Testimoni pelanggan 23" },
    { gambar: "images/Testimoni/WhatsApp Image 2026-04-28 at 08.54.46.jpeg", alt: "Testimoni pelanggan 24" },
    { gambar: "images/Testimoni/WhatsApp Image 2026-04-28 at 08.55.00.jpeg", alt: "Testimoni pelanggan 25" },
    { gambar: "images/Testimoni/WhatsApp Image 2026-04-28 at 08.56.36.jpeg", alt: "Testimoni pelanggan 26" },
    { gambar: "images/Testimoni/WhatsApp Image 2026-04-28 at 09.01.34 (1).jpeg", alt: "Testimoni pelanggan 27" },
    { gambar: "images/Testimoni/WhatsApp Image 2026-04-28 at 09.01.34.jpeg", alt: "Testimoni pelanggan 28" },
    { gambar: "images/Testimoni/WhatsApp Image 2026-04-28 at 09.01.39 (1).jpeg", alt: "Testimoni pelanggan 29" },
    { gambar: "images/Testimoni/WhatsApp Image 2026-04-28 at 09.01.39.jpeg", alt: "Testimoni pelanggan 30" },
  ],
};


// ═══════════════════════════════════════════════════════════════
// BAGIAN 6: KATALOG PRODUK JAJANAN  ⭐ PALING SERING DIEDIT
// ═══════════════════════════════════════════════════════════════
// Tambahkan produk baru dengan meng-copy satu blok {...}
// lalu paste di bawahnya. Jangan lupa tambahkan KOMA setelah }.

const KATALOG = {
  // HEADER GAMBAR BESAR DI ATAS HALAMAN KATALOG
  // (Gunakan foto nampan anyaman berisi aneka camilan kering)
  headerGambar: "images/hero-jajanan.png",
  headerGambarAlt: "Aneka camilan kering tradisional Nusantara dalam nampan anyaman bambu",
  headerJudul: "Katalog Camilan Kering",
  headerSub: "Pilih camilan favorit Anda — renyah, gurih, tahan lama, siap kirim ke seluruh Indonesia",

  // DAFTAR PRODUK — UBAH, TAMBAH, ATAU HAPUS PRODUK DI BAWAH INI
  produk: [
    // ─── BEST SELLER ───
    {
      nama: "Krupuk Sandariyah Besar",
      deskripsi: "Kerupuk khas Tuban dengan cita rasa gurih dan renyah, ukuran besar untuk keluarga.",
      harga: "Rp 16.000",
      gambar: "images/Images 1/foto new/New/Krupuk Sandariyah  Besar (Rp.16.000) BEST SELLER.jpg",
      badge: "Best Seller",
      badgeWarna: "terracotta",
    },
    {
      nama: "Rengginang Trasi",
      deskripsi: "Camilan renyah dari ketan dengan rasa gurih khas terasi yang bikin nagih.",
      harga: "Rp 17.000",
      gambar: "images/Images 1/foto new/New/Rengginang Trasi (Rp. 17.000) BEST SELLER 2.png",
      badge: "Best Seller",
      badgeWarna: "terracotta",
    },
    {
      nama: "Rengginang Cumi",
      deskripsi: "Rengginang premium dengan taburan bumbu cumi yang gurih dan nikmat.",
      harga: "Rp 19.000",
      gambar: "images/Images 1/foto new/New/Rengginang Cumi (Rp. 19.000) BEST SELLER 3.png",
      badge: "Best Seller",
      badgeWarna: "terracotta",
    },

    // ─── PRODUK LAINNYA ───
    {
      nama: "Keripik Singkong",
      deskripsi: "Keripik singkong renyah dengan rasa original yang gurih dan tahan lama.",
      harga: "Rp 10.000",
      gambar: "images/Images 1/foto new/New/Keripik Singkong (Rp. 10.000).jpg",
      badge: "",
      badgeWarna: "",
    },
    {
      nama: "Kripik Singkong Pedas Manis",
      deskripsi: "Keripik singkong dengan balutan bumbu pedas manis khas Barbilla.",
      harga: "Rp 15.000",
      gambar: "images/Images 1/foto new/New/Kripik Singkong Pedas Manis  (Rp.15.000).jpg",
      badge: "",
      badgeWarna: "",
    },
    {
      nama: "Emping Jagung",
      deskripsi: "Emping jagung renyah dengan rasa gurih alami, cocok untuk camilan sehari-hari.",
      harga: "Rp 15.000",
      gambar: "images/Images 1/foto new/New/Emping Jagung  (Rp. 15.000).jpg",
      badge: "",
      badgeWarna: "",
    },
    {
      nama: "Krupuk Rambak Besar",
      deskripsi: "Kerupuk rambak kulit sapi ukuran besar, renyah dan gurih.",
      harga: "Rp 18.000",
      gambar: "images/Images 1/foto new/New/Krupuk Rambak  Besar (Rp.18.000).jpg",
      badge: "",
      badgeWarna: "",
    },
    {
      nama: "Krupuk Rambak Kecil",
      deskripsi: "Kerupuk rambak kulit sapi ukuran kecil, praktis untuk cemilan.",
      harga: "Rp 10.000",
      gambar: "images/Images 1/foto new/New/Krupuk Rambak  Kecil (Rp.10.000).jpg",
      badge: "",
      badgeWarna: "",
    },
    {
      nama: "Krupuk Kedelai",
      deskripsi: "Kerupuk kedelai dengan tekstur renyah dan rasa gurih khas kedelai pilihan.",
      harga: "Rp 12.000",
      gambar: "images/Images 1/foto new/New/Krupuk Kedelai (Rp.12.000).jpg",
      badge: "",
      badgeWarna: "",
    },
    {
      nama: "Krupuk Puli Kecil",
      deskripsi: "Kerupuk puli tradisional ukuran kecil, renyah dan lezat.",
      harga: "Rp 8.000",
      gambar: "images/Images 1/foto new/New/Krupuk Puli Kecil (Rp.8.000).jpg",
      badge: "",
      badgeWarna: "",
    },
    {
      nama: "Krupuk Puli Kecil",
      deskripsi: "Kerupuk puli tradisional ukuran kecil varian kedua.",
      harga: "Rp 12.000",
      gambar: "images/Images 1/foto new/New/Krupuk Puli  Kecil (Rp.12.000).jpg",
      badge: "",
      badgeWarna: "",
    },
    {
      nama: "Krupuk Tengiri Besar",
      deskripsi: "Kerupuk ikan tengiri ukuran besar dengan rasa ikan yang kuat dan renyah.",
      harga: "Rp 17.000",
      gambar: "images/Images 1/foto new/New/Krupuk Tengiri  Besar (Rp.17.000).jpg",
      badge: "",
      badgeWarna: "",
    },
    {
      nama: "Krupuk Tengiri Kecil",
      deskripsi: "Kerupuk ikan tengiri ukuran kecil, praktis dan lezat.",
      harga: "Rp 8.000",
      gambar: "images/Images 1/foto new/New/Krupuk Tengiri  Kecil (Rp. 8.000).jpg",
      badge: "",
      badgeWarna: "",
    },
    {
      nama: "Krupuk Cumi",
      deskripsi: "Kerupuk cumi dengan aroma laut yang khas dan tekstur renyah.",
      harga: "Rp 12.000",
      gambar: "images/Images 1/foto new/New/Krupuk Cumi (Rp.12.000).jpg",
      badge: "",
      badgeWarna: "",
    },
    {
      nama: "Krupuk Rajungan",
      deskripsi: "Kerupuk rajungan premium dengan cita rasa seafood yang autentik.",
      harga: "Rp 12.000",
      gambar: "images/Images 1/foto new/New/Krupuk Rajungan  (Rp.12.000).jpg",
      badge: "",
      badgeWarna: "",
    },
    {
      nama: "Krupuk Sandariyah Kecil",
      deskripsi: "Kerupuk sandariyah khas Tuban ukuran kecil, cocok untuk camilan.",
      harga: "Rp 9.000",
      gambar: "images/Images 1/foto new/New/Krupuk Sandariyah  Kecil (Rp.9.000).jpg",
      badge: "",
      badgeWarna: "",
    },
    {
      nama: "Krupuk Singkong Ori",
      deskripsi: "Kerupuk singkong original dengan rasa gurih alami khas singkong pilihan.",
      harga: "Rp 10.000",
      gambar: "images/Images 1/foto new/New/Krupuk Singkong  Ori (Rp.10.000).jpg",
      badge: "",
      badgeWarna: "",
    },
    {
      nama: "Ikan Asing 1",
      deskripsi: "Camilan ikan asin kering dengan rasa gurih yang nikmat.",
      harga: "Rp 14.000",
      gambar: "images/Images 1/foto new/New/Ikan Asing 1 (Rp. 14.000).jpg",
      badge: "",
      badgeWarna: "",
    },
    {
      nama: "Ikan Asing 2",
      deskripsi: "Varian ikan asin kering kedua dengan bumbu khas Barbilla.",
      harga: "Rp 14.000",
      gambar: "images/Images 1/foto new/New/Ikan Asing 2 (Rp. 14.000).jpg",
      badge: "",
      badgeWarna: "",
    },
    {
      nama: "Ikan Asing 3",
      deskripsi: "Varian ikan asin kering premium pilihan terbaik.",
      harga: "Rp 14.000",
      gambar: "images/Images 1/foto new/New/Ikan Asing 3 (Rp. 14.000).jpg",
      badge: "",
      badgeWarna: "",
    },
    {
      nama: "Udang Reborn",
      deskripsi: "Camilan udang kering renyah dengan bumbu spesial yang bikin ketagihan.",
      harga: "Rp 16.000",
      gambar: "images/Images 1/foto new/New/Udang Reborn (Rp. 16.000).jpg",
      badge: "",
      badgeWarna: "",
    },
    {
      nama: "Kembang Goyang",
      deskripsi: "Kue kembang goyang tradisional yang renyah dan manis.",
      harga: "Rp 16.000",
      gambar: "images/Images 1/foto new/New/Kembang Goyang (Rp. 16.000).jpg",
      badge: "",
      badgeWarna: "",
    },
  ],
};


// ═══════════════════════════════════════════════════════════════
// BAGIAN 7: PAKET OLEH-OLEH / HAMPERS
// ═══════════════════════════════════════════════════════════════

const PAKET_OLEHOLEH = {
  headerGambar: "images/hero-jajanan.png",
  headerGambarAlt: "Aneka camilan kering tradisional Nusantara pilihan oleh-oleh",
  headerJudul: "Paket Oleh-Oleh",
  headerSub: "Hadiah istimewa berisi camilan kering autentik — cocok untuk keluarga, kolega, dan orang tersayang",

  // DAFTAR PAKET HAMPERS
  paket: [
    {
      nama: "Paket 1",
      deskripsi: "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.",
      harga: "Rp 10.000",
      gambar: "images/Paket oleh oleh/Screenshot_2026-04-18-13-57-07-912_com.instagram.android.png",
      badge: "Terlaris",
      badgeWarna: "terracotta",
      isi: ["Lorem ipsum", "Dolor sit amet", "Consectetur adipiscing"],
    },
    {
      nama: "Paket 2",
      deskripsi: "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.",
      harga: "Rp 10.000",
      gambar: "images/Paket oleh oleh/Screenshot_2026-04-18-13-58-00-841_com.instagram.android.png",
      badge: "",
      badgeWarna: "",
      isi: ["Lorem ipsum", "Dolor sit amet", "Consectetur adipiscing"],
    },
  ],
};


// ═══════════════════════════════════════════════════════════════
// BAGIAN 7.5: KEMITRAAN / MITRA DISTRIBUSI
// ═══════════════════════════════════════════════════════════════

const KEMITRAAN = {
  judul: "Jaringan",
  judulAksen: "Mitra Kami",
  deskripsi: "Barbilla telah dipercaya oleh berbagai mitra strategis di seluruh Jawa Timur — dari minimarket nasional, pusat oleh-oleh, rumah makan, hingga jaringan reseller yang terus berkembang.",

  // STATISTIK RINGKAS — ANGKA YANG TAMPIL DI BAGIAN ATAS
  statistik: [
    { angka: "7+", label: "Kota Jangkauan" },
    { angka: "20+", label: "Titik Distribusi" },
    { angka: "4", label: "Kategori Mitra" },
    { angka: "2015", label: "Tahun Berdiri" },
  ],

  // KATEGORI MITRA
  kategori: [
    {
      nama: "Retail & Minimarket",
      ikon: "🏬",
      warna: "terracotta",
      deskripsi: "Tersedia di jaringan minimarket terbesar Indonesia",
      daftar: [
        { nama: "Indomaret", kota: "Seluruh Kota Tuban" },
        { nama: "Bravo Supermarket", kota: "Tuban" },
        { nama: "Samudra Supermarket", kota: "Tuban" },
        { nama: "Mubarok Mart", kota: "Tuban" },
      ],
    },
    {
      nama: "Pusat Oleh-Oleh",
      ikon: "🎁",
      warna: "turmeric",
      deskripsi: "Oleh-oleh Barbilla tersedia di berbagai kota Jawa Timur",
      daftar: [
        { nama: "Pusat Oleh-Oleh Tuban", kota: "Tuban" },
        { nama: "Pusat Oleh-Oleh Bojonegoro", kota: "Bojonegoro" },
        { nama: "Pusat Oleh-Oleh Surabaya", kota: "Surabaya" },
        { nama: "Pusat Oleh-Oleh Mojokerto", kota: "Mojokerto" },
        { nama: "Pusat Oleh-Oleh Cepu", kota: "Cepu" },
        { nama: "Pusat Oleh-Oleh Kediri", kota: "Kediri" },
        { nama: "Pusat Oleh-Oleh Tulungagung", kota: "Tulungagung" },
        { nama: "Pusat Oleh-Oleh Malang", kota: "Malang" },
      ],
    },
    {
      nama: "Rumah Makan & Resto",
      ikon: "🍽️",
      warna: "banana",
      deskripsi: "Camilan Barbilla hadir di meja makan pilihan Tuban",
      daftar: [
        { nama: "Rumah Makan Pilihan", kota: "Tuban" },
        { nama: "Rumah Makan Pilihan", kota: "Tuban" },
        { nama: "Rumah Makan Pilihan", kota: "Tuban" },
      ],
    },
    {
      nama: "Reseller",
      ikon: "👥",
      warna: "wood",
      deskripsi: "Jaringan reseller aktif yang terus berkembang",
      daftar: [
        { nama: "Reseller Aktif", kota: "Kediri" },
        { nama: "Reseller Aktif", kota: "Mojokerto" },
      ],
    },
  ],

  // CTA
  ctaTeks: "Ingin Menjadi Mitra Kami?",
  ctaDesc: "Bergabunglah dengan jaringan distribusi Barbilla dan nikmati keuntungan bersama. Hubungi kami untuk informasi lebih lanjut.",
  ctaButton: "Hubungi via WhatsApp",
};

// ═══════════════════════════════════════════════════════════════
// BAGIAN 7.7: GALERI BARBILLA
// ═══════════════════════════════════════════════════════════════

const GALERI = {
  judul: "Galeri",
  judulAksen: "Barbilla",
  deskripsi: "Dokumentasi kegiatan, proses produksi, dan momen berharga Barbilla.",

  // DAFTAR MEDIA — Tambah foto/video di sini
  // tipe: "foto" atau "video"
  media: [
    // ─── FOTO ───
    { tipe: "foto", src: "images/Galeri Barbilla/Foto/Foto 1.jpeg", caption: "Dokumentasi Barbilla" },
    { tipe: "foto", src: "images/Galeri Barbilla/Foto/Foto 2.jpeg", caption: "Dokumentasi Barbilla" },
    { tipe: "foto", src: "images/Galeri Barbilla/Foto/Foto 3.jpeg", caption: "Dokumentasi Barbilla" },
    { tipe: "foto", src: "images/Galeri Barbilla/Foto/Foto 4.jpeg", caption: "Dokumentasi Barbilla" },
    { tipe: "foto", src: "images/Galeri Barbilla/Foto/foto 5.jpeg", caption: "Dokumentasi Barbilla" },
    { tipe: "foto", src: "images/Galeri Barbilla/Foto/IMG-20260428-WA0008.jpg", caption: "Kegiatan Produksi" },
    { tipe: "foto", src: "images/Galeri Barbilla/Foto/IMG-20260428-WA0009.jpg", caption: "Kegiatan Produksi" },
    { tipe: "foto", src: "images/Galeri Barbilla/Foto/IMG-20260428-WA0016.jpg", caption: "Produk Barbilla" },
    { tipe: "foto", src: "images/Galeri Barbilla/Foto/IMG-20260428-WA0017.jpg", caption: "Produk Barbilla" },
    { tipe: "foto", src: "images/Galeri Barbilla/Foto/IMG-20260428-WA0019.jpg", caption: "Produk Barbilla" },
    { tipe: "foto", src: "images/Galeri Barbilla/Foto/IMG-20260428-WA0024.jpg", caption: "Produk Barbilla" },
    { tipe: "foto", src: "images/Galeri Barbilla/Foto/IMG-20260428-WA0048.jpg", caption: "Produk Barbilla" },
    { tipe: "foto", src: "images/Galeri Barbilla/Foto/IMG-20260428-WA0050.jpg", caption: "Produk Barbilla" },
    { tipe: "foto", src: "images/Galeri Barbilla/Foto/IMG_20260428_092514.jpg", caption: "Proses Produksi" },
    { tipe: "foto", src: "images/Galeri Barbilla/Foto/IMG_20260428_092519.jpg", caption: "Proses Produksi" },
    { tipe: "foto", src: "images/Galeri Barbilla/Foto/IMG_20260428_092525.jpg", caption: "Proses Produksi" },
    { tipe: "foto", src: "images/Galeri Barbilla/Foto/IMG_20260428_092528.jpg", caption: "Proses Produksi" },
    { tipe: "foto", src: "images/Galeri Barbilla/Foto/IMG_20260428_092529.jpg", caption: "Proses Produksi" },
    { tipe: "foto", src: "images/Galeri Barbilla/Foto/IMG_20260428_092618.jpg", caption: "Produk Barbilla" },
    { tipe: "foto", src: "images/Galeri Barbilla/Foto/IMG_20260428_092650.jpg", caption: "Produk Barbilla" },
    { tipe: "foto", src: "images/Galeri Barbilla/Foto/IMG_20260428_092722.jpg", caption: "Produk Barbilla" },
    { tipe: "foto", src: "images/Galeri Barbilla/Foto/IMG_20260428_092729.jpg", caption: "Produk Barbilla" },
    { tipe: "foto", src: "images/Galeri Barbilla/Foto/IMG_20260428_093028.jpg", caption: "Proses Produksi" },
    { tipe: "foto", src: "images/Galeri Barbilla/Foto/IMG_20260428_093033.jpg", caption: "Proses Produksi" },
    { tipe: "foto", src: "images/Galeri Barbilla/Foto/IMG_20260428_093038.jpg", caption: "Proses Produksi" },
    { tipe: "foto", src: "images/Galeri Barbilla/Foto/IMG_20260428_093049.jpg", caption: "Proses Produksi" },
    { tipe: "foto", src: "images/Galeri Barbilla/Foto/IMG_20260428_093105.jpg", caption: "Proses Produksi" },
    { tipe: "foto", src: "images/Galeri Barbilla/Foto/IMG_20260428_093109.jpg", caption: "Proses Produksi" },

    // ─── VIDEO ───
    { tipe: "video", src: "images/Galeri Barbilla/Video/VID-20260428-WA0025.mp4", caption: "Video Dokumentasi Barbilla" },
    { tipe: "video", src: "images/Galeri Barbilla/Video/VID-20260428-WA0032.mp4", caption: "Video Proses Produksi" },
    { tipe: "video", src: "images/Galeri Barbilla/Video/VID-20260428-WA0033.mp4", caption: "Video Proses Produksi" },
    { tipe: "video", src: "images/Galeri Barbilla/Video/VID-20260428-WA0034.mp4", caption: "Video Proses Produksi" },
    { tipe: "video", src: "images/Galeri Barbilla/Video/VID-20260428-WA0035.mp4", caption: "Video Proses Produksi" },
    { tipe: "video", src: "images/Galeri Barbilla/Video/VID-20260502-WA0010.mp4", caption: "Video Terbaru Barbilla" },
    { tipe: "video", src: "images/Galeri Barbilla/Video/Video 2.mp4", caption: "Video Barbilla" },
    { tipe: "video", src: "images/Galeri Barbilla/Video/Video 3.mp4", caption: "Video Barbilla" },
    { tipe: "video", src: "images/Galeri Barbilla/Video/WhatsApp Video 2026-04-28 at 09.01.42.mp4", caption: "Video Dokumentasi" },
  ],
};


// ═══════════════════════════════════════════════════════════════
// BAGIAN 8: FOOTER
// ═══════════════════════════════════════════════════════════════

const FOOTER = {
  jamOperasional: [
    { hari: "Senin – Sabtu", jam: "08.00 – 20.00 WIB", tutup: false },
    { hari: "Minggu & Libur", jam: "Tutup", tutup: true },
  ],

  // UBAH EMAIL DAN NOMOR TELEPON DI BAWAH INI
  telepon: "+62 813-3078-0611",

  // UBAH URL MEDIA SOSIAL DI BAWAH INI
  sosialMedia: {
    instagram: "https://www.instagram.com/barbillanekacamilantuban",
  },
};


// ═══════════════════════════════════════════════════════════════
// BAGIAN 9: TOMBOL WHATSAPP MENGAMBANG
// ═══════════════════════════════════════════════════════════════

const WHATSAPP = {
  // UBAH NOMOR WHATSAPP DI BARIS INI (format: kode negara + nomor, tanpa + atau spasi)
  nomor: "6281330780611",

  // UBAH PESAN OTOMATIS SAAT KLIK TOMBOL WA
  pesan: "Halo Barbilla, saya ingin pesan jajanan!",

  // UBAH TEKS TOOLTIP SAAT HOVER
  tooltip: "Pesan Cepat via WA",
};
