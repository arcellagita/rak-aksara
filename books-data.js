/**
 * ============================================================================
 * RAK AKSARA — DATABASE IDENTITAS, TOKO, KATEGORI & 120 BUKU
 * ============================================================================
 * CARA EDIT MUDAH:
 * 1. Ubah Nama & NIM Anda pada bagian STUDENT_INFO di bawah ini.
 * 2. Ubah nomor WhatsApp atau alamat toko pada bagian STORE_CONFIG.
 * 3. Untuk mengubah judul, penulis, harga, atau sinopsis buku:
 *    Cari buku di daftar BOOKS, lalu ubah nilai title, author, price, dll.
 * 4. Untuk sampul buku:
 *    - Biarkan `image: "auto"` agar gambar sampul OTOMATIS berubah mengikuti
 *      judul & penulis baru yang Anda tulis.
 *    - Atau ganti dengan path foto Anda sendiri, misal: `image: "assets/books/foto.jpg"`.
 * ============================================================================
 */

const STUDENT_INFO = {
  name: "Arcella Gita Ramadhani",
  nim: "062502095",
  course: "Capstone Project Web Development"
};

const STORE_CONFIG = {
  name: "Rak Aksara",
  tagline: "Teman Setia di Setiap Halaman.",
  whatsapp: "6285169783314",
  complaintWhatsapp: "6289510146753",
  email: "halo@rakaksara.id",
  address: "Jl. Ir. Soekarno No. 69, Madegondo, Solo Baru, Sukoharjo 57552 (Area Kampus USH)",
  hours: "Senin - Jumat, 08.00 - 17.00 WIB",
  promoCode: "AKSARA15",
  promoDiscountRate: 0.15,
  giftWrapFee: 10000
};

const CATEGORIES = [
  { id: "fiksi-sastra", name: "Fiksi & Sastra", icon: "📜", sub: ["Sastra Indonesia", "Sastra Terjemahan", "Klasik Nusantara"], desc: "Karya sastra bermutu, prosa mendalam, dan warisan literasi klasik." },
  { id: "novel", name: "Novel", icon: "📖", sub: ["Fantasi & Petualangan", "Inspiratif", "Misteri & Hangat", "Romansa & Kehidupan"], desc: "Cerita memikat mulai dari romansa, petualangan, hingga drama keluarga." },
  { id: "pengembangan-diri", name: "Pengembangan Diri", icon: "🌱", sub: ["Kebiasaan & Produktivitas", "Filosofi Hidup", "Komunikasi"], desc: "Panduan membangun kebiasaan positif, ketenangan batin, dan kepercayaan diri." },
  { id: "bisnis-ekonomi", name: "Bisnis & Ekonomi", icon: "💼", sub: ["Keuangan Pribadi", "Investasi", "Kewirausahaan"], desc: "Literasi finansial, mindset kekayaan, dan strategi membangun usaha." },
  { id: "pendidikan-referensi", name: "Pendidikan & Referensi", icon: "🎓", sub: ["Bahasa & Tata Bahasa", "Penulisan Akademik", "Metodologi Riset"], desc: "Buku acuan pelajar, mahasiswa, peneliti, dan pembelajar mandiri." },
  { id: "agama-spiritualitas", name: "Agama & Spiritualitas", icon: "🌙", sub: ["Motivasi Islami", "Refleksi Hati", "Kajian Spiritual"], desc: "Bacaan penyejuk jiwa, penguatan iman, dan hikmah kehidupan." },
  { id: "sejarah-biografi", name: "Sejarah & Biografi", icon: "🏛️", sub: ["Sejarah Dunia", "Sejarah Nusantara", "Biografi Tokoh", "Sejarah Pemikiran"], desc: "Jejak tokoh inspiratif dan catatan penting peradaban umat manusia." },
  { id: "komik-manga", name: "Komik & Manga", icon: "⚡", sub: ["Shonen", "Action Fantasy", "Komedi & Keluarga", "Misteri & Detektif"], desc: "Serial manga Jepang terbitan resmi Elex Media & m&c! yang digemari." },
  { id: "buku-anak", name: "Buku Anak", icon: "🎨", sub: ["Dongeng & Fabel", "Ensiklopedia Cilik", "Cerita Rakyat", "Aktivitas & Edukasi"], desc: "Bacaan penuh warna yang menumbuhkan imajinasi dan budi pekerti anak." },
  { id: "sains-teknologi", name: "Sains & Teknologi", icon: "🔭", sub: ["Astronomi & Fisika", "Pemrograman & AI", "Sains Populer"], desc: "Menjelajahi rahasia alam semesta hingga logika pemrograman modern." },
  { id: "seni-kreativitas", name: "Seni & Kreativitas", icon: "🖌️", sub: ["Desain Grafis", "Ilustrasi", "Kreativitas Berkarya", "Fotografi"], desc: "Referensi tipografi, sketsa cat air, fotografi, dan inspirasi kreatif." },
  { id: "politik-sosial", name: "Politik & Sosial", icon: "⚖️", sub: ["Filsafat Sosial", "Ekonomi Politik", "Refleksi Kebangsaan"], desc: "Kajian kritis tata kelola negara, masyarakat, dan gagasan kebangsaan." }
];

const BOOKS = [
  {
    id: 1, title: "Bumi Manusia", author: "Pramoedya Ananta Toer",
    category: "Fiksi & Sastra", subcategory: "Klasik Nusantara",
    publisher: "Lentera Dipantara", year: 2022, isbn: "978-979-97312-3-4", pages: 535,
    price: 145000, discountPrice: 123250, stock: 24, soldCount: 2890, addedDate: "2026-10-10",
    image: "assets/books-2/bumi-manusia.jpg", isFeatured: true, isRecommended: true, isBestSeller: true, isNewArrival: false, isPromo: true, isPreOrder: false,
    description: "Roman pembuka Tetralogi Buru yang mengisahkan pergulatan Minke, seorang pemuda pribumi terpelajar di masa kolonial Hindia Belanda, dalam mempertahankan martabat dan cintanya."
  },
  {
    id: 2, title: "Laut Bercerita", author: "Leila S. Chudori",
    category: "Fiksi & Sastra", subcategory: "Sastra Indonesia",
    publisher: "Kepustakaan Populer Gramedia", year: 2023, isbn: "978-602-424-694-5", pages: 394,
    price: 115000, discountPrice: 97750, stock: 38, soldCount: 4120, addedDate: "2026-11-01",
    image: "assets/books-4/laut-bercerita.jpg", isFeatured: true, isRecommended: true, isBestSeller: true, isNewArrival: false, isPromo: true, isPreOrder: false,
    description: "Kisah persahabatan, pengkhianatan, dan kehilangan keluarga para aktivis mahasiswa tahun 1998 yang dituturkan dengan puitis dan menyayat hati."
  },
  {
    id: 3, title: "Gadis Kretek", author: "Ratih Kumala",
    category: "Fiksi & Sastra", subcategory: "Sastra Indonesia",
    publisher: "Gramedia Pustaka Utama", year: 2023, isbn: "978-979-22-8141-5", pages: 280,
    price: 95000, discountPrice: null, stock: 29, soldCount: 2310, addedDate: "2026-11-12",
    image: "assets/books-3/gadis-kretek.jpg", isFeatured: false, isRecommended: true, isBestSeller: true, isNewArrival: true, isPromo: false, isPreOrder: false,
    description: "Penelusuran rahasia masa lalu seorang juragan kretek melalui kisah cinta, persaingan dagang, dan jejak sejarah industri kretek di Jawa."
  },
  {
    id: 37, title: "Cantik Itu Luka", author: "Eka Kurniawan",
    category: "Fiksi & Sastra", subcategory: "Sastra Indonesia",
    publisher: "Gramedia Pustaka Utama", year: 2023, isbn: "978-602-03-6651-7", pages: 505,
    price: 138000, discountPrice: 117300, stock: 22, soldCount: 2680, addedDate: "2026-11-15",
    image: "assets/books-2/cantik-itu-luka.jpg", isFeatured: true, isRecommended: true, isBestSeller: true, isNewArrival: false, isPromo: true, isPreOrder: false,
    description: "Sastra realisme magis mendunia tentang Dewi Ayu dan anak-anaknya yang memadukan sejarah kolonial, mitos, dan tragedi keluarga di kota fiktif Halimunda."
  },
  {
    id: 38, title: "Ronggeng Dukuh Paruk", author: "Ahmad Tohari",
    category: "Fiksi & Sastra", subcategory: "Klasik Nusantara",
    publisher: "Gramedia Pustaka Utama", year: 2022, isbn: "978-979-22-0196-3", pages: 406,
    price: 115000, discountPrice: null, stock: 19, soldCount: 2140, addedDate: "2026-10-19",
    image: "assets/books-5/Ronggeng-Dukuh-Paruk.jpg", isFeatured: false, isRecommended: true, isBestSeller: false, isNewArrival: false, isPromo: false, isPreOrder: false,
    description: "Trilogi legendaris mengenai Srintil, sang penari ronggeng desa kecil, serta pergolakan batin, adat, dan kemanusiaan di pedesaan Jawa."
  },
  {
    id: 61, title: "Saman", author: "Ayu Utami",
    category: "Fiksi & Sastra", subcategory: "Sastra Indonesia",
    publisher: "Kepustakaan Populer Gramedia", year: 2022, isbn: "978-979-91-0024-5", pages: 216,
    price: 95000, discountPrice: null, stock: 24, soldCount: 1850, addedDate: "2026-10-14",
    image: "assets/books-5/saman.jpg", isFeatured: false, isRecommended: false, isBestSeller: false, isNewArrival: false, isPromo: false, isPreOrder: false,
    description: "Novel pembaharu sastra Indonesia modern yang menyoroti persahabatan empat perempuan dan perjuangan aktivis di era Orde Baru."
  },
  {
    id: 62, title: "Entrok", author: "Okky Madasari",
    category: "Fiksi & Sastra", subcategory: "Sastra Indonesia",
    publisher: "Gramedia Pustaka Utama", year: 2023, isbn: "978-979-22-5588-1", pages: 288,
    price: 105000, discountPrice: null, stock: 21, soldCount: 1620, addedDate: "2026-11-03",
    image: "assets/books-3/entrok.jpg", isFeatured: false, isRecommended: true, isBestSeller: false, isNewArrival: false, isPromo: false, isPreOrder: false,
    description: "Potret keteguhan perempuan Jawa bernama Marni yang berjuang melawan kemiskinan dan stigma sosial demi kemandirian hidup."
  },
  {
    id: 63, title: "Pulang", author: "Leila S. Chudori",
    category: "Fiksi & Sastra", subcategory: "Sastra Indonesia",
    publisher: "Kepustakaan Populer Gramedia", year: 2023, isbn: "978-979-91-0515-8", pages: 464,
    price: 125000, discountPrice: 106250, stock: 27, soldCount: 2540, addedDate: "2026-11-07",
    image: "assets/books-5/pulang.jpg", isFeatured: false, isRecommended: true, isBestSeller: true, isNewArrival: false, isPromo: true, isPreOrder: false,
    description: "Kisah para eksil politik Indonesia di Paris pasca-1965 yang terus memelihara kerinduan untuk pulang ke tanah air."
  },
  {
    id: 64, title: "Amba", author: "Laksmi Pamuntjak",
    category: "Fiksi & Sastra", subcategory: "Sastra Indonesia",
    publisher: "Gramedia Pustaka Utama", year: 2022, isbn: "978-979-22-8789-9", pages: 560,
    price: 145000, discountPrice: null, stock: 16, soldCount: 1490, addedDate: "2026-10-01",
    image: "assets/books-2/amba.jpg", isFeatured: false, isRecommended: false, isBestSeller: false, isNewArrival: false, isPromo: false, isPreOrder: false,
    description: "Kisah cinta epik antara Amba dan Bhisma yang terinspirasi epos Mahabharata dengan latar sejarah Indonesia di Pulau Buru."
  },
  {
    id: 65, title: "Orang-Orang Bloomington", author: "Budi Darma",
    category: "Fiksi & Sastra", subcategory: "Sastra Terjemahan",
    publisher: "Noura Books", year: 2023, isbn: "978-623-242-054-0", pages: 272,
    price: 98000, discountPrice: null, stock: 18, soldCount: 1320, addedDate: "2026-11-18",
    image: "assets/books-4/orang-orang-bloomington.jpg", isFeatured: false, isRecommended: false, isBestSeller: false, isNewArrival: true, isPromo: false, isPreOrder: false,
    description: "Kumpulan cerpen klasik Budi Darma yang mengupas kesepian dan sisi psikologis manusia di kota pelajar Amerika Serikat."
  },
  {
    id: 4, title: "Bumi", author: "Tere Liye",
    category: "Novel", subcategory: "Fantasi & Petualangan",
    publisher: "Gramedia Pustaka Utama", year: 2022, isbn: "978-602-03-0112-9", pages: 440,
    price: 109000, discountPrice: 92650, stock: 42, soldCount: 3650, addedDate: "2026-10-18",
    image: "assets/books-2/bumi.jpg", isFeatured: true, isRecommended: false, isBestSeller: true, isNewArrival: false, isPromo: true, isPreOrder: false,
    description: "Pembuka serial petualangan dunia paralel Raib, Seli, dan Ali. Menggabungkan persahabatan remaja dengan kekuatan klan kuno yang memukau."
  },
  {
    id: 5, title: "Laskar Pelangi", author: "Andrea Hirata",
    category: "Novel", subcategory: "Inspiratif",
    publisher: "Bentang Pustaka", year: 2021, isbn: "978-979-3062-79-2", pages: 529,
    price: 99000, discountPrice: null, stock: 31, soldCount: 3120, addedDate: "2026-09-25",
    image: "assets/books-4/laskar-pelangi.jpg", isFeatured: false, isRecommended: true, isBestSeller: true, isNewArrival: false, isPromo: false, isPreOrder: false,
    description: "Kisah sepuluh anak Belitung di SD Muhammadiyah yang penuh semangat mengejar mimpi di tengah keterbatasan fasilitas dan kemiskinan."
  },
  {
    id: 6, title: "Keajaiban Toko Kelontong Namiya", author: "Keigo Higashino",
    category: "Novel", subcategory: "Misteri & Hangat",
    publisher: "Gramedia Pustaka Utama", year: 2024, isbn: "978-602-06-4829-3", pages: 400,
    price: 130000, discountPrice: 110500, stock: 19, soldCount: 2540, addedDate: "2026-11-22",
    image: "assets/books-4/keajaiban-toko-kelontong-namiya.jpg", isFeatured: true, isRecommended: true, isBestSeller: false, isNewArrival: true, isPromo: true, isPreOrder: false,
    description: "Tiga pemuda bersembunyi di toko kelontong tua dan menemukan kotak surat yang terhubung lintas waktu dengan masa lalu."
  },
  {
    id: 39, title: "Hujan", author: "Tere Liye",
    category: "Novel", subcategory: "Inspiratif",
    publisher: "Gramedia Pustaka Utama", year: 2023, isbn: "978-602-03-2478-4", pages: 320,
    price: 99000, discountPrice: 84150, stock: 37, soldCount: 3840, addedDate: "2026-11-04",
    image: "assets/books-3/hujan.jpg", isFeatured: true, isRecommended: true, isBestSeller: true, isNewArrival: false, isPromo: true, isPreOrder: false,
    description: "Kisah Lail dan Esok di masa depan tentang persahabatan, pengorbanan, bencana alam, serta pilihan melupakan atau merawat kenangan."
  },
  {
    id: 40, title: "Perahu Kertas", author: "Dee Lestari",
    category: "Novel", subcategory: "Romansa & Kehidupan",
    publisher: "Bentang Pustaka", year: 2022, isbn: "978-602-291-125-8", pages: 444,
    price: 110000, discountPrice: null, stock: 25, soldCount: 2790, addedDate: "2026-10-22",
    image: "assets/books-4/perahu-kertas.jpg", isFeatured: false, isRecommended: true, isBestSeller: true, isNewArrival: false, isPromo: false, isPreOrder: false,
    description: "Pertemuan Kugy si pemimpi dengan Keenan si pelukis berbakat yang membawa mereka mengarungi persahabatan, cinta, dan panggilan jiwa."
  },
  {
    id: 66, title: "Negeri 5 Menara", author: "Ahmad Fuadi",
    category: "Novel", subcategory: "Inspiratif",
    publisher: "Gramedia Pustaka Utama", year: 2022, isbn: "978-979-22-4861-6", pages: 423,
    price: 108000, discountPrice: null, stock: 28, soldCount: 2980, addedDate: "2026-10-09",
    image: "assets/books-4/negeri-5-menara.jpg", isFeatured: false, isRecommended: true, isBestSeller: true, isNewArrival: false, isPromo: false, isPreOrder: false,
    description: "Kisah Alif dan lima sahabat pondok pesantren dengan mantra sakti 'Man Jadda Wajada' dalam menggapai mimpi hingga ke luar negeri."
  },
  {
    id: 67, title: "5 cm", author: "Donny Dhirgantoro",
    category: "Novel", subcategory: "Inspiratif",
    publisher: "Grasindo", year: 2023, isbn: "978-979-759-151-9", pages: 381,
    price: 115000, discountPrice: 97750, stock: 33, soldCount: 3110, addedDate: "2026-10-26",
    image: "assets/books-2/5 cm.jpg", isFeatured: false, isRecommended: false, isBestSeller: true, isNewArrival: false, isPromo: true, isPreOrder: false,
    description: "Petualangan lima sahabat mendaki puncak Mahameru yang merayakan persahabatan, cinta, dan kecintaan pada tanah air Indonesia."
  },
  {
    id: 68, title: "Dilan: Dia adalah Dilanku Tahun 1990", author: "Pidi Baiq",
    category: "Novel", subcategory: "Romansa & Kehidupan",
    publisher: "Pastel Books", year: 2022, isbn: "978-602-7870-41-3", pages: 332,
    price: 89000, discountPrice: null, stock: 35, soldCount: 3420, addedDate: "2026-09-28",
    image: "assets/books-3/Dilan-Dia-adalah-Dilanku-Tahun-1990.jpg", isFeatured: false, isRecommended: false, isBestSeller: true, isNewArrival: false, isPromo: false, isPreOrder: false,
    description: "Kisah cinta remaja Bandung tahun 1990 antara Milea dan Dilan yang jenaka, puitis, dan penuh nostalgia masa SMA."
  },
  {
    id: 69, title: "Pulang-Pergi", author: "Tere Liye",
    category: "Novel", subcategory: "Fantasi & Petualangan",
    publisher: "Sabak Grip", year: 2023, isbn: "978-623-95545-2-1", pages: 417,
    price: 99000, discountPrice: null, stock: 26, soldCount: 2450, addedDate: "2026-11-13",
    image: "assets/books-5/pulang-pergi.jpg", isFeatured: false, isRecommended: false, isBestSeller: false, isNewArrival: true, isPromo: false, isPreOrder: false,
    description: "Kelanjutan aksi Bujang di dunia shadow economy yang mempertemukan strategi tajam, persaudaraan, dan pertarungan lintas benua."
  },
  {
    id: 70, title: "The Midnight Library", author: "Matt Haig",
    category: "Novel", subcategory: "Misteri & Hangat",
    publisher: "Gramedia Pustaka Utama", year: 2024, isbn: "978-602-06-5321-1", pages: 368,
    price: 118000, discountPrice: 100300, stock: 22, soldCount: 2610, addedDate: "2026-11-24",
    image: "assets/books-1/The-Midnight-Library.jpg", isFeatured: true, isRecommended: true, isBestSeller: false, isNewArrival: true, isPromo: true, isPreOrder: false,
    description: "Di antara hidup dan mati terdapat perpustakaan ajaib tempat Nora Seed mencoba berbagai kemungkinan jalan hidup yang pernah ia sesali."
  },
  {
    id: 7, title: "Atomic Habits", author: "James Clear",
    category: "Pengembangan Diri", subcategory: "Kebiasaan & Produktivitas",
    publisher: "Gramedia Pustaka Utama", year: 2023, isbn: "978-602-06-3317-6", pages: 352,
    price: 108000, discountPrice: 86400, stock: 54, soldCount: 5190, addedDate: "2026-10-05",
    image: "assets/books-2/Atomic-Habits.jpg", isFeatured: true, isRecommended: true, isBestSeller: true, isNewArrival: false, isPromo: true, isPreOrder: false,
    description: "Metode praktis membangun kebiasaan baik lewat perbaikan 1% setiap hari, sistem cue-craving-response-reward, serta penghapusan kebiasaan buruk."
  },
  {
    id: 8, title: "Filosofi Teras", author: "Henry Manampiring",
    category: "Pengembangan Diri", subcategory: "Filosofi Hidup",
    publisher: "Penerbit Buku Kompas", year: 2024, isbn: "978-602-412-518-9", pages: 346,
    price: 98000, discountPrice: 83300, stock: 46, soldCount: 4410, addedDate: "2026-11-08",
    image: "assets/books-3/filosofi-teras.jpg", isFeatured: true, isRecommended: true, isBestSeller: true, isNewArrival: false, isPromo: true, isPreOrder: false,
    description: "Pengenalan filsafat Stoikisme Yunani-Romawi kuno dalam bahasa santai untuk mengatasi overthinking, kecemasan, dan emosi negatif masa kini."
  },
  {
    id: 9, title: "Bicara Itu Ada Seninya", author: "Oh Su Hyang",
    category: "Pengembangan Diri", subcategory: "Komunikasi",
    publisher: "Bhuana Ilmu Populer", year: 2023, isbn: "978-602-455-392-0", pages: 238,
    price: 88000, discountPrice: null, stock: 33, soldCount: 2740, addedDate: "2026-11-18",
    image: "assets/books-2/bicara-itu-ada-seninya.jpg", isFeatured: false, isRecommended: false, isBestSeller: false, isNewArrival: true, isPromo: false, isPreOrder: false,
    description: "Rahasia komunikasi efektif untuk memengaruhi lawan bicara, berbicara percaya diri di depan publik, dan membangun relasi hangat."
  },
  {
    id: 41, title: "The Subtle Art of Not Giving a F*ck", author: "Mark Manson",
    category: "Pengembangan Diri", subcategory: "Filosofi Hidup",
    publisher: "Gramedia Widiasarana Indonesia", year: 2023, isbn: "978-602-452-698-6", pages: 246,
    price: 89000, discountPrice: 75650, stock: 44, soldCount: 4620, addedDate: "2026-10-29",
    image: "assets/books-1/The-subtle-art-of-not-giving-a-fck.jpg", isFeatured: true, isRecommended: true, isBestSeller: true, isNewArrival: false, isPromo: true, isPreOrder: false,
    description: "Pendekatan jujur dan segar untuk memilih hal-hal yang benar-benar penting dalam hidup agar tidak habis energi oleh kecemasan sepele."
  },
  {
    id: 42, title: "You Do You", author: "Fellexandro Ruby",
    category: "Pengembangan Diri", subcategory: "Kebiasaan & Produktivitas",
    publisher: "Gramedia Pustaka Utama", year: 2024, isbn: "978-602-06-4910-8", pages: 252,
    price: 128000, discountPrice: null, stock: 30, soldCount: 2940, addedDate: "2026-11-21",
    image: "assets/books-1/you-do-you.jpg", isFeatured: false, isRecommended: true, isBestSeller: true, isNewArrival: true, isPromo: false, isPreOrder: false,
    description: "Panduan menemukan ikigai, merancang karier bermakna, serta bereksperimen dengan potensi diri bagi generasi muda Indonesia."
  },
  {
    id: 71, title: "The 7 Habits of Highly Effective People", author: "Stephen R. Covey",
    category: "Pengembangan Diri", subcategory: "Kebiasaan & Produktivitas",
    publisher: "Dunamis Publishing", year: 2022, isbn: "978-979-1079-54-9", pages: 480,
    price: 135000, discountPrice: null, stock: 22, soldCount: 2340, addedDate: "2026-10-12",
    image: "assets/books-1/The-7-Habits-of-Highly-Effective-People.jpg", isFeatured: false, isRecommended: true, isBestSeller: true, isNewArrival: false, isPromo: false, isPreOrder: false,
    description: "Tujuh kebiasaan manusia efektif untuk membangun kepemimpinan pribadi, manajemen prioritas, dan sinergi dalam tim."
  },
  {
    id: 72, title: "How to Win Friends and Influence People", author: "Dale Carnegie",
    category: "Pengembangan Diri", subcategory: "Komunikasi",
    publisher: "Gramedia Pustaka Utama", year: 2023, isbn: "978-602-06-3120-2", pages: 312,
    price: 85000, discountPrice: 72250, stock: 39, soldCount: 3180, addedDate: "2026-10-15",
    image: "assets/books-3/How-to-Win-Friends-and-Influence-People.jpg", isFeatured: false, isRecommended: true, isBestSeller: true, isNewArrival: false, isPromo: true, isPreOrder: false,
    description: "Prinsip klasik membina relasi tulus, menjadi pendengar yang baik, dan berkomunikasi secara persuasif di dunia kerja maupun sosial."
  },
  {
    id: 73, title: "Deep Work", author: "Cal Newport",
    category: "Pengembangan Diri", subcategory: "Kebiasaan & Produktivitas",
    publisher: "Gramedia Pustaka Utama", year: 2024, isbn: "978-602-06-5501-7", pages: 304,
    price: 110000, discountPrice: null, stock: 26, soldCount: 2050, addedDate: "2026-11-20",
    image: "assets/books-3/deep-work.jpg", isFeatured: false, isRecommended: true, isBestSeller: false, isNewArrival: true, isPromo: false, isPreOrder: false,
    description: "Strategi melatih fokus mendalam tanpa gangguan notifikasi agar mampu menghasilkan karya bernilai tinggi lebih cepat."
  },
  {
    id: 74, title: "The Power of Now", author: "Eckhart Tolle",
    category: "Pengembangan Diri", subcategory: "Filosofi Hidup",
    publisher: "Gramedia Pustaka Utama", year: 2023, isbn: "978-602-03-8891-5", pages: 272,
    price: 105000, discountPrice: null, stock: 20, soldCount: 1890, addedDate: "2026-10-21",
    image: "assets/books-1/the-power-of-now.jpg", isFeatured: false, isRecommended: false, isBestSeller: false, isNewArrival: false, isPromo: false, isPreOrder: false,
    description: "Panduan kesadaran penuh (mindfulness) untuk melepaskan beban penyesalan masa lalu dan kekhawatiran masa depan."
  },
  {
    id: 75, title: "Ikigai: The Japanese Secret to a Long and Happy Life", author: "Hector Garcia & Francesc Miralles",
    category: "Pengembangan Diri", subcategory: "Filosofi Hidup",
    publisher: "Renebook", year: 2023, isbn: "978-623-6083-12-3", pages: 240,
    price: 88000, discountPrice: 74800, stock: 34, soldCount: 2810, addedDate: "2026-11-05",
    image: "assets/books-3/Ikigai-The-Japanese-Secret-to-a-Long-and-Happy-Life.jpg", isFeatured: false, isRecommended: true, isBestSeller: true, isNewArrival: false, isPromo: true, isPreOrder: false,
    description: "Menemukan alasan bangun di pagi hari dari kebiasaan penduduk Okinawa agar hidup lebih bermakna, sehat, dan berumur panjang."
  },
  {
    id: 10, title: "The Psychology of Money", author: "Morgan Housel",
    category: "Bisnis & Ekonomi", subcategory: "Keuangan Pribadi",
    publisher: "Penerbit Baca", year: 2023, isbn: "978-602-6486-57-8", pages: 262,
    price: 95000, discountPrice: 80750, stock: 37, soldCount: 3890, addedDate: "2026-10-14",
    image: "assets/books-1/The-Psychology-of-Money.jpg", isFeatured: true, isRecommended: true, isBestSeller: true, isNewArrival: false, isPromo: true, isPreOrder: false,
    description: "19 cerita pendek mengenai bagaimana perilaku psikologis, ego, dan kesabaran jauh lebih menentukan kesuksesan finansial daripada rumus matematika."
  },
  {
    id: 11, title: "Rich Dad Poor Dad", author: "Robert T. Kiyosaki",
    category: "Bisnis & Ekonomi", subcategory: "Investasi",
    publisher: "Gramedia Pustaka Utama", year: 2022, isbn: "978-602-03-3317-5", pages: 344,
    price: 78000, discountPrice: null, stock: 28, soldCount: 3310, addedDate: "2026-09-20",
    image: "assets/books-5/rich-dad-poor-dad.jpg", isFeatured: false, isRecommended: false, isBestSeller: true, isNewArrival: false, isPromo: false, isPreOrder: false,
    description: "Pelajaran klasik mengenai perbedaan aset dan liabilitas, cara uang bekerja untuk Anda, serta literasi keuangan yang jarang diajarkan di sekolah."
  },
  {
    id: 12, title: "Think and Grow Rich", author: "Napoleon Hill",
    category: "Bisnis & Ekonomi", subcategory: "Kewirausahaan",
    publisher: "Gramedia Pustaka Utama", year: 2024, isbn: "978-602-06-4410-3", pages: 368,
    price: 92000, discountPrice: 78200, stock: 21, soldCount: 1640, addedDate: "2026-11-24",
    image: "assets/books-1/Think-and-Grow-Rich.jpg", isFeatured: false, isRecommended: true, isBestSeller: false, isNewArrival: true, isPromo: true, isPreOrder: false,
    description: "Hasil wawancara puluhan tokoh sukses abad ke-20 yang dirangkum menjadi 13 prinsip ketekunan, perencanaan terorganisir, dan keberhasilan bisnis."
  },
  {
    id: 43, title: "The Intelligent Investor", author: "Benjamin Graham",
    category: "Bisnis & Ekonomi", subcategory: "Investasi",
    publisher: "Penerbit Baca", year: 2023, isbn: "978-602-6486-99-8", pages: 640,
    price: 185000, discountPrice: 157250, stock: 18, soldCount: 2350, addedDate: "2026-10-11",
    image: "assets/books-1/The-Intelligent-Investor.jpg", isFeatured: false, isRecommended: true, isBestSeller: true, isNewArrival: false, isPromo: true, isPreOrder: false,
    description: "Kitab klasik value investing karya mentor Warren Buffett tentang manajemen risiko, margin of safety, dan psikologi pasar saham."
  },
  {
    id: 44, title: "Zero to One", author: "Peter Thiel & Blake Masters",
    category: "Bisnis & Ekonomi", subcategory: "Kewirausahaan",
    publisher: "Gramedia Pustaka Utama", year: 2023, isbn: "978-602-03-1988-9", pages: 232,
    price: 98000, discountPrice: null, stock: 27, soldCount: 2180, addedDate: "2026-11-14",
    image: "assets/books-1/zero-to-one.jpg", isFeatured: false, isRecommended: false, isBestSeller: false, isNewArrival: true, isPromo: false, isPreOrder: false,
    description: "Catatan kuliah startup legendaris mengenai cara menciptakan inovasi baru dari nol dan membangun bisnis teknologi yang bertahan lama."
  },
  {
    id: 76, title: "The Lean Startup", author: "Eric Ries",
    category: "Bisnis & Ekonomi", subcategory: "Kewirausahaan",
    publisher: "Bentang Pustaka", year: 2023, isbn: "978-602-291-440-2", pages: 344,
    price: 120000, discountPrice: null, stock: 24, soldCount: 1920, addedDate: "2026-10-18",
    image: "assets/books-1/The-Lean-Startup.jpg", isFeatured: false, isRecommended: true, isBestSeller: false, isNewArrival: false, isPromo: false, isPreOrder: false,
    description: "Metodologi membangun produk dengan siklus Build-Measure-Learn serta validasi pasar cepat menggunakan Minimum Viable Product."
  },
  {
    id: 77, title: "Start with Why", author: "Simon Sinek",
    category: "Bisnis & Ekonomi", subcategory: "Kewirausahaan",
    publisher: "Gramedia Pustaka Utama", year: 2023, isbn: "978-602-06-2141-8", pages: 272,
    price: 112000, discountPrice: 95200, stock: 29, soldCount: 2510, addedDate: "2026-11-02",
    image: "assets/books-1/Start-with-Why.jpg", isFeatured: false, isRecommended: true, isBestSeller: true, isNewArrival: false, isPromo: true, isPreOrder: false,
    description: "Konsep Golden Circle untuk menjelaskan bagaimana pemimpin dan merek besar menginspirasi loyalitas pelanggan melalui tujuan utama."
  },
  {
    id: 78, title: "Good to Great", author: "Jim Collins",
    category: "Bisnis & Ekonomi", subcategory: "Kewirausahaan",
    publisher: "Gramedia Pustaka Utama", year: 2022, isbn: "978-602-03-7712-4", pages: 360,
    price: 138000, discountPrice: null, stock: 15, soldCount: 1480, addedDate: "2026-09-24",
    image: "assets/books-3/Good-to-Great.jpg", isFeatured: false, isRecommended: false, isBestSeller: false, isNewArrival: false, isPromo: false, isPreOrder: false,
    description: "Riset lima tahun tentang faktor kepemimpinan level 5 dan budaya disiplin yang membuat perusahaan biasa melompat menjadi unggul."
  },
  {
    id: 79, title: "100 Wasiat Bisnis Bob Sadino", author: "Bob Sadino",
    category: "Bisnis & Ekonomi", subcategory: "Kewirausahaan",
    publisher: "Elex Media Komputindo", year: 2022, isbn: "978-602-02-8812-3", pages: 210,
    price: 72000, discountPrice: null, stock: 31, soldCount: 2290, addedDate: "2026-10-08",
    image: "assets/books-2/100-Wasiat-Bisnis-Bob-Sadino.jpg", isFeatured: false, isRecommended: false, isBestSeller: false, isNewArrival: false, isPromo: false, isPreOrder: false,
    description: "Kumpulan prinsip praktis berwirausaha ala Bob Sadino tentang keberanian memulai, mental pantang menyerah, dan melayani pelanggan."
  },
  {
    id: 80, title: "Smart Investing for Beginners", author: "Ellen May",
    category: "Bisnis & Ekonomi", subcategory: "Investasi",
    publisher: "Gramedia Pustaka Utama", year: 2024, isbn: "978-602-06-6044-8", pages: 248,
    price: 98000, discountPrice: null, stock: 26, soldCount: 1760, addedDate: "2026-11-25",
    image: "assets/books-1/Smart-Investing-for-Beginners.jpg", isFeatured: false, isRecommended: true, isBestSeller: false, isNewArrival: true, isPromo: false, isPreOrder: false,
    description: "Panduan pemula memahami saham, reksa dana, obligasi, dan cara menyusun portofolio investasi jangka panjang di pasar modal Indonesia."
  },
  {
    id: 13, title: "English Grammar in Use", author: "Raymond Murphy",
    category: "Pendidikan & Referensi", subcategory: "Bahasa & Tata Bahasa",
    publisher: "Erlangga", year: 2023, isbn: "978-110-8457-65-1", pages: 380,
    price: 165000, discountPrice: 148500, stock: 18, soldCount: 1920, addedDate: "2026-10-08",
    image: "assets/books-3/English-Grammar-in-Use.jpg", isFeatured: false, isRecommended: true, isBestSeller: true, isNewArrival: false, isPromo: true, isPreOrder: false,
    description: "Buku referensi tata bahasa Inggris paling tepercaya untuk pelajar menengah hingga mahasiswa dengan penjelasan ringkas dan latihan mandiri."
  },
  {
    id: 14, title: "Panduan Lengkap PUEBI & EYD V", author: "Tim Redaksi Gramedia",
    category: "Pendidikan & Referensi", subcategory: "Penulisan Akademik",
    publisher: "Grasindo", year: 2025, isbn: "978-602-05-2891-4", pages: 216,
    price: 68000, discountPrice: null, stock: 34, soldCount: 1120, addedDate: "2026-11-26",
    image: "assets/books-4/Panduan-Lengkap-PUEBI-dan-EYD-V.jpg", isFeatured: false, isRecommended: false, isBestSeller: false, isNewArrival: true, isPromo: false, isPreOrder: false,
    description: "Acuan praktis ejaan bahasa Indonesia yang disempurnakan edisi kelima untuk penyusunan skripsi, karya ilmiah, dan naskah profesional."
  },
  {
    id: 15, title: "Metode Penelitian Kuantitatif & Kualitatif", author: "Prof. Dr. Sugiyono",
    category: "Pendidikan & Referensi", subcategory: "Metodologi Riset",
    publisher: "Alfabeta", year: 2023, isbn: "978-602-289-533-6", pages: 436,
    price: 125000, discountPrice: null, stock: 26, soldCount: 2450, addedDate: "2026-10-02",
    image: "assets/books-4/Metode-Penelitian-Kuantitatif-dan-Kualitatif.jpg", isFeatured: false, isRecommended: false, isBestSeller: true, isNewArrival: false, isPromo: false, isPreOrder: false,
    description: "Panduan standar mahasiswa tingkat akhir dalam merancang penelitian kuantitatif, kualitatif, serta metode kombinasi (R&D)."
  },
  {
    id: 45, title: "Kamus Besar Bahasa Indonesia (KBBI) Edisi Kelima", author: "Badan Pengembangan dan Pembinaan Bahasa",
    category: "Pendidikan & Referensi", subcategory: "Bahasa & Tata Bahasa",
    publisher: "Balai Pustaka", year: 2023, isbn: "978-602-260-156-2", pages: 1450,
    price: 195000, discountPrice: 165750, stock: 12, soldCount: 1840, addedDate: "2026-10-06",
    image: "assets/books-4/kbbi-edisi-lima.jpg", isFeatured: false, isRecommended: true, isBestSeller: false, isNewArrival: false, isPromo: true, isPreOrder: false,
    description: "Kamus resmi bahasa Indonesia terlengkap berisi lebih dari 110.000 lema untuk pelajar, mahasiswa, penulis, editor, dan pendidik."
  },
  {
    id: 81, title: "Oxford Learner's Pocket Dictionary", author: "Oxford University Press",
    category: "Pendidikan & Referensi", subcategory: "Bahasa & Tata Bahasa",
    publisher: "Erlangga", year: 2023, isbn: "978-019-4398-72-5", pages: 528,
    price: 115000, discountPrice: null, stock: 25, soldCount: 1680, addedDate: "2026-10-13",
    image: "assets/books-4/Oxford-Learner's-Pocket-Dictionary.jpg", isFeatured: false, isRecommended: false, isBestSeller: false, isNewArrival: false, isPromo: false, isPreOrder: false,
    description: "Kamus saku bahasa Inggris praktis dengan pelafalan fonetik internasional, contoh kalimat, dan sinonim kata yang ringkas."
  },
  {
    id: 82, title: "Statistika untuk Penelitian", author: "Prof. Dr. Sugiyono",
    category: "Pendidikan & Referensi", subcategory: "Metodologi Riset",
    publisher: "Alfabeta", year: 2023, isbn: "978-602-289-410-0", pages: 390,
    price: 118000, discountPrice: null, stock: 22, soldCount: 1940, addedDate: "2026-10-17",
    image: "assets/books-1/Statistika-untuk-Penelitian.jpg", isFeatured: false, isRecommended: false, isBestSeller: false, isNewArrival: false, isPromo: false, isPreOrder: false,
    description: "Pembahasan lengkap uji validitas, reliabilitas, korelasi, regresi, dan analisis varians untuk penelitian pendidikan dan sosial."
  },
  {
    id: 85, title: "Atlas Indonesia & Dunia Edisi Terbaru", author: "Tim Redaksi Gramedia",
    category: "Pendidikan & Referensi", subcategory: "Penulisan Akademik",
    publisher: "Grasindo", year: 2024, isbn: "978-602-05-2998-0", pages: 168,
    price: 125000, discountPrice: null, stock: 19, soldCount: 1380, addedDate: "2026-11-10",
    image: "assets/books-2/Atlas-Indonesia-dan-Dunia-Edisi-Terbaru.jpg", isFeatured: false, isRecommended: false, isBestSeller: false, isNewArrival: false, isPromo: false, isPreOrder: false,
    description: "Peta tematik 38 provinsi di Indonesia, batas wilayah geografis dunia, bendera negara, serta data demografi terkini."
  },
  {
    id: 16, title: "La Tahzan: Jangan Bersedih", author: "Dr. Aidh Al-Qarni",
    category: "Agama & Spiritualitas", subcategory: "Motivasi Islami",
    publisher: "Qisthi Press", year: 2023, isbn: "978-979-3715-01-8", pages: 572,
    price: 118000, discountPrice: 99900, stock: 22, soldCount: 2780, addedDate: "2026-10-20",
    image: "assets/books-4/La-Tahzan-Jangan-Bersedih.jpg", isFeatured: false, isRecommended: true, isBestSeller: true, isNewArrival: false, isPromo: true, isPreOrder: false,
    description: "Kumpulan renungan spiritual yang mengajak pembaca melepas kegelisahan, menumbuhkan optimisme, dan berprasangka baik kepada Sang Pencipta."
  },
  {
    id: 18, title: "Tuhan Ada di Hatimu", author: "Husein Ja'far Al-Hadar",
    category: "Agama & Spiritualitas", subcategory: "Kajian Spiritual",
    publisher: "Noura Books", year: 2024, isbn: "978-623-242-151-6", pages: 232,
    price: 79000, discountPrice: 67150, stock: 40, soldCount: 2150, addedDate: "2026-11-10",
    image: "assets/books-1/Tuhan-Ada-di-Hatimu.jpg", isFeatured: false, isRecommended: true, isBestSeller: false, isNewArrival: false, isPromo: true, isPreOrder: false,
    description: "Pendekatan dialogis penuh cinta bagi generasi muda untuk memahami nilai toleransi, kemanusiaan, dan kedekatan spiritual."
  },
  {
    id: 47, title: "Sejarah Nabi Muhammad SAW (Ar-Rahiq Al-Makhtum)", author: "Syaikh Shafiyyurrahman Al-Mubarakfuri",
    category: "Agama & Spiritualitas", subcategory: "Kajian Spiritual",
    publisher: "Ummul Qura", year: 2023, isbn: "978-602-7637-04-7", pages: 864,
    price: 145000, discountPrice: 123250, stock: 20, soldCount: 2620, addedDate: "2026-10-25",
    image: "assets/books-5/Sejarah-Nabi-Muhammad-SAW-(Ar-Rahiq Al-Makhtum).jpg", isFeatured: false, isRecommended: true, isBestSeller: true, isNewArrival: false, isPromo: true, isPreOrder: false,
    description: "Kitab sirah nabawiyah pemenang penghargaan internasional yang memaparkan perjalanan dakwah dan teladan akhlak Rasulullah SAW secara komprehensif."
  },
  {
    id: 89, title: "Berani Berhijrah: Menata Hati di Era Modern", author: "Aldilla Dharma",
    category: "Agama & Spiritualitas", subcategory: "Motivasi Islami",
    publisher: "Wahyu Qolbu", year: 2023, isbn: "978-602-6358-44-8", pages: 208,
    price: 75000, discountPrice: null, stock: 31, soldCount: 1520, addedDate: "2026-10-04",
    image: "assets/books-2/Berani-Berhijrah-Menata-Hati-di-Era-Modern.jpg", isFeatured: false, isRecommended: false, isBestSeller: false, isNewArrival: false, isPromo: false, isPreOrder: false,
    description: "Kisah inspiratif perjalanan memperbaiki diri secara bertahap dengan pendekatan santun dan relevan bagi anak muda."
  },
  {
    id: 19, title: "Sapiens: A Brief History of Humankind", author: "Yuval Noah Harari",
    category: "Sejarah & Biografi", subcategory: "Sejarah Dunia",
    publisher: "Kepustakaan Populer Gramedia", year: 2023, isbn: "978-602-424-416-3", pages: 525,
    price: 150000, discountPrice: 127500, stock: 30, soldCount: 3420, addedDate: "2026-10-12",
    image: "assets/books-5/Sapiens-A-Brief-History-of-Humankind.jpg", isFeatured: true, isRecommended: true, isBestSeller: true, isNewArrival: false, isPromo: true, isPreOrder: false,
    description: "Perjalanan epik spesies Homo sapiens dari era pemburu-pengumpul, revolusi pertanian, hingga era teknologi dan kecerdasan buatan."
  },
  {
    id: 20, title: "Habibie & Ainun", author: "Bacharuddin Jusuf Habibie",
    category: "Sejarah & Biografi", subcategory: "Biografi Tokoh",
    publisher: "THC Mandiri", year: 2022, isbn: "978-979-1255-13-4", pages: 325,
    price: 110000, discountPrice: null, stock: 16, soldCount: 2040, addedDate: "2026-09-18",
    image: "assets/books-3/Habibie-Ainun.jpg", isFeatured: false, isRecommended: false, isBestSeller: false, isNewArrival: false, isPromo: false, isPreOrder: false,
    description: "Memoar penuh ketulusan mengenai kesetiaan cinta, pengabdian ilmu pengetahuan, dan perjalanan hidup Presiden RI ke-3 bersama Ibu Ainun."
  },
  {
    id: 49, title: "Soekarno: Biografi Singkat 1901–1970", author: "Taufik Adi Susilo",
    category: "Sejarah & Biografi", subcategory: "Biografi Tokoh",
    publisher: "Garasi", year: 2023, isbn: "978-979-25-4499-2", pages: 224,
    price: 82000, discountPrice: 69700, stock: 27, soldCount: 1620, addedDate: "2026-10-30",
    image: "assets/books-5/soekarno.jpg", isFeatured: false, isRecommended: false, isBestSeller: false, isNewArrival: false, isPromo: true, isPreOrder: false,
    description: "Potret perjalanan hidup Proklamator Kemerdekaan RI dari masa muda di Surabaya, pengasingan di Ende, hingga pidato bersejarah di panggung dunia."
  },
  {
    id: 50, title: "Sejarah Nusantara yang Disembunyikan", author: "Fatimah Purwoko",
    category: "Sejarah & Biografi", subcategory: "Sejarah Nusantara",
    publisher: "Anak Hebat Indonesia", year: 2024, isbn: "978-623-244-882-7", pages: 340,
    price: 96000, discountPrice: null, stock: 24, soldCount: 1410, addedDate: "2026-11-23",
    image: "assets/books-5/Sejarah-Nusantara-yang-Disembunyikan.jpg", isFeatured: false, isRecommended: true, isBestSeller: false, isNewArrival: true, isPromo: false, isPreOrder: false,
    description: "Mengulas jaringan maritim kerajaan kuno, jalur rempah Nusantara, serta arsip sejarah yang jarang tersentuh buku teks."
  },
  {
    id: 94, title: "Homo Deus: A Brief History of Tomorrow", author: "Yuval Noah Harari",
    category: "Sejarah & Biografi", subcategory: "Sejarah Dunia",
    publisher: "Kepustakaan Populer Gramedia", year: 2024, isbn: "978-602-424-888-8", pages: 484,
    price: 155000, discountPrice: null, stock: 22, soldCount: 2430, addedDate: "2026-11-18",
    image: "assets/books-3/Homo-Deus-A-Brief-History-of-Tomorrow.jpg", isFeatured: false, isRecommended: true, isBestSeller: true, isNewArrival: true, isPromo: false, isPreOrder: false,
    description: "Kelanjutan buku Sapiens yang mengeksplorasi agenda manusia abad ke-21 mengejar keabadian, kebahagiaan, dan algoritma dataisme."
  },
  {
    id: 22, title: "One Piece Vol. 105", author: "Eiichiro Oda",
    category: "Komik & Manga", subcategory: "Shonen",
    publisher: "Elex Media Komputindo", year: 2024, isbn: "978-623-00-5190-2", pages: 208,
    price: 45000, discountPrice: null, stock: 60, soldCount: 3980, addedDate: "2026-11-27",
    image: "assets/books-4/One-Piece-Vol-105.jpg", isFeatured: false, isRecommended: true, isBestSeller: true, isNewArrival: true, isPromo: false, isPreOrder: false,
    description: "Luffy resmi menyandang gelar Kaisar Laut dan petualangan kru Topi Jerami berlanjut menuju Pulau Masa Depan Egghead."
  },
  {
    id: 24, title: "Spy x Family Vol. 12", author: "Tatsuya Endo",
    category: "Komik & Manga", subcategory: "Komedi & Keluarga",
    publisher: "Elex Media Komputindo", year: 2025, isbn: "978-623-00-5440-8", pages: 200,
    price: 48000, discountPrice: null, stock: 42, soldCount: 2410, addedDate: "2026-11-29",
    image: "assets/books-5/Spy-x-Family-Vol-12.jpg", isFeatured: false, isRecommended: true, isBestSeller: false, isNewArrival: true, isPromo: false, isPreOrder: false,
    description: "Keseruan keluarga palsu Forger—agen rahasia Twilight, pembunuh bayaran Yor, dan si telepat Anya—dalam misi terbaru."
  },
  {
    id: 51, title: "Jujutsu Kaisen Vol. 20", author: "Gege Akutami",
    category: "Komik & Manga", subcategory: "Action Fantasy",
    publisher: "Elex Media Komputindo", year: 2025, isbn: "978-623-00-5612-9", pages: 192,
    price: 48000, discountPrice: null, stock: 55, soldCount: 3180, addedDate: "2026-11-29",
    image: "assets/books-3/Jujutsu-Kaisen-Vol-20.jpg", isFeatured: false, isRecommended: true, isBestSeller: true, isNewArrival: true, isPromo: false, isPreOrder: false,
    description: "Pertarungan sengit di Koloni Sendai dalam Culling Game antara Yuta Okkotsu melawan para penyihir jujutsu kuno."
  },
  {
    id: 52, title: "Detektif Conan Vol. 103", author: "Gosho Aoyama",
    category: "Komik & Manga", subcategory: "Misteri & Detektif",
    publisher: "Elex Media Komputindo", year: 2024, isbn: "978-623-00-5318-0", pages: 188,
    price: 45000, discountPrice: 38250, stock: 42, soldCount: 2590, addedDate: "2026-11-06",
    image: "assets/books-3/Detektif-Conan-Vol-103.jpg", isFeatured: false, isRecommended: false, isBestSeller: false, isNewArrival: false, isPromo: true, isPreOrder: false,
    description: "Kasus penculikan rumit dan petunjuk baru mengenai identitas anggota Organisasi Hitam yang mulai terkuak."
  },
  {
    id: 97, title: "Attack on Titan Vol. 34", author: "Hajime Isayama",
    category: "Komik & Manga", subcategory: "Action Fantasy",
    publisher: "Level Comics", year: 2023, isbn: "978-623-00-3580-7", pages: 248,
    price: 52000, discountPrice: null, stock: 31, soldCount: 2770, addedDate: "2026-10-19",
    image: "assets/books-2/Attack-on-Titan-Vol-34.jpg", isFeatured: false, isRecommended: true, isBestSeller: true, isNewArrival: false, isPromo: false, isPreOrder: false,
    description: "Konklusi epik pertempuran terakhir Survey Corps menghentikan Rumbling dan menentukan nasib umat manusia."
  },
  {
    id: 98, title: "Haikyu!! Vol. 45", author: "Haruichi Furudate",
    category: "Komik & Manga", subcategory: "Shonen",
    publisher: "m&c!", year: 2024, isbn: "978-623-03-0911-4", pages: 208,
    price: 48000, discountPrice: null, stock: 34, soldCount: 2110, addedDate: "2026-11-12",
    image: "assets/books-3/Haikyu!!-Vol-45.jpg", isFeatured: false, isRecommended: false, isBestSeller: false, isNewArrival: true, isPromo: false, isPreOrder: false,
    description: "Puncak duel penuh sportivitas antara Hinata Shoyo dan Kageyama Tobio di panggung liga voli profesional."
  },
  {
    id: 99, title: "Doraemon Petualangan: Negeri Awan", author: "Fujiko F. Fujio",
    category: "Komik & Manga", subcategory: "Komedi & Keluarga",
    publisher: "Elex Media Komputindo", year: 2023, isbn: "978-602-04-8123-4", pages: 192,
    price: 45000, discountPrice: 38250, stock: 40, soldCount: 1980, addedDate: "2026-10-23",
    image: "assets/books-3/Doraemon-Petualangan-Negeri-Awan.jpg", isFeatured: false, isRecommended: false, isBestSeller: false, isNewArrival: false, isPromo: true, isPreOrder: false,
    description: "Petualangan Nobita dan Doraemon membangun kerajaan di atas awan yang membawa pesan pelestarian lingkungan alam."
  },
  {
    id: 100, title: "Si Juki: Lika-Liku Anak Kos", author: "Faza Meonk",
    category: "Komik & Manga", subcategory: "Komedi & Keluarga",
    publisher: "Bukune", year: 2024, isbn: "978-602-220-340-7", pages: 144,
    price: 65000, discountPrice: null, stock: 28, soldCount: 1750, addedDate: "2026-11-15",
    image: "assets/books-1/Si-Juki-Lika-Liku-Anak-Kos.jpg", isFeatured: false, isRecommended: false, isBestSeller: false, isNewArrival: true, isPromo: false, isPreOrder: false,
    description: "Komik strip lokal penuh kelucuan satir tentang keseharian mahasiswa perantau di akhir bulan."
  },
  {
    id: 26, title: "Ensiklopedia Cilik: Eksplorasi Alam & Antariksa", author: "Tim Redaksi BIP",
    category: "Buku Anak", subcategory: "Ensiklopedia Cilik",
    publisher: "Bhuana Ilmu Populer", year: 2025, isbn: "978-623-04-1204-5", pages: 160,
    price: 115000, discountPrice: null, stock: 24, soldCount: 890, addedDate: "2026-11-25",
    image: "assets/books-3/Ensiklopedia-Antariksa.jpg", isFeatured: false, isRecommended: false, isBestSeller: false, isNewArrival: true, isPromo: false, isPreOrder: false,
    description: "Mengenal tata surya, gunung berapi, lautan, serta keunikan satwa dunia melalui infografis ramah anak."
  },
  {
    id: 53, title: "Seri Aktivitas Sains Anak: Eksperimen Seru di Rumah", author: "Tim Redaksi BIP",
    category: "Buku Anak", subcategory: "Aktivitas & Edukasi",
    publisher: "Bhuana Ilmu Populer", year: 2025, isbn: "978-623-04-1522-0", pages: 112,
    price: 68000, discountPrice: null, stock: 29, soldCount: 1180, addedDate: "2026-11-26",
    image: "assets/books-3/Eksperimen-sains-seru-di-rumah.jpg", isFeatured: false, isRecommended: true, isBestSeller: false, isNewArrival: true, isPromo: false, isPreOrder: false,
    description: "30 proyek sains aman untuk anak usia 6-12 tahun menggunakan bahan dapur untuk melatih rasa ingin tahu STEM."
  },
  {
    id: 103, title: "Komik KKPK: Sahabat Terbaik", author: "Dar! Mizan Kids",
    category: "Buku Anak", subcategory: "Aktivitas & Edukasi",
    publisher: "Mizan", year: 2023, isbn: "978-602-420-881-3", pages: 104,
    price: 49000, discountPrice: null, stock: 38, soldCount: 1580, addedDate: "2026-10-20",
    image: "assets/books-4/Komik-KKPK-Sahabat-Terbaik.jpg", isFeatured: false, isRecommended: false, isBestSeller: false, isNewArrival: false, isPromo: false, isPreOrder: false,
    description: "Kumpulan cerita komik karya penulis cilik tentang persahabatan di sekolah yang seru dan menginspirasi minat baca."
  },
  {
    id: 105, title: "Kisah 25 Nabi & Rasul untuk Anak Bergambar", author: "Tim Pustaka Anak",
    category: "Buku Anak", subcategory: "Cerita Rakyat",
    publisher: "Elex Media Komputindo", year: 2024, isbn: "978-623-00-5018-9", pages: 196,
    price: 110000, discountPrice: null, stock: 26, soldCount: 1860, addedDate: "2026-11-05",
    image: "assets/books-4/Kisah-25-Nabi-dan-Rasul-untuk-Anak-Bergambar.jpg", isFeatured: false, isRecommended: true, isBestSeller: false, isNewArrival: false, isPromo: false, isPreOrder: false,
    description: "Kisah keteladanan 25 Nabi dan Rasul yang disajikan dengan bahasa lembut dan ilustrasi ramah anak."
  },
  {
    id: 28, title: "Cosmos", author: "Carl Sagan",
    category: "Sains & Teknologi", subcategory: "Astronomi & Fisika",
    publisher: "Kepustakaan Populer Gramedia", year: 2023, isbn: "978-602-424-224-4", pages: 430,
    price: 140000, discountPrice: 119000, stock: 20, soldCount: 1870, addedDate: "2026-10-16",
    image: "assets/books-4/kosmos.jpg", isFeatured: true, isRecommended: true, isBestSeller: false, isNewArrival: false, isPromo: true, isPreOrder: false,
    description: "Karya klasik sains populer yang membawa pembaca menelusuri evolusi galaksi, sejarah astronomi, dan keajaiban alam semesta."
  },
  {
    id: 29, title: "Dasar Logika Pemrograman & AI Modern", author: "Abdul Kadir",
    category: "Sains & Teknologi", subcategory: "Pemrograman & AI",
    publisher: "Elex Media Komputindo", year: 2026, isbn: "978-623-00-5901-8", pages: 312,
    price: 118000, discountPrice: null, stock: 24, soldCount: 410, addedDate: "2026-12-01",
    image: "assets/books-2/Dasar-Logika-Pemrograman.jpg", isFeatured: false, isRecommended: true, isBestSeller: false, isNewArrival: true, isPromo: false, isPreOrder: false,
    description: "Panduan terstruktur mempelajari algoritma, struktur data Python, dan konsep dasar kecerdasan buatan untuk pemula hingga mahasiswa IT."
  },
  {
    id: 30, title: "A Brief History of Time", author: "Stephen Hawking",
    category: "Sains & Teknologi", subcategory: "Astronomi & Fisika",
    publisher: "Gramedia Pustaka Utama", year: 2022, isbn: "978-602-06-1888-3", pages: 256,
    price: 105000, discountPrice: null, stock: 23, soldCount: 2110, addedDate: "2026-09-29",
    image: "assets/books-5/A-Brief-History-of-Time.jpg", isFeatured: false, isRecommended: false, isBestSeller: false, isNewArrival: false, isPromo: false, isPreOrder: false,
    description: "Penjelasan memikat mengenai Big Bang, lubang hitam, teori relativitas, dan hakikat ruang-waktu tanpa rumus rumit."
  },
  {
    id: 55, title: "Clean Code: A Handbook of Agile Software Craftsmanship", author: "Robert C. Martin",
    category: "Sains & Teknologi", subcategory: "Pemrograman & AI",
    publisher: "Elex Media Komputindo", year: 2024, isbn: "978-623-00-4810-5", pages: 464,
    price: 155000, discountPrice: 131750, stock: 19, soldCount: 2290, addedDate: "2026-11-11",
    image: "assets/books-5/clean-code.jpg", isFeatured: true, isRecommended: true, isBestSeller: true, isNewArrival: false, isPromo: true, isPreOrder: false,
    description: "Prinsip penulisan kode bersih, penamaan fungsi yang bermakna, refactoring, serta praktik terbaik rekayasa perangkat lunak modern."
  },
  {
    id: 56, title: "The Selfish Gene", author: "Richard Dawkins",
    category: "Sains & Teknologi", subcategory: "Sains Populer",
    publisher: "Kepustakaan Populer Gramedia", year: 2023, isbn: "978-602-481-412-0", pages: 488,
    price: 135000, discountPrice: null, stock: 17, soldCount: 1470, addedDate: "2026-10-17",
    image: "assets/books-5/the-selfish-gene.jpg", isFeatured: false, isRecommended: false, isBestSeller: false, isNewArrival: false, isPromo: false, isPreOrder: false,
    description: "Karya sains populer revolusioner yang menjelaskan evolusi biologis dan perilaku makhluk hidup dari sudut pandang gen."
  },
  {
    id: 106, title: "Astrophysics for People in a Hurry", author: "Neil deGrasse Tyson",
    category: "Sains & Teknologi", subcategory: "Astronomi & Fisika",
    publisher: "Gramedia Pustaka Utama", year: 2023, isbn: "978-602-06-3019-9", pages: 210,
    price: 88000, discountPrice: null, stock: 28, soldCount: 1940, addedDate: "2026-10-25",
    image: "assets/books-5/Astrophysics-for-People-in-a-Hurry.jpg", isFeatured: false, isRecommended: true, isBestSeller: false, isNewArrival: false, isPromo: false, isPreOrder: false,
    description: "Ringkasan padat namun puitis mengenai materi gelap, hukum gravitasi, dan asal-usul unsur kimia di alam semesta."
  },
  {
    id: 109, title: "The Design of Everyday Things", author: "Don Norman",
    category: "Sains & Teknologi", subcategory: "Sains Populer",
    publisher: "Gramedia Pustaka Utama", year: 2024, isbn: "978-602-06-5780-6", pages: 368,
    price: 145000, discountPrice: null, stock: 18, soldCount: 2040, addedDate: "2026-11-22",
    image: "assets/books-1/The-Design-of-Everyday-Things.jpg", isFeatured: false, isRecommended: true, isBestSeller: true, isNewArrival: true, isPromo: false, isPreOrder: false,
    description: "Buku rujukan utama UI/UX designer dan engineer tentang psikologi desain, affordance, dan interaksi manusia-mesin."
  },
  {
    id: 31, title: "Steal Like an Artist", author: "Austin Kleon",
    category: "Seni & Kreativitas", subcategory: "Kreativitas Berkarya",
    publisher: "Kepustakaan Populer Gramedia", year: 2023, isbn: "978-602-481-118-1", pages: 160,
    price: 79000, discountPrice: 67150, stock: 36, soldCount: 2290, addedDate: "2026-10-24",
    image: "assets/books-1/Steal-Like-an-Artist.jpg", isFeatured: false, isRecommended: true, isBestSeller: false, isNewArrival: false, isPromo: true, isPreOrder: false,
    description: "10 prinsip sederhana untuk membuka keran kreativitas, mengumpulkan inspirasi secara jujur, dan menghasilkan karya orisinal di era digital."
  },
  {
    id: 57, title: "Show Your Work!", author: "Austin Kleon",
    category: "Seni & Kreativitas", subcategory: "Kreativitas Berkarya",
    publisher: "Kepustakaan Populer Gramedia", year: 2024, isbn: "978-602-481-208-9", pages: 215,
    price: 79000, discountPrice: 67150, stock: 34, soldCount: 2150, addedDate: "2026-11-17",
    image: "assets/books-1/Show-Your-Work!.jpg", isFeatured: false, isRecommended: true, isBestSeller: false, isNewArrival: true, isPromo: true, isPreOrder: false,
    description: "10 cara membagikan proses kreatif kepada audiens agar karya seni, tulisan, atau proyek digital Anda mudah ditemukan orang lain."
  },
  {
    id: 111, title: "Keep Going", author: "Austin Kleon",
    category: "Seni & Kreativitas", subcategory: "Kreativitas Berkarya",
    publisher: "Kepustakaan Populer Gramedia", year: 2024, isbn: "978-602-481-405-2", pages: 224,
    price: 79000, discountPrice: null, stock: 29, soldCount: 1640, addedDate: "2026-11-13",
    image: "assets/books-4/Keep-Going.jpg", isFeatured: false, isRecommended: true, isBestSeller: false, isNewArrival: true, isPromo: false, isPreOrder: false,
    description: "Cara menjaga konsistensi berkarya, merawat kesehatan mental kreator, dan tetap terinspirasi di masa penuh tekanan."
  },
  {
    id: 112, title: "Layout: Dasar & Penerapannya", author: "Surianto Rustan",
    category: "Seni & Kreativitas", subcategory: "Desain Grafis",
    publisher: "Gramedia Pustaka Utama", year: 2023, isbn: "978-979-22-4151-8", pages: 164,
    price: 142000, discountPrice: null, stock: 16, soldCount: 1380, addedDate: "2026-10-07",
    image: "assets/books-5/layout-dasar-dan-penerapannya.jpg", isFeatured: false, isRecommended: false, isBestSeller: false, isNewArrival: false, isPromo: false, isPreOrder: false,
    description: "Buku teks desain komunikasi visual mengenai proporsi, grid system, keseimbangan halaman, dan desain antarmuka cetak maupun web."
  },
  {
    id: 114, title: "Color and Light: A Guide for the Realist Painter", author: "James Gurney",
    category: "Seni & Kreativitas", subcategory: "Ilustrasi",
    publisher: "Grasindo", year: 2024, isbn: "978-602-05-3099-3", pages: 224,
    price: 155000, discountPrice: 131750, stock: 18, soldCount: 1510, addedDate: "2026-11-04",
    image: "assets/books-5/color-and-light.jpg", isFeatured: false, isRecommended: true, isBestSeller: false, isNewArrival: false, isPromo: true, isPreOrder: false,
    description: "Penjelasan ilmiah dan artistik tentang perilaku cahaya, bayangan, serta harmoni warna untuk ilustrator dan pelukis digital."
  },
  {
    id: 34, title: "Madilog: Materialisme, Dialektika, dan Logika", author: "Tan Malaka",
    category: "Politik & Sosial", subcategory: "Filsafat Sosial",
    publisher: "Penerbit Narasi", year: 2023, isbn: "978-979-168-421-7", pages: 560,
    price: 112000, discountPrice: null, stock: 21, soldCount: 1740, addedDate: "2026-10-15",
    image: "assets/books-5/madilog.jpg", isFeatured: false, isRecommended: false, isBestSeller: false, isNewArrival: false, isPromo: false, isPreOrder: false,
    description: "Karya pemikiran klasik pendiri bangsa Tan Malaka yang mengajak masyarakat berpikir rasional, ilmiah, dan terbebas dari takhayul."
  },
  {
    id: 35, title: "Why Nations Fail", author: "Daron Acemoglu & James A. Robinson",
    category: "Politik & Sosial", subcategory: "Ekonomi Politik",
    publisher: "Elex Media Komputindo", year: 2024, isbn: "978-602-04-3987-7", pages: 618,
    price: 165000, discountPrice: 140250, stock: 14, soldCount: 1690, addedDate: "2026-11-05",
    image: "assets/books-1/why-nations-fail.jpg", isFeatured: false, isRecommended: true, isBestSeller: false, isNewArrival: false, isPromo: true, isPreOrder: false,
    description: "Analisis peraih Nobel Ekonomi tentang mengapa institusi politik dan ekonomi inklusif menjadi penentu utama kemakmuran suatu bangsa."
  },
  {
    id: 36, title: "Buku (untuk) Orang Bingung", author: "Anies Rasyid Baswedan",
    category: "Politik & Sosial", subcategory: "Refleksi Kebangsaan",
    publisher: "Penerbit Mizan", year: 2026, isbn: "978-602-441-998-1", pages: 280,
    price: 159000, discountPrice: 127200, stock: 24, soldCount: 1950, addedDate: "2026-12-02",
    image: "assets/books-2/Buku-(untuk)-Orang-Bingung.jpg", isFeatured: true, isRecommended: true, isBestSeller: true, isNewArrival: true, isPromo: true, isPreOrder: false,
    description: "Buku reflektif yang mengajak pembaca menata arah berpikir, memahami kompleksitas sosial, dan merawat optimisme membangun Indonesia."
  },
  {
    id: 59, title: "21 Lessons for the 21st Century", author: "Yuval Noah Harari",
    category: "Politik & Sosial", subcategory: "Filsafat Sosial",
    publisher: "Pustaka Alvabet", year: 2024, isbn: "978-602-6577-49-8", pages: 448,
    price: 145000, discountPrice: 123250, stock: 23, soldCount: 2080, addedDate: "2026-11-09",
    image: "assets/books-2/21-Lessons-for-the-21st-Century.jpg", isFeatured: false, isRecommended: true, isBestSeller: false, isNewArrival: false, isPromo: true, isPreOrder: false,
    description: "Refleksi mendalam mengenai tantangan abad ke-21 mulai dari disrupsi AI, krisis iklim, disinformasi, hingga masa depan demokrasi."
  },
  {
    id: 116, title: "Animal Farm", author: "George Orwell",
    category: "Politik & Sosial", subcategory: "Filsafat Sosial",
    publisher: "Bentang Pustaka", year: 2023, isbn: "978-602-291-280-4", pages: 148,
    price: 69000, discountPrice: null, stock: 34, soldCount: 2840, addedDate: "2026-10-18",
    image: "assets/books-2/animal-farm.jpg", isFeatured: false, isRecommended: true, isBestSeller: true, isNewArrival: false, isPromo: false, isPreOrder: false,
    description: "Alegori politik klasik tentang revolusi hewan peternakan yang menyoroti bahaya pengkhianatan kekuasaan dan propaganda."
  },
  {
    id: 117, title: "1984", author: "George Orwell",
    category: "Politik & Sosial", subcategory: "Filsafat Sosial",
    publisher: "Gramedia Pustaka Utama", year: 2023, isbn: "978-602-06-4118-8", pages: 384,
    price: 98000, discountPrice: 83300, stock: 26, soldCount: 2610, addedDate: "2026-10-29",
    image: "assets/books-2/1984.jpg", isFeatured: false, isRecommended: true, isBestSeller: true, isNewArrival: false, isPromo: true, isPreOrder: false,
    description: "Novel distopia legendaris tentang pengawasan totaliter Big Brother, manipulasi bahasa, dan perlawanan kebebasan berpikir."
  },
  {
    id: 118, title: "Republik (Politeia)", author: "Plato",
    category: "Politik & Sosial", subcategory: "Filsafat Sosial",
    publisher: "Penerbit Narasi", year: 2023, isbn: "978-602-5792-11-3", pages: 480,
    price: 115000, discountPrice: null, stock: 19, soldCount: 1540, addedDate: "2026-10-06",
    image: "assets/books-5/republik.jpg", isFeatured: false, isRecommended: false, isBestSeller: false, isNewArrival: false, isPromo: false, isPreOrder: false,
    description: "Dialog filsafat paling berpengaruh karya Plato mengenai hakikat keadilan, pendidikan warga, dan bentuk negara ideal."
  },
  {
    id: 119, title: "Sosiologi Perubahan Sosial", author: "Prof. Soerjono Soekanto",
    category: "Politik & Sosial", subcategory: "Ekonomi Politik",
    publisher: "Rajawali Pers", year: 2024, isbn: "978-979-769-881-2", pages: 356,
    price: 108000, discountPrice: null, stock: 24, soldCount: 1410, addedDate: "2026-11-15",
    image: "assets/books-5/Sosiologi-Perubahan-Sosial.jpg", isFeatured: false, isRecommended: false, isBestSeller: false, isNewArrival: true, isPromo: false, isPreOrder: false,
    description: "Buku ajar sosiologi Indonesia mengenai dinamika masyarakat, modernisasi, stratifikasi sosial, dan dampak teknologi komunikasi."
  },
  {
    id: 120, title: "Masa Depan Kota & Transportasi Publik Indonesia", author: "Tim Riset Perkotaan",
    category: "Politik & Sosial", subcategory: "Refleksi Kebangsaan",
    publisher: "Penerbit Buku Kompas", year: 2026, isbn: "978-623-346-912-8", pages: 296,
    price: 125000, discountPrice: null, stock: 24, soldCount: 380, addedDate: "2026-12-02",
    image: "assets/books-4/menata-transportasi-untuk-masa-depan-kota.jpg", isFeatured: false, isRecommended: false, isBestSeller: false, isNewArrival: true, isPromo: false, isPreOrder: false,
    description: "Kajian kebijakan tata kota berkelanjutan, integrasi transportasi publik massal, dan ruang publik inklusif di kota besar Indonesia."
  },
  {
    id: 121, title: "Anak Semua Bangsa", author: "Pramoedya Ananta Toer",
    category: "Fiksi & Sastra", subcategory: "Klasik Nusantara",
    publisher: "Lentera Dipantara", year: 2022, isbn: "978-979-97312-4-1", pages: 539,
    price: 145000, discountPrice: null, stock: 20, soldCount: 1920, addedDate: "2026-10-12",
    image: "assets/books-5/anak-semua-bangsa.jpg", isFeatured: false, isRecommended: true, isBestSeller: false, isNewArrival: false, isPromo: false, isPreOrder: false,
    description: "Bagian kedua Tetralogi Buru yang mengisahkan kesadaran Minke tentang nasib bangsanya dan perlawanan melalui tulisan."
  },
  {
    id: 122, title: "Jejak Langkah", author: "Pramoedya Ananta Toer",
    category: "Fiksi & Sastra", subcategory: "Klasik Nusantara",
    publisher: "Lentera Dipantara", year: 2022, isbn: "978-979-97312-5-8", pages: 722,
    price: 150000, discountPrice: null, stock: 18, soldCount: 1740, addedDate: "2026-10-13",
    image: "assets/books-5/jejak-langkah.jpg", isFeatured: false, isRecommended: false, isBestSeller: false, isNewArrival: false, isPromo: false, isPreOrder: false,
    description: "Perjalanan Minke mendirikan organisasi modern dan surat kabar pribumi pertama di awal abad ke-20."
  },
  {
    id: 123, title: "Rumah Kaca", author: "Pramoedya Ananta Toer",
    category: "Fiksi & Sastra", subcategory: "Klasik Nusantara",
    publisher: "Lentera Dipantara", year: 2022, isbn: "978-979-97312-6-5", pages: 645,
    price: 148000, discountPrice: null, stock: 17, soldCount: 1680, addedDate: "2026-10-14",
    image: "assets/books-5/rumah-kaca.jpg", isFeatured: false, isRecommended: false, isBestSeller: false, isNewArrival: false, isPromo: false, isPreOrder: false,
    description: "Penutup Tetralogi Buru dari sudut pandang Pangemanann yang memantau pergerakan tokoh-tokoh kebangkitan nasional."
  },
  {
    id: 124, title: "Burung-Burung Manyar", author: "Y.B. Mangunwijaya",
    category: "Fiksi & Sastra", subcategory: "Sastra Indonesia",
    publisher: "Penerbit Buku Kompas", year: 2023, isbn: "978-979-709-999-2", pages: 418,
    price: 115000, discountPrice: null, stock: 23, soldCount: 1490, addedDate: "2026-10-20",
    image: "assets/books-2/burung-burung-manyar.jpg", isFeatured: false, isRecommended: true, isBestSeller: false, isNewArrival: false, isPromo: false, isPreOrder: false,
    description: "Roman klasik tentang cinta Larasati dan Teto di tengah gejolak perang kemerdekaan Indonesia."
  },
  {
    id: 125, title: "O", author: "Eka Kurniawan",
    category: "Fiksi & Sastra", subcategory: "Sastra Indonesia",
    publisher: "Gramedia Pustaka Utama", year: 2023, isbn: "978-602-03-2601-6", pages: 484,
    price: 125000, discountPrice: 106250, stock: 25, soldCount: 1840, addedDate: "2026-11-02",
    image: "assets/books-4/O.jpg", isFeatured: false, isRecommended: false, isBestSeller: false, isNewArrival: false, isPromo: true, isPreOrder: false,
    description: "Kisah satir penuh imajinasi tentang seekor monyet bernama O yang berusaha menjadi manusia demi cintanya."
  },
  {
    id: 126, title: "Seperti Dendam, Rindu Harus Dibayar Tuntas", author: "Eka Kurniawan",
    category: "Fiksi & Sastra", subcategory: "Sastra Indonesia",
    publisher: "Gramedia Pustaka Utama", year: 2023, isbn: "978-602-03-0488-5", pages: 244,
    price: 98000, discountPrice: null, stock: 28, soldCount: 2010, addedDate: "2026-11-05",
    image: "assets/books-5/Seperti-Dendam-Rindu-Harus-Dibayar-Tuntas.jpg", isFeatured: false, isRecommended: true, isBestSeller: false, isNewArrival: false, isPromo: false, isPreOrder: false,
    description: "Kisah Ajo Kawir dan petarung tangguh Iteung dalam balutan budaya pop dekade 1980-an."
  },
  {
    id: 127, title: "Aroma Karsa", author: "Dee Lestari",
    category: "Fiksi & Sastra", subcategory: "Sastra Indonesia",
    publisher: "Bentang Pustaka", year: 2023, isbn: "978-602-291-481-5", pages: 724,
    price: 138000, discountPrice: null, stock: 24, soldCount: 2420, addedDate: "2026-11-10",
    image: "assets/books-2/aroma-karsa.jpg", isFeatured: false, isRecommended: true, isBestSeller: true, isNewArrival: false, isPromo: false, isPreOrder: false,
    description: "Pencarian bunga mistis Puspa Karsa yang menggabungkan dunia wewangian, sejarah Majapahit, dan misteri."
  },
  {
    id: 128, title: "Pasung Jiwa", author: "Okky Madasari",
    category: "Fiksi & Sastra", subcategory: "Sastra Indonesia",
    publisher: "Gramedia Pustaka Utama", year: 2022, isbn: "978-979-22-9604-4", pages: 328,
    price: 108000, discountPrice: null, stock: 19, soldCount: 1320, addedDate: "2026-10-16",
    image: "assets/books-5/pasung-jiwa.jpg", isFeatured: false, isRecommended: false, isBestSeller: false, isNewArrival: false, isPromo: false, isPreOrder: false,
    description: "Refleksi kebebasan individu dari belenggu norma kaku dalam kisah Sasana dan Cak Jaka."
  },
  {
    id: 129, title: "Para Priyayi", author: "Umar Kayam",
    category: "Fiksi & Sastra", subcategory: "Klasik Nusantara",
    publisher: "Gramedia Pustaka Utama", year: 2022, isbn: "978-979-444-112-1", pages: 312,
    price: 112000, discountPrice: null, stock: 16, soldCount: 1180, addedDate: "2026-09-29",
    image: "assets/books-4/Para-Priyayi.jpg", isFeatured: false, isRecommended: false, isBestSeller: false, isNewArrival: false, isPromo: false, isPreOrder: false,
    description: "Kisah keluarga Sastrodarsono yang merekam perubahan sosial masyarakat Jawa dari zaman kolonial ke kemerdekaan."
  },
  {
    id: 130, title: "Robohnya Surau Kami", author: "A.A. Navis",
    category: "Fiksi & Sastra", subcategory: "Klasik Nusantara",
    publisher: "Gramedia Pustaka Utama", year: 2023, isbn: "978-979-22-4190-7", pages: 164,
    price: 75000, discountPrice: null, stock: 30, soldCount: 1590, addedDate: "2026-10-23",
    image: "assets/books-5/Robohnya-Surau-Kami.jpg", isFeatured: false, isRecommended: false, isBestSeller: false, isNewArrival: false, isPromo: false, isPreOrder: false,
    description: "Kumpulan cerpen satir klasik Indonesia tentang keseimbangan ibadah dan tanggung jawab sosial."
  },
  {
    id: 131, title: "Tenggelamnya Kapal Van der Wijck", author: "Buya Hamka",
    category: "Fiksi & Sastra", subcategory: "Klasik Nusantara",
    publisher: "Gema Insani", year: 2023, isbn: "978-602-250-417-7", pages: 276,
    price: 88000, discountPrice: 74800, stock: 32, soldCount: 2340, addedDate: "2026-11-08",
    image: "assets/books-1/Tenggelamnya-Kapal-Van-der-Wijck.jpg", isFeatured: false, isRecommended: true, isBestSeller: true, isNewArrival: false, isPromo: true, isPreOrder: false,
    description: "Tragedi cinta Zainuddin dan Hayati yang terhalang adat Minangkabau dan perbedaan status sosial."
  },
  {
    id: 132, title: "Siti Nurbaya", author: "Marah Rusli",
    category: "Fiksi & Sastra", subcategory: "Klasik Nusantara",
    publisher: "Balai Pustaka", year: 2022, isbn: "978-979-407-167-0", pages: 318,
    price: 79000, discountPrice: null, stock: 26, soldCount: 1620, addedDate: "2026-09-21",
    image: "assets/books-5/siti-nurbaya.jpg", isFeatured: false, isRecommended: false, isBestSeller: false, isNewArrival: false, isPromo: false, isPreOrder: false,
    description: "Karya kanon sastra Balai Pustaka tentang pengorbanan cinta Siti Nurbaya dan Samsulbahri."
  },
  {
    id: 133, title: "Bulan", author: "Tere Liye",
    category: "Novel", subcategory: "Fantasi & Petualangan",
    publisher: "Gramedia Pustaka Utama", year: 2022, isbn: "978-602-03-1474-7", pages: 400,
    price: 109000, discountPrice: null, stock: 34, soldCount: 2890, addedDate: "2026-10-19",
    image: "assets/books-2/bulan.jpg", isFeatured: false, isRecommended: false, isBestSeller: true, isNewArrival: false, isPromo: false, isPreOrder: false,
    description: "Petualangan kedua Raib, Seli, dan Ali menembus Klan Matahari yang penuh misteri dan turnamen besar."
  },
  {
    id: 134, title: "Matahari", author: "Tere Liye",
    category: "Novel", subcategory: "Fantasi & Petualangan",
    publisher: "Gramedia Pustaka Utama", year: 2022, isbn: "978-602-03-3211-6", pages: 400,
    price: 109000, discountPrice: null, stock: 31, soldCount: 2740, addedDate: "2026-10-20",
    image: "assets/books-4/matahari.jpg", isFeatured: false, isRecommended: false, isBestSeller: true, isNewArrival: false, isPromo: false, isPreOrder: false,
    description: "Ekspedisi menuju Klan Bintang jauh di perut bumi dengan teknologi canggih dan rahasia kuno."
  },
  {
    id: 135, title: "Bintang", author: "Tere Liye",
    category: "Novel", subcategory: "Fantasi & Petualangan",
    publisher: "Gramedia Pustaka Utama", year: 2023, isbn: "978-602-03-5117-9", pages: 392,
    price: 109000, discountPrice: 92650, stock: 29, soldCount: 2620, addedDate: "2026-10-21",
    image: "assets/books-2/bintang.jpg", isFeatured: false, isRecommended: true, isBestSeller: false, isNewArrival: false, isPromo: true, isPreOrder: false,
    description: "Misi mencari pasak bumi bersama Miss Selena untuk menyelamatkan keseimbangan dunia paralel."
  },
  {
    id: 136, title: "Rindu", author: "Tere Liye",
    category: "Novel", subcategory: "Inspiratif",
    publisher: "Republika Penerbit", year: 2023, isbn: "978-602-8997-90-4", pages: 544,
    price: 99000, discountPrice: null, stock: 27, soldCount: 2510, addedDate: "2026-11-01",
    image: "assets/books-5/rindu.jpg", isFeatured: false, isRecommended: true, isBestSeller: false, isNewArrival: false, isPromo: false, isPreOrder: false,
    description: "Perjalanan panjang kapal uap Blitar Holland pada 1938 yang membawa lima pertanyaan besar kehidupan."
  },
  {
    id: 137, title: "Sang Pemimpi", author: "Andrea Hirata",
    category: "Novel", subcategory: "Inspiratif",
    publisher: "Bentang Pustaka", year: 2022, isbn: "978-979-3062-92-1", pages: 292,
    price: 95000, discountPrice: null, stock: 25, soldCount: 2290, addedDate: "2026-10-07",
    image: "assets/books-5/sang-pemimpi.jpg", isFeatured: false, isRecommended: false, isBestSeller: false, isNewArrival: false, isPromo: false, isPreOrder: false,
    description: "Kisah Ikal, Arai, dan Jimbron saat masa SMA di Belitung yang berani bermimpi menembus Sorbonne."
  },
  {
    id: 138, title: "Edensor", author: "Andrea Hirata",
    category: "Novel", subcategory: "Inspiratif",
    publisher: "Bentang Pustaka", year: 2022, isbn: "978-979-1227-02-5", pages: 312,
    price: 95000, discountPrice: null, stock: 22, soldCount: 1940, addedDate: "2026-10-08",
    image: "assets/books-3/edensor.jpg", isFeatured: false, isRecommended: false, isBestSeller: false, isNewArrival: false, isPromo: false, isPreOrder: false,
    description: "Petualangan Ikal dan Arai menempuh kuliah beasiswa di Prancis hingga menjelajahi daratan Eropa."
  },
  {
    id: 139, title: "Ranah 3 Warna", author: "Ahmad Fuadi",
    category: "Novel", subcategory: "Inspiratif",
    publisher: "Gramedia Pustaka Utama", year: 2023, isbn: "978-979-22-6325-1", pages: 473,
    price: 112000, discountPrice: null, stock: 24, soldCount: 2180, addedDate: "2026-10-26",
    image: "assets/books-5/Ranah-3-Warna.jpg", isFeatured: false, isRecommended: true, isBestSeller: false, isNewArrival: false, isPromo: false, isPreOrder: false,
    description: "Lanjutan Negeri 5 Menara dengan mantra 'Man Shabara Zhafira' saat Alif menghadapi ujian kesabaran di Bandung hingga Kanada."
  },
  {
    id: 140, title: "Supernova: Ksatria, Puteri, dan Bintang Jatuh", author: "Dee Lestari",
    category: "Novel", subcategory: "Romansa & Kehidupan",
    publisher: "Bentang Pustaka", year: 2022, isbn: "978-602-8811-45-3", pages: 288,
    price: 105000, discountPrice: null, stock: 21, soldCount: 1850, addedDate: "2026-10-15",
    image: "assets/books-4/ksatria-Putri-dan-Bintang-Jatuh.jpg", isFeatured: false, isRecommended: false, isBestSeller: false, isNewArrival: false, isPromo: false, isPreOrder: false,
    description: "Roman pembuka seri Supernova yang mempertemukan sains fisika, filsafat, dan kisah cinta rumit antara Reuben, Dimas, Ferre, Rana, dan Diva."
  },
  {
    id: 141, title: "Sabtu Bersama Bapak", author: "Adhitya Mulya",
    category: "Novel", subcategory: "Romansa & Kehidupan",
    publisher: "GagasMedia", year: 2023, isbn: "978-979-780-721-4", pages: 278,
    price: 88000, discountPrice: null, stock: 29, soldCount: 2340, addedDate: "2026-11-06",
    image: "assets/books-5/sabtu-bersama-bapak.jpg", isFeatured: false, isRecommended: true, isBestSeller: false, isNewArrival: false, isPromo: false, isPreOrder: false,
    description: "Kisah mengharukan seorang ayah yang menyiapkan video pesan mingguan untuk mendampingi tumbuh kembang kedua putranya."
  },
  {
    id: 142, title: "Garis Waktu", author: "Fiersa Besari",
    category: "Novel", subcategory: "Romansa & Kehidupan",
    publisher: "Mediakita", year: 2023, isbn: "978-979-794-525-1", pages: 212,
    price: 79000, discountPrice: 67150, stock: 33, soldCount: 2490, addedDate: "2026-11-09",
    image: "assets/books-3/garis-waktu.jpg", isFeatured: false, isRecommended: false, isBestSeller: false, isNewArrival: false, isPromo: true, isPreOrder: false,
    description: "Kumpulan prosa reflektif mengenai pertemuan, patah hati, dan keikhlasan melepaskan."
  },
  {
    id: 143, title: "Norwegian Wood", author: "Haruki Murakami",
    category: "Novel", subcategory: "Romansa & Kehidupan",
    publisher: "Kepustakaan Populer Gramedia", year: 2023, isbn: "978-602-424-110-0", pages: 432,
    price: 128000, discountPrice: null, stock: 20, soldCount: 2120, addedDate: "2026-11-11",
    image: "assets/books-4/Norwegian-Wood.jpg", isFeatured: false, isRecommended: true, isBestSeller: false, isNewArrival: true, isPromo: false, isPreOrder: false,
    description: "Memoar masa muda Toru Watanabe di Tokyo era 1960-an antara cinta, kehilangan, dan pencarian kedewasaan."
  },
  {
    id: 144, title: "Kafka on the Shore", author: "Haruki Murakami",
    category: "Novel", subcategory: "Misteri & Hangat",
    publisher: "Kepustakaan Populer Gramedia", year: 2024, isbn: "978-602-481-612-4", pages: 616,
    price: 155000, discountPrice: null, stock: 18, soldCount: 1790, addedDate: "2026-11-20",
    image: "assets/books-3/kafka-on-the-shore.jpg", isFeatured: false, isRecommended: true, isBestSeller: false, isNewArrival: true, isPromo: false, isPreOrder: false,
    description: "Dua alur cerita surealis antara remaja pelarian Kafka Tamura dan Pak Nakata yang bisa berbicara dengan kucing."
  },
  {
    id: 145, title: "Grit: The Power of Passion and Perseverance", author: "Angela Duckworth",
    category: "Pengembangan Diri", subcategory: "Kebiasaan & Produktivitas",
    publisher: "Gramedia Pustaka Utama", year: 2023, isbn: "978-602-06-2191-3", pages: 416,
    price: 115000, discountPrice: null, stock: 26, soldCount: 2240, addedDate: "2026-10-28",
    image: "assets/books-3/Grit-The-Power-of-Passion-and-Perseverance.png", isFeatured: false, isRecommended: true, isBestSeller: false, isNewArrival: false, isPromo: false, isPreOrder: false,
    description: "Mengungkap mengapa ketekunan dan semangat jangka panjang lebih menentukan keberhasilan dibanding bakat semata."
  },
  {
    id: 146, title: "Mindset: The New Psychology of Success", author: "Carol S. Dweck",
    category: "Pengembangan Diri", subcategory: "Kebiasaan & Produktivitas",
    publisher: "Penerbit Baca", year: 2023, isbn: "978-602-6486-41-7", pages: 344,
    price: 108000, discountPrice: 91800, stock: 31, soldCount: 2890, addedDate: "2026-11-03",
    image: "assets/books-4/Mindset-The-New-Psychology-of-Success.jpg", isFeatured: false, isRecommended: true, isBestSeller: true, isNewArrival: false, isPromo: true, isPreOrder: false,
    description: "Perbedaan mendasar antara fixed mindset dan growth mindset dalam belajar, karier, dan pengasuhan anak."
  },
  {
    id: 149, title: "Make Time", author: "Jake Knapp & John Zeratsky",
    category: "Pengembangan Diri", subcategory: "Kebiasaan & Produktivitas",
    publisher: "Gramedia Pustaka Utama", year: 2023, isbn: "978-602-06-3991-8", pages: 312,
    price: 105000, discountPrice: null, stock: 24, soldCount: 1840, addedDate: "2026-10-25",
    image: "assets/books-4/make-time.jpg", isFeatured: false, isRecommended: false, isBestSeller: false, isNewArrival: false, isPromo: false, isPreOrder: false,
    description: "87 taktik praktis menata hari agar terhindar dari jebakan kesibukan dan fokus pada hal bermakna."
  },
  {
    id: 150, title: "Essentialism", author: "Greg McKeown",
    category: "Pengembangan Diri", subcategory: "Kebiasaan & Produktivitas",
    publisher: "Bhuana Ilmu Populer", year: 2023, isbn: "978-623-04-0118-3", pages: 288,
    price: 110000, discountPrice: null, stock: 22, soldCount: 1920, addedDate: "2026-10-30",
    image: "assets/books-3/Essentialism.jpg", isFeatured: false, isRecommended: true, isBestSeller: false, isNewArrival: false, isPromo: false, isPreOrder: false,
    description: "Seni disiplin mengejar lebih sedikit hal namun menghasilkan dampak jauh lebih besar."
  },
  {
    id: 151, title: "Eat That Frog!", author: "Brian Tracy",
    category: "Pengembangan Diri", subcategory: "Kebiasaan & Produktivitas",
    publisher: "Gramedia Pustaka Utama", year: 2023, isbn: "978-602-03-8210-4", pages: 152,
    price: 75000, discountPrice: 63750, stock: 34, soldCount: 2510, addedDate: "2026-10-18",
    image: "assets/books-3/Eat-That-Frog!.jpg", isFeatured: false, isRecommended: false, isBestSeller: false, isNewArrival: false, isPromo: true, isPreOrder: false,
    description: "21 cara ampuh menghentikan kebiasaan menunda dan menyelesaikan tugas tersulit di pagi hari."
  },
  {
    id: 153, title: "The Joy of Less", author: "Francine Jay",
    category: "Pengembangan Diri", subcategory: "Filosofi Hidup",
    publisher: "Gramedia Pustaka Utama", year: 2023, isbn: "978-602-06-3801-0", pages: 264,
    price: 89000, discountPrice: null, stock: 29, soldCount: 2140, addedDate: "2026-11-01",
    image: "assets/books-1/The-Joy-of-Less.jpg", isFeatured: false, isRecommended: false, isBestSeller: false, isNewArrival: false, isPromo: false, isPreOrder: false,
    description: "Panduan merapikan barang, ruang, dan pikiran agar hidup terasa lebih ringan dan lapang."
  },
  {
    id: 154, title: "Quarter Life Crisis pada Dewasa Awal", author: "Warih Andan Puspitosari & Adellia Qotrunnisa Buddya Angesti",
    category: "Pengembangan Diri", subcategory: "Filosofi Hidup",
    publisher: "Deepublish", year: 2024, isbn: "978-623-02-8991-5", pages: 216,
    price: 82000, discountPrice: null, stock: 31, soldCount: 1970, addedDate: "2026-11-14",
    image: "assets/books-5/Quarter-Life-Crisis.jpg", isFeatured: false, isRecommended: false, isBestSeller: false, isNewArrival: true, isPromo: false, isPreOrder: false,
    description: "Mengulas dinamika kecemasan, kebimbangan karier, relasi, dan pencarian jati diri pada fase dewasa awal beserta pendekatan psikologis untuk menghadapinya."
  },
  {
    id: 158, title: "Secrets of the Millionaire Mind", author: "T. Harv Eker",
    category: "Bisnis & Ekonomi", subcategory: "Keuangan Pribadi",
    publisher: "Gramedia Pustaka Utama", year: 2023, isbn: "978-979-22-1823-7", pages: 248,
    price: 85000, discountPrice: 72250, stock: 29, soldCount: 2310, addedDate: "2026-10-24",
    image: "assets/books-5/Secrets-of-the-Millionaire-Mind.jpg", isFeatured: false, isRecommended: false, isBestSeller: false, isNewArrival: false, isPromo: true, isPreOrder: false,
    description: "Membongkar blueprint keuangan bawah sadar seseorang untuk menumbuhkan kecerdasan finansial jangka panjang."
  },
  {
    id: 159, title: "The Richest Man in Babylon", author: "George S. Clason",
    category: "Bisnis & Ekonomi", subcategory: "Keuangan Pribadi",
    publisher: "Gramedia Pustaka Utama", year: 2023, isbn: "978-602-06-4812-5", pages: 168,
    price: 68000, discountPrice: null, stock: 34, soldCount: 2620, addedDate: "2026-10-29",
    image: "assets/books-1/The-Richest-Man-in-Babylon.jpg", isFeatured: false, isRecommended: true, isBestSeller: true, isNewArrival: false, isPromo: false, isPreOrder: false,
    description: "Kumpulan perumpamaan klasik Babilonia mengenai prinsip menyisihkan 10% penghasilan, menabung, dan investasi aman."
  },
  {
    id: 160, title: "Blue Ocean Strategy", author: "W. Chan Kim & Renee Mauborgne",
    category: "Bisnis & Ekonomi", subcategory: "Kewirausahaan",
    publisher: "Serambi", year: 2023, isbn: "978-979-024-441-2", pages: 340,
    price: 135000, discountPrice: null, stock: 19, soldCount: 1740, addedDate: "2026-10-15",
    image: "assets/books-2/Blue-Ocean-Strategy.jpg", isFeatured: false, isRecommended: true, isBestSeller: false, isNewArrival: false, isPromo: false, isPreOrder: false,
    description: "Strategi menciptakan ruang pasar baru yang bebas dari persaingan berdarah lewat inovasi nilai."
  },
  {
    id: 161, title: "Business Model Generation", author: "Alexander Osterwalder",
    category: "Bisnis & Ekonomi", subcategory: "Kewirausahaan",
    publisher: "Elex Media Komputindo", year: 2023, isbn: "978-602-02-0912-6", pages: 288,
    price: 168000, discountPrice: null, stock: 16, soldCount: 1890, addedDate: "2026-10-17",
    image: "assets/books-2/Business-Model-Generation.jpg", isFeatured: false, isRecommended: true, isBestSeller: false, isNewArrival: false, isPromo: false, isPreOrder: false,
    description: "Panduan visual merancang dan mengevaluasi model bisnis menggunakan 9 blok Business Model Canvas."
  },
  {
    id: 171, title: "Basic English Grammar", author: "Betty Schrampfer Azar",
    category: "Pendidikan & Referensi", subcategory: "Bahasa & Tata Bahasa",
    publisher: "Binarupa Aksara", year: 2023, isbn: "978-979-583-911-8", pages: 512,
    price: 138000, discountPrice: null, stock: 22, soldCount: 1690, addedDate: "2026-10-11",
    image: "assets/books-2/Basic-English-Grammar.jpg", isFeatured: false, isRecommended: false, isBestSeller: false, isNewArrival: false, isPromo: false, isPreOrder: false,
    description: "Panduan dasar tata bahasa Inggris dengan bagan penjelasan jelas dan ratusan soal latihan komunikatif."
  },
  {
    id: 177, title: "Akuntansi Pengantar 1", author: "Slamet Sugiri",
    category: "Pendidikan & Referensi", subcategory: "Penulisan Akademik",
    publisher: "UPP STIM YKPN", year: 2023, isbn: "978-602-1286-14-2", pages: 310,
    price: 115000, discountPrice: null, stock: 19, soldCount: 1320, addedDate: "2026-10-09",
    image: "assets/books-5/Akuntansi-Pengantar-1.jpg", isFeatured: false, isRecommended: false, isBestSeller: false, isNewArrival: false, isPromo: false, isPreOrder: false,
    description: "Memahami siklus akuntansi dasar, jurnal umum, buku besar, hingga penyusunan laporan keuangan perusahaan."
  },
  {
    id: 178, title: "Kamus Istilah Kedokteran & Kesehatan", author: "Dorland",
    category: "Pendidikan & Referensi", subcategory: "Bahasa & Tata Bahasa",
    publisher: "EGC", year: 2024, isbn: "978-623-203-211-8", pages: 1120,
    price: 165000, discountPrice: null, stock: 14, soldCount: 1180, addedDate: "2026-11-01",
    image: "assets/books-4/Kamus-Kedokteran.jpg", isFeatured: false, isRecommended: false, isBestSeller: false, isNewArrival: false, isPromo: false, isPreOrder: false,
    description: "Referensi terminologi medis tepercaya untuk mahasiswa kedokteran, keperawatan, farmasi, dan tenaga kesehatan."
  },
  {
    id: 179, title: "Cara Cepat Menguasai Bahasa Jepang N5-N4", author: "Tim Redaksi BIP",
    category: "Pendidikan & Referensi", subcategory: "Bahasa & Tata Bahasa",
    publisher: "Bhuana Ilmu Populer", year: 2024, isbn: "978-623-04-1288-5", pages: 272,
    price: 89000, discountPrice: null, stock: 28, soldCount: 1540, addedDate: "2026-11-14",
    image: "assets/books-4/Kanji-N5-N4.jpg", isFeatured: false, isRecommended: false, isBestSeller: false, isNewArrival: true, isPromo: false, isPreOrder: false,
    description: "Panduan Hiragana, Katakana, Kanji dasar, dan pola kalimat persiapan ujian JLPT N5 dan N4."
  },
  {
    id: 183, title: "Tasawuf Modern", author: "Buya Hamka",
    category: "Agama & Spiritualitas", subcategory: "Refleksi Hati",
    publisher: "Republika Penerbit", year: 2023, isbn: "978-602-8997-98-0", pages: 312,
    price: 98000, discountPrice: 83300, stock: 29, soldCount: 2420, addedDate: "2026-11-02",
    image: "assets/books-1/Tasawuf-Modern.jpg", isFeatured: false, isRecommended: true, isBestSeller: true, isNewArrival: false, isPromo: true, isPreOrder: false,
    description: "Karya klasik Buya Hamka tentang jalan meraih kebahagiaan sejati melalui kebersihan hati dan akhlak mulia."
  },
  {
    id: 184, title: "Lembaga Budi", author: "Buya Hamka",
    category: "Agama & Spiritualitas", subcategory: "Refleksi Hati",
    publisher: "Republika Penerbit", year: 2023, isbn: "978-602-0822-21-1", pages: 210,
    price: 85000, discountPrice: null, stock: 24, soldCount: 1480, addedDate: "2026-10-22",
    image: "assets/books-4/Lembaga-Budi.jpg", isFeatured: false, isRecommended: false, isBestSeller: false, isNewArrival: false, isPromo: false, isPreOrder: false,
    description: "Uraian mendalam tentang budi pekerti luhur, kejujuran, keberanian, dan adab bergaul dalam masyarakat."
  },
  {
    id: 185, title: "Falsafah Hidup", author: "Buya Hamka",
    category: "Agama & Spiritualitas", subcategory: "Refleksi Hati",
    publisher: "Republika Penerbit", year: 2023, isbn: "978-602-0822-19-8", pages: 336,
    price: 95000, discountPrice: null, stock: 22, soldCount: 1520, addedDate: "2026-10-23",
    image: "assets/books-3/Falsafah-Hidup.jpg", isFeatured: false, isRecommended: false, isBestSeller: false, isNewArrival: false, isPromo: false, isPreOrder: false,
    description: "Memaknai tujuan hidup manusia berdasarkan tuntunan akal sehat, ilmu pengetahuan, dan iman."
  },
  {
    id: 190, title: "Kun Anta: Jadilah Dirimu Sendiri", author: "Habib Ali Al-Jufri",
    category: "Agama & Spiritualitas", subcategory: "Motivasi Islami",
    publisher: "Noura Books", year: 2024, isbn: "978-623-242-310-7", pages: 224,
    price: 82000, discountPrice: null, stock: 25, soldCount: 1440, addedDate: "2026-11-12",
    image: "assets/books-4/Kun-Anta-Jadilah-Dirimu-Sendiri.jpg", isFeatured: false, isRecommended: false, isBestSeller: false, isNewArrival: true, isPromo: false, isPreOrder: false,
    description: "Nasihat lembut mengenai jati diri, kasih sayang sesama, dan menemukan kedamaian dalam keimanan."
  },
  {
    id: 195, title: "Tan Malaka: Bapak Republik yang Dilupakan", author: "Harry A. Poeze",
    category: "Sejarah & Biografi", subcategory: "Biografi Tokoh",
    publisher: "Kepustakaan Populer Gramedia", year: 2023, isbn: "978-602-424-391-3", pages: 512,
    price: 160000, discountPrice: 136000, stock: 16, soldCount: 1580, addedDate: "2026-11-01",
    image: "assets/books-1/Tan-Malaka-Bapak-Republik-yang-Dilupakan.jpg", isFeatured: false, isRecommended: true, isBestSeller: false, isNewArrival: false, isPromo: true, isPreOrder: false,
    description: "Biografi historis mendalam tentang pengembaraan politik dan gagasan kemerdekaan Tan Malaka."
  },
  {
    id: 203, title: "Educated", author: "Tara Westover",
    category: "Sejarah & Biografi", subcategory: "Biografi Tokoh",
    publisher: "Gramedia Pustaka Utama", year: 2023, isbn: "978-602-06-4391-5", pages: 528,
    price: 128000, discountPrice: null, stock: 22, soldCount: 2350, addedDate: "2026-11-07",
    image: "assets/books-5/educated.jpg", isFeatured: false, isRecommended: true, isBestSeller: true, isNewArrival: false, isPromo: false, isPreOrder: false,
    description: "Kisah nyata luar biasa perjuangan seorang anak yang tumbuh tanpa sekolah formal hingga meraih gelar doktor di Cambridge."
  },
  {
    id: 204, title: "Nusantara: Sejarah Indonesia", author: "Bernard H.M. Vlekke",
    category: "Sejarah & Biografi", subcategory: "Sejarah Nusantara",
    publisher: "Kepustakaan Populer Gramedia", year: 2023, isbn: "978-979-91-0107-5", pages: 520,
    price: 155000, discountPrice: null, stock: 16, soldCount: 1410, addedDate: "2026-10-15",
    image: "assets/books-4/Nusantara-Sejarah-Indonesia.jpg", isFeatured: false, isRecommended: false, isBestSeller: false, isNewArrival: false, isPromo: false, isPreOrder: false,
    description: "Karya historiografi klasik mengenai dinamika kerajaan Sriwijaya, Majapahit, hingga masa Hindia Belanda."
  },
  {
    id: 205, title: "One Piece Vol. 106", author: "Eiichiro Oda",
    category: "Komik & Manga", subcategory: "Shonen",
    publisher: "Elex Media Komputindo", year: 2025, isbn: "978-623-00-5588-7", pages: 208,
    price: 45000, discountPrice: null, stock: 58, soldCount: 3420, addedDate: "2026-11-28",
    image: "assets/books-4/One-Piece-Vol-106.jpg", isFeatured: false, isRecommended: false, isBestSeller: true, isNewArrival: true, isPromo: false, isPreOrder: false,
    description: "Rahasia ilmuwan jenius Dr. Vegapunk mulai terungkap saat kru Topi Jerami menjelajahi laboratorium masa depan."
  },
  {
    id: 210, title: "Slam Dunk (New Edition) Vol. 1", author: "Takehiko Inoue",
    category: "Komik & Manga", subcategory: "Shonen",
    publisher: "Elex Media Komputindo", year: 2024, isbn: "978-623-00-4412-1", pages: 240,
    price: 65000, discountPrice: null, stock: 30, soldCount: 2640, addedDate: "2026-11-08",
    image: "assets/books-5/Slam-Dunk-Vol-1.jpg", isFeatured: false, isRecommended: true, isBestSeller: true, isNewArrival: false, isPromo: false, isPreOrder: false,
    description: "Edisi cetak ulang berkertas tebal kisah Hanamichi Sakuragi si berandalan SMA Shohoku yang jatuh cinta pada bola basket."
  },
  {
    id: 211, title: "Dragon Ball Super Vol. 19", author: "Akira Toriyama & Toyotarou",
    category: "Komik & Manga", subcategory: "Action Fantasy",
    publisher: "Elex Media Komputindo", year: 2024, isbn: "978-623-00-4890-7", pages: 192,
    price: 45000, discountPrice: null, stock: 35, soldCount: 1980, addedDate: "2026-10-28",
    image: "assets/books-3/Dragon-Ball-Super-Vol-19.jpg", isFeatured: false, isRecommended: false, isBestSeller: false, isNewArrival: false, isPromo: false, isPreOrder: false,
    description: "Goku dan Vegeta mempelajari rahasia masa lalu bangsa Saiyan dan Bardock saat bertarung melawan Gas."
  },
  {
    id: 213, title: "Sakamoto Days Vol. 1", author: "Yuto Suzuki",
    category: "Komik & Manga", subcategory: "Action Fantasy",
    publisher: "Elex Media Komputindo", year: 2024, isbn: "978-623-00-5204-6", pages: 192,
    price: 48000, discountPrice: null, stock: 39, soldCount: 2190, addedDate: "2026-11-16",
    image: "assets/books-5/Sakamoto-Days-Vol-1.jpg", isFeatured: false, isRecommended: false, isBestSeller: false, isNewArrival: true, isPromo: false, isPreOrder: false,
    description: "Mantan pembunuh bayaran legendaris Taro Sakamoto kini hidup damai menjaga toko kelontong bersama keluarganya."
  },
  {
    id: 215, title: "Gundala: Putra Petir (Komik Klasik)", author: "Hasmi",
    category: "Komik & Manga", subcategory: "Action Fantasy",
    publisher: "Bumilangit Komik", year: 2023, isbn: "978-602-5388-11-8", pages: 160,
    price: 85000, discountPrice: 72250, stock: 24, soldCount: 1410, addedDate: "2026-10-18",
    image: "assets/books-3/Gundala-Putra Petir.jpg", isFeatured: false, isRecommended: false, isBestSeller: false, isNewArrival: false, isPromo: true, isPreOrder: false,
    description: "Edisi restorasi kisah legendaris pahlawan super Indonesia Sancaka sang penguasa petir."
  },
  {
    id: 217, title: "Why? Planet Bumi & Lingkungan", author: "YeaRimDang",
    category: "Buku Anak", subcategory: "Ensiklopedia Cilik",
    publisher: "Elex Media Komputindo", year: 2024, isbn: "978-623-00-1881-2", pages: 160,
    price: 110000, discountPrice: null, stock: 28, soldCount: 2110, addedDate: "2026-11-01",
    image: "assets/books-1/why-lingkungan.jpg", isFeatured: false, isRecommended: true, isBestSeller: false, isNewArrival: false, isPromo: false, isPreOrder: false,
    description: "Komik sains populer anak yang menjelaskan ekosistem bumi, perubahan iklim, dan cara menjaga lingkungan."
  },
  {
    id: 218, title: "Why? Tubuh Manusia", author: "YeaRimDang",
    category: "Buku Anak", subcategory: "Ensiklopedia Cilik",
    publisher: "Elex Media Komputindo", year: 2024, isbn: "978-623-00-1882-9", pages: 160,
    price: 110000, discountPrice: 93500, stock: 31, soldCount: 2340, addedDate: "2026-11-04",
    image: "assets/books-1/why-tubuh-manusia.jpg", isFeatured: false, isRecommended: true, isBestSeller: true, isNewArrival: false, isPromo: true, isPreOrder: false,
    description: "Petualangan seru mengenal organ jantung, paru-paru, otak, dan sistem pencernaan manusia untuk anak."
  },
  {
    id: 221, title: "Aku Anak Mandiri: Belajar Mengatur Waktu", author: "Watiek Ideo",
    category: "Buku Anak", subcategory: "Dongeng & Fabel",
    publisher: "Bhuana Ilmu Populer", year: 2024, isbn: "978-623-04-1410-0", pages: 64,
    price: 68000, discountPrice: null, stock: 30, soldCount: 1180, addedDate: "2026-11-10",
    image: "assets/books-2/aku-pandai-mengatur-waktu.jpg", isFeatured: false, isRecommended: false, isBestSeller: false, isNewArrival: false, isPromo: false, isPreOrder: false,
    description: "Cerita kebiasaan positif anak untuk bangun pagi, merapikan mainan, dan menyiapkan buku sekolah sendiri."
  },
  {
    id: 223, title: "Cerita Pengantar Tidur 365 Hari", author: "Tim Pustaka Anak",
    category: "Buku Anak", subcategory: "Dongeng & Fabel",
    publisher: "Grasindo", year: 2024, isbn: "978-602-05-2988-1", pages: 240,
    price: 135000, discountPrice: 114750, stock: 23, soldCount: 1920, addedDate: "2026-11-06",
    image: "assets/books-2/Cerita-Pengantar-Tidur-365-Hari.jpg", isFeatured: false, isRecommended: true, isBestSeller: false, isNewArrival: false, isPromo: true, isPreOrder: false,
    description: "Satu dongeng singkat setiap malam sepanjang tahun untuk mempererat ikatan orang tua dan buah hati."
  },
  {
    id: 225, title: "Ensiklopedia Junior: Transportasi & Kendaraan", author: "Tim BIP",
    category: "Buku Anak", subcategory: "Ensiklopedia Cilik",
    publisher: "Bhuana Ilmu Populer", year: 2024, isbn: "978-623-04-1012-6", pages: 120,
    price: 98000, discountPrice: null, stock: 25, soldCount: 1340, addedDate: "2026-10-24",
    image: "assets/books-3/Ensiklopedia-Junior-Transportasi-dan-Kendaraan.jpg", isFeatured: false, isRecommended: false, isBestSeller: false, isNewArrival: false, isPromo: false, isPreOrder: false,
    description: "Mengenal cara kerja kereta cepat, pesawat terbang, kapal selam, hingga roket ruang angkasa."
  },
  {
    id: 226, title: "Boardbook Pertama: Mengenal Hewan & Warna", author: "Tim BIP",
    category: "Buku Anak", subcategory: "Aktivitas & Edukasi",
    publisher: "Bhuana Ilmu Populer", year: 2024, isbn: "978-623-04-1344-8", pages: 24,
    price: 75000, discountPrice: null, stock: 34, soldCount: 1680, addedDate: "2026-11-13",
    image: "assets/books-4/mengenal-warna.jpg", isFeatured: false, isRecommended: false, isBestSeller: false, isNewArrival: true, isPromo: false, isPreOrder: false,
    description: "Buku karton tebal sudut tumpul aman untuk balita belajar kosakata hewan, bentuk, dan warna."
  },
  {
    id: 228, title: "Lima Sekawan: Di Pulau Kirrin", author: "Enid Blyton",
    category: "Buku Anak", subcategory: "Cerita Rakyat",
    publisher: "Gramedia Pustaka Utama", year: 2023, isbn: "978-979-22-4110-5", pages: 228,
    price: 79000, discountPrice: null, stock: 29, soldCount: 1990, addedDate: "2026-10-18",
    image: "assets/books-4/Lima-Sekawan-Di-Pulau-Kirrin.jpg", isFeatured: false, isRecommended: true, isBestSeller: false, isNewArrival: false, isPromo: false, isPreOrder: false,
    description: "Seri pembuka Lima Sekawan saat Julian, Dick, Anne, George, dan Timmy si anjing menemukan kastil tua."
  },
  {
    id: 229, title: "The Pragmatic Programmer", author: "David Thomas & Andrew Hunt",
    category: "Sains & Teknologi", subcategory: "Pemrograman & AI",
    publisher: "Elex Media Komputindo", year: 2024, isbn: "978-623-00-5122-3", pages: 352,
    price: 168000, discountPrice: 142800, stock: 18, soldCount: 2150, addedDate: "2026-11-08",
    image: "assets/books-1/The-Pragmatic-Programmer.jpg", isFeatured: false, isRecommended: true, isBestSeller: true, isNewArrival: false, isPromo: true, isPreOrder: false,
    description: "Kebiasaan teknis, arsitektur perangkat lunak yang fleksibel, dan kebijaksanaan praktis bagi software engineer."
  },
  {
    id: 230, title: "JavaScript & Web Development Modern", author: "Budi Raharjo",
    category: "Sains & Teknologi", subcategory: "Pemrograman & AI",
    publisher: "Informatika", year: 2024, isbn: "978-623-7131-95-3", pages: 412,
    price: 125000, discountPrice: null, stock: 26, soldCount: 1740, addedDate: "2026-11-16",
    image: "assets/books-4/pemograman-web-dgn-node.js-dan-javascript.jpg", isFeatured: false, isRecommended: false, isBestSeller: false, isNewArrival: true, isPromo: false, isPreOrder: false,
    description: "Panduan menyeluruh HTML5, CSS3, ES6+, manipulasi DOM, dan komunikasi API untuk membangun aplikasi web modern."
  },
  {
    id: 231, title: "Basis Data Relasional & SQL Praktis", author: "Abdul Kadir",
    category: "Sains & Teknologi", subcategory: "Pemrograman & AI",
    publisher: "Andi Publisher", year: 2024, isbn: "978-623-01-3112-7", pages: 344,
    price: 115000, discountPrice: null, stock: 24, soldCount: 1480, addedDate: "2026-10-27",
    image: "assets/books-2/Basis-Data-Relasional-dan-SQL-Praktis.jpg", isFeatured: false, isRecommended: false, isBestSeller: false, isNewArrival: false, isPromo: false, isPreOrder: false,
    description: "Perancangan Entity-Relationship Diagram (ERD), normalisasi tabel, dan kueri SQL tingkat dasar hingga mahir."
  },
  {
    id: 232, title: "Machine Learning untuk Pemula", author: "Dr. Suyanto",
    category: "Sains & Teknologi", subcategory: "Pemrograman & AI",
    publisher: "Informatika", year: 2024, isbn: "978-623-7131-66-3", pages: 380,
    price: 138000, discountPrice: null, stock: 20, soldCount: 1610, addedDate: "2026-11-11",
    image: "assets/books-4/Machine-Learning.jpg", isFeatured: false, isRecommended: true, isBestSeller: false, isNewArrival: true, isPromo: false, isPreOrder: false,
    description: "Penjelasan klasifikasi, regresi, clustering, dan jaringan saraf tiruan disertai studi kasus Python."
  },
  {
    id: 233, title: "The Grand Design", author: "Stephen Hawking & Leonard Mlodinow",
    category: "Sains & Teknologi", subcategory: "Astronomi & Fisika",
    publisher: "Gramedia Pustaka Utama", year: 2023, isbn: "978-979-22-7201-7", pages: 216,
    price: 110000, discountPrice: null, stock: 19, soldCount: 1520, addedDate: "2026-10-19",
    image: "assets/books-5/the-grand-design.jpg", isFeatured: false, isRecommended: false, isBestSeller: false, isNewArrival: false, isPromo: false, isPreOrder: false,
    description: "Mengulas teori M, mekanika kuantum, dan pertanyaan ilmiah terbesar mengenai asal mula alam semesta."
  },
  {
    id: 234, title: "Pale Blue Dot", author: "Carl Sagan",
    category: "Sains & Teknologi", subcategory: "Astronomi & Fisika",
    publisher: "Kepustakaan Populer Gramedia", year: 2023, isbn: "978-602-481-190-7", pages: 448,
    price: 135000, discountPrice: null, stock: 18, soldCount: 1690, addedDate: "2026-10-22",
    image: "assets/books-4/Pale-Blue-Dot.jpg", isFeatured: false, isRecommended: true, isBestSeller: false, isNewArrival: false, isPromo: false, isPreOrder: false,
    description: "Refleksi menyentuh Carl Sagan mengenai masa depan eksplorasi antariksa dan tanggung jawab menjaga Bumi."
  },
  {
    id: 235, title: "Brief Answers to the Big Questions", author: "Stephen Hawking",
    category: "Sains & Teknologi", subcategory: "Astronomi & Fisika",
    publisher: "Gramedia Pustaka Utama", year: 2023, isbn: "978-602-06-2910-0", pages: 272,
    price: 108000, discountPrice: null, stock: 25, soldCount: 1940, addedDate: "2026-11-02",
    image: "assets/books-5/Brief-Answers-to-the-Big-Questions.jpg", isFeatured: false, isRecommended: false, isBestSeller: false, isNewArrival: false, isPromo: false, isPreOrder: false,
    description: "Kumpulan pemikiran terakhir Stephen Hawking tentang lubang hitam, perjalanan waktu, dan masa depan kecerdasan buatan."
  },
  {
    id: 236, title: "Thinking, Fast and Slow", author: "Daniel Kahneman",
    category: "Sains & Teknologi", subcategory: "Sains Populer",
    publisher: "Gramedia Pustaka Utama", year: 2023, isbn: "978-602-06-3744-0", pages: 608,
    price: 155000, discountPrice: 131750, stock: 22, soldCount: 2890, addedDate: "2026-11-05",
    image: "assets/books-1/Thinking-Fast-and-Slow.png", isFeatured: false, isRecommended: true, isBestSeller: true, isNewArrival: false, isPromo: true, isPreOrder: false,
    description: "Karya peraih Nobel mengenai dua sistem kerja otak manusia (Sistem 1 cepat & Sistem 2 analitis) dan bias kognitif."
  },
  {
    id: 237, title: "The Gene: An Intimate History", author: "Siddhartha Mukherjee",
    category: "Sains & Teknologi", subcategory: "Sains Populer",
    publisher: "Kepustakaan Populer Gramedia", year: 2023, isbn: "978-602-481-490-8", pages: 656,
    price: 175000, discountPrice: null, stock: 14, soldCount: 1380, addedDate: "2026-10-15",
    image: "assets/books-5/The-Gene-An-Intimate-History.jpg", isFeatured: false, isRecommended: false, isBestSeller: false, isNewArrival: false, isPromo: false, isPreOrder: false,
    description: "Penelusuran sejarah penemuan DNA, hereditas, hingga teknologi rekayasa genetika CRISPR modern."
  },
  {
    id: 238, title: "Life 3.0: Being Human in the Age of Artificial Intelligence", author: "Max Tegmark",
    category: "Sains & Teknologi", subcategory: "Pemrograman & AI",
    publisher: "Kepustakaan Populer Gramedia", year: 2024, isbn: "978-602-481-633-9", pages: 432,
    price: 145000, discountPrice: null, stock: 19, soldCount: 1590, addedDate: "2026-11-19",
    image: "assets/books-5/life-3.0.jpg", isFeatured: false, isRecommended: true, isBestSeller: false, isNewArrival: true, isPromo: false, isPreOrder: false,
    description: "Diskusi mendalam tentang bagaimana kecerdasan buatan super akan mengubah pekerjaan, hukum, dan kesadaran manusia."
  },
  {
    id: 241, title: "Huruf Font Tipografi", author: "Surianto Rustan",
    category: "Seni & Kreativitas", subcategory: "Desain Grafis",
    publisher: "Gramedia Pustaka Utama", year: 2023, isbn: "978-979-22-6810-2", pages: 164,
    price: 148000, discountPrice: null, stock: 18, soldCount: 1490, addedDate: "2026-10-14",
    image: "assets/books-5/Huruf-Font-Tipografi.jpg", isFeatured: false, isRecommended: true, isBestSeller: false, isNewArrival: false, isPromo: false, isPreOrder: false,
    description: "Panduan anatomi huruf, klasifikasi typeface, pairing font, dan keterbacaan dalam desain visual."
  },
  {
    id: 243, title: "Big Magic: Creative Living Beyond Fear", author: "Elizabeth Gilbert",
    category: "Seni & Kreativitas", subcategory: "Kreativitas Berkarya",
    publisher: "Gramedia Pustaka Utama", year: 2023, isbn: "978-602-03-3122-5", pages: 296,
    price: 112000, discountPrice: null, stock: 24, soldCount: 1840, addedDate: "2026-11-02",
    image: "assets/books-2/Big-Magic-Creative-Living-Beyond-Fear.jpg", isFeatured: false, isRecommended: true, isBestSeller: false, isNewArrival: false, isPromo: false, isPreOrder: false,
    description: "Inspirasi bagi seniman, penulis, dan kreator untuk menaklukkan rasa takut gagal serta merayakan rasa ingin tahu."
  },
  {
    id: 244, title: "The Creative Act: A Way of Being", author: "Rick Rubin",
    category: "Seni & Kreativitas", subcategory: "Kreativitas Berkarya",
    publisher: "Kepustakaan Populer Gramedia", year: 2024, isbn: "978-602-481-810-4", pages: 432,
    price: 165000, discountPrice: null, stock: 20, soldCount: 2090, addedDate: "2026-11-18",
    image: "assets/books-5/the-creative-act-a-way-of-being.jpg", isFeatured: true, isRecommended: true, isBestSeller: false, isNewArrival: true, isPromo: false, isPreOrder: false,
    description: "Meditasi puitis mengenai kepekaan artistik, proses menemukan ide, dan mencipta karya autentik."
  },
  {
    id: 253, title: "Dasar-Dasar Ilmu Politik", author: "Prof. Miriam Budiardjo",
    category: "Politik & Sosial", subcategory: "Filsafat Sosial",
    publisher: "Gramedia Pustaka Utama", year: 2023, isbn: "978-979-22-3494-7", pages: 540,
    price: 125000, discountPrice: null, stock: 28, soldCount: 2490, addedDate: "2026-10-14",
    image: "assets/books-5/dasar-dasar-ilmu-politik.jpg", isFeatured: false, isRecommended: true, isBestSeller: true, isNewArrival: false, isPromo: false, isPreOrder: false,
    description: "Buku pegangan utama mahasiswa ilmu politik mengenai konsep kekuasaan, demokrasi, konstitusi, dan partai politik."
  },
  {
    id: 254, title: "The Prince (Sang Penguasa)", author: "Niccolo Machiavelli",
    category: "Politik & Sosial", subcategory: "Filsafat Sosial",
    publisher: "Penerbit Narasi", year: 2023, isbn: "978-602-5792-44-1", pages: 168,
    price: 75000, discountPrice: null, stock: 26, soldCount: 1840, addedDate: "2026-10-19",
    image: "assets/books-5/the-price-sang-penguasa.jpg", isFeatured: false, isRecommended: false, isBestSeller: false, isNewArrival: false, isPromo: false, isPreOrder: false,
    description: "Risalah klasik Renaisans tentang realpolitik, strategi mempertahankan kekuasaan, dan stabilitas negara."
  },
  {
    id: 255, title: "Kontrak Sosial", author: "Jean-Jacques Rousseau",
    category: "Politik & Sosial", subcategory: "Filsafat Sosial",
    publisher: "Penerbit Narasi", year: 2023, isbn: "978-602-5792-55-7", pages: 204,
    price: 85000, discountPrice: null, stock: 22, soldCount: 1490, addedDate: "2026-10-23",
    image: "assets/books-5/kontrak-sosial.jpg", isFeatured: false, isRecommended: false, isBestSeller: false, isNewArrival: false, isPromo: false, isPreOrder: false,
    description: "Pemikiran Pencerahan mengenai kedaulatan rakyat, kehendak umum, dan legitimasi pemerintahan modern."
  },
  {
    id: 256, title: "Imagined Communities", author: "Benedict Anderson",
    category: "Politik & Sosial", subcategory: "Filsafat Sosial",
    publisher: "Insist Press", year: 2023, isbn: "978-979-3457-29-1", pages: 344,
    price: 118000, discountPrice: null, stock: 19, soldCount: 1620, addedDate: "2026-10-27",
    image: "assets/books-3/Imagined-Communities.jpg", isFeatured: false, isRecommended: true, isBestSeller: false, isNewArrival: false, isPromo: false, isPreOrder: false,
    description: "Kajian terkenal mengenai asal-usul dan penyebaran nasionalisme melalui media cetak dan bahasa."
  },
  {
    id: 257, title: "Dunia Sophie (Sejarah Filsafat)", author: "Jostein Gaarder",
    category: "Politik & Sosial", subcategory: "Filsafat Sosial",
    publisher: "Mizan", year: 2024, isbn: "978-979-433-855-1", pages: 800,
    price: 148000, discountPrice: 125800, stock: 27, soldCount: 3120, addedDate: "2026-11-08",
    image: "assets/books-3/dunia-sophie.jpg", isFeatured: true, isRecommended: true, isBestSeller: true, isNewArrival: false, isPromo: true, isPreOrder: false,
    description: "Novel pengantar sejarah filsafat Barat dari filsuf Yunani kuno hingga abad modern lewat korespondensi misterius."
  },
  {
    id: 258, title: "The Origins of Political Order", author: "Francis Fukuyama",
    category: "Politik & Sosial", subcategory: "Ekonomi Politik",
    publisher: "Kepustakaan Populer Gramedia", year: 2023, isbn: "978-602-481-311-6", pages: 640,
    price: 175000, discountPrice: null, stock: 14, soldCount: 1290, addedDate: "2026-10-16",
    image: "assets/books-1/The-Origins-of-Political-Order.jpg", isFeatured: false, isRecommended: false, isBestSeller: false, isNewArrival: false, isPromo: false, isPreOrder: false,
    description: "Sejarah evolusi institusi politik mulai dari masyarakat kesukuan hingga lahirnya negara hukum modern."
  },
  {
    id: 259, title: "How Democracies Die", author: "Steven Levitsky & Daniel Ziblatt",
    category: "Politik & Sosial", subcategory: "Ekonomi Politik",
    publisher: "Gramedia Pustaka Utama", year: 2023, isbn: "978-602-06-3129-5", pages: 312,
    price: 115000, discountPrice: null, stock: 21, soldCount: 1840, addedDate: "2026-11-01",
    image: "assets/books-5/How-Democracies-Die.jpg", isFeatured: false, isRecommended: true, isBestSeller: false, isNewArrival: false, isPromo: false, isPreOrder: false,
    description: "Mengulas bagaimana kemunduran demokrasi modern kerap terjadi secara perlahan melalui pelemahan norma institusional."
  },
  {
    id: 260, title: "The Narrow Corridor", author: "Daron Acemoglu & James A. Robinson",
    category: "Politik & Sosial", subcategory: "Ekonomi Politik",
    publisher: "Elex Media Komputindo", year: 2024, isbn: "978-623-00-4419-0", pages: 590,
    price: 168000, discountPrice: null, stock: 15, soldCount: 1380, addedDate: "2026-11-06",
    image: "assets/books-1/The-Narrow-Corridor.jpg", isFeatured: false, isRecommended: false, isBestSeller: false, isNewArrival: false, isPromo: false, isPreOrder: false,
    description: "Keseimbangan dinamis antara kekuatan negara dan masyarakat sipil sebagai kunci terjaganya kebebasan warga."
  },
  {
    id: 261, title: "Nalar Warga: Komunikasi Politik Digital", author: "Tim Kajian Publik",
    category: "Politik & Sosial", subcategory: "Refleksi Kebangsaan",
    publisher: "Penerbit Buku Kompas", year: 2025, isbn: "978-623-346-711-7", pages: 248,
    price: 108000, discountPrice: null, stock: 23, soldCount: 1120, addedDate: "2026-11-24",
    image: "assets/books-4/komunikasi-politik-digital.jpg", isFeatured: false, isRecommended: false, isBestSeller: false, isNewArrival: true, isPromo: false, isPreOrder: false,
    description: "Membedah ruang publik media sosial, polarisasi opini, serta pentingnya literasi informasi bagi pemilih muda."
  },
  {
    id: 262, title: "Pengantar Ilmu Hukum & Konstitusi", author: "Prof. Jimly Asshiddiqie",
    category: "Politik & Sosial", subcategory: "Refleksi Kebangsaan",
    publisher: "Rajawali Pers", year: 2023, isbn: "978-979-769-712-9", pages: 372,
    price: 132000, discountPrice: null, stock: 18, soldCount: 1410, addedDate: "2026-10-11",
    image: "assets/books-5/pengantar-ilmu-hukum.jpg", isFeatured: false, isRecommended: false, isBestSeller: false, isNewArrival: false, isPromo: false, isPreOrder: false,
    description: "Konsep negara hukum, hak asasi manusia, dan ketatanegaraan Indonesia bagi mahasiswa hukum dan politik."
  },
  {
    id: 265, title: "9 dari Nadira (Edisi Revisi)", author: "Leila S. Chudori",
    category: "Fiksi & Sastra", subcategory: "Sastra Indonesia",
    publisher: "Kepustakaan Populer Gramedia", year: 2026, isbn: "978-602-481-920-0", pages: 312,
    price: 115000, discountPrice: null, stock: 24, soldCount: 420, addedDate: "2026-12-03",
    image: "assets/books-5/9-dari-Nadira.png", isFeatured: true, isRecommended: true, isBestSeller: false, isNewArrival: true, isPromo: false, isPreOrder: false,
    description: "Sembilan kisah saling bertaut tentang Nadira Suwandi, seorang jurnalis muda yang mencari jati diri dan berdamai dengan tragedi keluarganya."
  },
  {
    id: 266, title: "The Way of Kings", author: "Brandon Sanderson",
    category: "Novel", subcategory: "Fantasi & Petualangan",
    publisher: "Noura Books", year: 2026, isbn: "978-623-242-480-7", pages: 1008,
    price: 189000, discountPrice: null, stock: 24, soldCount: 540, addedDate: "2026-12-04",
    image: "assets/books-1/The-Way-of-Kings.jpg", isFeatured: true, isRecommended: true, isBestSeller: true, isNewArrival: true, isPromo: false, isPreOrder: false,
    description: "Jilid pembuka seri fantasi epik The Stormlight Archive tentang dunia Roshar yang dilanda badai dahsyat, perjuangan Kaladin, Dalinar, dan para Knight Radiant."
  },
  {
    id: 267, title: "Slow Productivity", author: "Cal Newport",
    category: "Pengembangan Diri", subcategory: "Kebiasaan & Produktivitas",
    publisher: "Gramedia Pustaka Utama", year: 2026, isbn: "978-602-06-6412-5", pages: 256,
    price: 112000, discountPrice: null, stock: 24, soldCount: 390, addedDate: "2026-12-03",
    image: "assets/books-1/Slow-Productivity.jpg", isFeatured: false, isRecommended: true, isBestSeller: false, isNewArrival: true, isPromo: false, isPreOrder: false,
    description: "Tiga prinsip kerja bermakna tanpa kelelahan: kurangi beban paralel, bekerja pada ritme alami, dan fokus pada kualitas hasil jangka panjang."
  },
  {
    id: 268, title: "The Almanack of Naval Ravikant", author: "Eric Jorgenson",
    category: "Bisnis & Ekonomi", subcategory: "Kewirausahaan",
    publisher: "Elex Media Komputindo", year: 2026, isbn: "978-623-00-6102-8", pages: 242,
    price: 105000, discountPrice: 89250, stock: 24, soldCount: 480, addedDate: "2026-12-04",
    image: "assets/books-1/The-Almanack-of-Naval-Ravikant.jpg", isFeatured: false, isRecommended: true, isBestSeller: false, isNewArrival: true, isPromo: true, isPreOrder: false,
    description: "Kumpulan pemikiran Naval Ravikant mengenai cara membangun kekayaan melalui leverage, keahlian spesifik, serta meraih ketenangan pikiran."
  },
  {
    id: 270, title: "The Forty Rules of Love", author: "Elif Shafak",
    category: "Agama & Spiritualitas", subcategory: "Refleksi Hati",
    publisher: "Bentang Pustaka", year: 2026, isbn: "978-623-186-312-6", pages: 536,
    price: 135000, discountPrice: 114750, stock: 24, soldCount: 510, addedDate: "2026-12-04",
    image: "assets/books-1/The-Forty-Rules-of-Love.jpg", isFeatured: true, isRecommended: true, isBestSeller: false, isNewArrival: true, isPromo: true, isPreOrder: false,
    description: "Pertemuan spiritual antara penyair Jalaluddin Rumi dan Syams dari Tabriz yang mengajarkan empat puluh kaidah cinta kasih dan ketulusan hati."
  },
  {
    id: 272, title: "Spy x Family Vol. 13 (Edisi Khusus)", author: "Tatsuya Endo",
    category: "Komik & Manga", subcategory: "Komedi & Keluarga",
    publisher: "Elex Media Komputindo", year: 2026, isbn: "978-623-00-6210-0", pages: 208,
    price: 55000, discountPrice: null, stock: 24, soldCount: 680, addedDate: "2026-12-04",
    image: "assets/books-5/Spy-x-Family-Vol-13.jpg", isFeatured: false, isRecommended: true, isBestSeller: true, isNewArrival: true, isPromo: false, isPreOrder: false,
    description: "Misi baru keluarga Forger di Akademi Eden dan rahasia masa lalu Twilight yang menguji kekompakan Loid, Yor, dan Anya."
  },
  {
    id: 276, title: "The Anxious Generation", author: "Jonathan Haidt",
    category: "Politik & Sosial", subcategory: "Filsafat Sosial",
    publisher: "Kepustakaan Populer Gramedia", year: 2026, isbn: "978-602-481-940-8", pages: 420,
    price: 148000, discountPrice: 125800, stock: 24, soldCount: 530, addedDate: "2026-12-04",
    image: "assets/books-5/The-Anxious-Generation.jpg", isFeatured: true, isRecommended: true, isBestSeller: false, isNewArrival: true, isPromo: true, isPreOrder: false,
    description: "Riset sosial mengenai pergeseran masa kanak-kanak berbasis bermain ke kehidupan berbasis ponsel pintar serta dampaknya bagi kesehatan mental generasi muda."
  },
  {
    id: 277, title: "Dompet Ayah Sepatu Ibu", author: "J.S. Khairen",
    category: "Novel", subcategory: "Fiksi Keluarga",
    publisher: "Grasindo", year: 2023, isbn: "978-602-05-3056-7", pages: 214,
    price: 92000, discountPrice: 78200, stock: 34, soldCount: 2840, addedDate: "2026-12-04",
    image: "assets/books-3/dompet-ayah-sepatu-ibu.jpg", isFeatured: true, isRecommended: true, isBestSeller: true, isNewArrival: true, isPromo: true, isPreOrder: false,
    description: "Kisah mengharukan tentang perjuangan Asrul dan Zenna di kaki Gunung Marapi-Singgalang yang berbekal doa orang tua, kerja keras, dan harga diri dalam mengejar masa depan."
  },
  {
    id: 279, title: "Konspirasi Alam Semesta", author: "Fiersa Besari",
    category: "Novel", subcategory: "Romansa & Musik",
    publisher: "Mediakita", year: 2021, isbn: "978-979-794-535-0", pages: 244,
    price: 88000, discountPrice: 74800, stock: 31, soldCount: 2490, addedDate: "2026-12-02",
    image: "assets/books-4/konspirasi-alam-semesta.jpg", isFeatured: false, isRecommended: true, isBestSeller: true, isNewArrival: false, isPromo: true, isPreOrder: false,
    description: "Pertemuan tidak terduga antara Juang Astrajingga dan Ana Tidae yang membawa perjalanan rasa, perjuangan hidup, dan album musik bertema kisah mereka."
  },
  {
    id: 280, title: "Orang-Orang Biasa", author: "Andrea Hirata",
    category: "Novel", subcategory: "Drama & Satir",
    publisher: "Bentang Pustaka", year: 2022, isbn: "978-602-291-524-9", pages: 264,
    price: 94000, discountPrice: null, stock: 27, soldCount: 2180, addedDate: "2026-12-01",
    image: "assets/books-4/orang-orang-biasa.jpg", isFeatured: false, isRecommended: true, isBestSeller: false, isNewArrival: false, isPromo: false, isPreOrder: false,
    description: "Cerita hangat nan jenaka tentang sepuluh sahabat sederhana yang merencanakan aksi nekat demi membiayai kuliah anak mereka di fakultas kedokteran."
  },
  {
    id: 281, title: "Rapijali 1: Mencari", author: "Dee Lestari",
    category: "Novel", subcategory: "Young Adult & Musik",
    publisher: "Bentang Pustaka", year: 2021, isbn: "978-602-291-770-0", pages: 368,
    price: 112000, discountPrice: 95200, stock: 28, soldCount: 1960, addedDate: "2026-11-30",
    image: "assets/books-5/rapijali-mencari.jpg", isFeatured: false, isRecommended: true, isBestSeller: false, isNewArrival: true, isPromo: true, isPreOrder: false,
    description: "Ping, gadis berbakat musik dari Pantai Batu Karas, harus beradaptasi dengan kehidupan ibu kota sekaligus mencari jati diri dan nada sejatinya."
  },
  {
    id: 282, title: "Seporsi Mie Ayam Sebelum Mati", author: "Brian Khrisna",
    category: "Fiksi & Sastra", subcategory: "Fiksi Kontemporer",
    publisher: "Grasindo", year: 2025, isbn: "978-602-05-3182-3", pages: 224,
    price: 96000, discountPrice: null, stock: 40, soldCount: 3120, addedDate: "2026-12-04",
    image: "assets/books-5/seporsi-mie-ayam-sebelum-mati.jpg", isFeatured: true, isRecommended: true, isBestSeller: true, isNewArrival: true, isPromo: false, isPreOrder: false,
    description: "Kisah Ale yang kehilangan semangat hidup hingga memutuskan menyantap seporsi mie ayam sebagai keinginan terakhir, sebelum kejadian-kejadian kecil mengubah hatinya."
  },
  {
    id: 283, title: "The Catcher in the Rye", author: "J.D. Salinger",
    category: "Fiksi & Sastra", subcategory: "Klasik Dunia",
    publisher: "Banana", year: 2022, isbn: "978-979-1079-58-7", pages: 277,
    price: 105000, discountPrice: null, stock: 22, soldCount: 1740, addedDate: "2026-11-28",
    image: "assets/books-1/the-catcher-in-the-rye.jpg", isFeatured: false, isRecommended: true, isBestSeller: false, isNewArrival: false, isPromo: false, isPreOrder: false,
    description: "Karya klasik sastra modern tentang pengembaraan tiga hari Holden Caulfield di New York yang memotret kegelisahan remaja dan pencarian ketulusan."
  },
  {
    id: 284, title: "The Girl on the Train", author: "Paula Hawkins",
    category: "Novel", subcategory: "Misteri & Thriller",
    publisher: "Gramedia Pustaka Utama", year: 2022, isbn: "978-602-03-2899-7", pages: 416,
    price: 118000, discountPrice: 100300, stock: 26, soldCount: 2340, addedDate: "2026-11-29",
    image: "assets/books-1/the-girl-on-the-train.jpg", isFeatured: false, isRecommended: true, isBestSeller: true, isNewArrival: false, isPromo: true, isPreOrder: false,
    description: "Novel thriller psikologis tentang Rachel yang setiap pagi menatap kehidupan pasangan sempurna dari jendela kereta komuter, hingga suatu hari ia menyaksikan sesuatu yang mengejutkan."
  },
  {
    id: 285, title: "Be My Cupcakes", author: "Anggita Eka Putri Aulia",
    category: "Novel", subcategory: "Adaptasi Alternative Universe (AU)",
    publisher: "Loveable", year: 2022, isbn: "978-623-310-066-3", pages: 280,
    price: 99000, discountPrice: 84150, stock: 34, soldCount: 4120, addedDate: "2026-12-05",
    image: "assets/books-2/Be-My-Cupcakes.jpg", isFeatured: true, isRecommended: true, isBestSeller: true, isNewArrival: true, isPromo: true, isPreOrder: false,
    description: "Kisah Olive Eravellin (23), penjaga toko kue keluarga sekaligus fangirl berat band The Osward dan gitarisnya, Gavin. Setelah gagal mendapat tiket konser dan memergoki kekasihnya Marvin berselingkuh, curhatan Olive di Twitter justru terbaca oleh Gavin dan memicu hubungan backstreet penuh lika-liku."
  },
  {
    id: 286, title: "3726 MDPL", author: "Nurwina Sari",
    category: "Novel", subcategory: "Adaptasi Alternative Universe (AU)",
    publisher: "Romancious", year: 2024, isbn: "978-623-310-214-8", pages: 288,
    price: 99000, discountPrice: 89100, stock: 38, soldCount: 5480, addedDate: "2026-12-05",
    image: "assets/books-2/3726-mdpl.jpg", isFeatured: true, isRecommended: true, isBestSeller: true, isNewArrival: true, isPromo: true, isPreOrder: false,
    description: "Berlatar pendakian Gunung Rinjani setinggi 3.726 meter, kisah romansa dewasa muda antara Rangga Raja dan Andini Hangura ini meramu ambisi, luka masa lalu, dan kehangatan cinta di tengah kabut pegunungan."
  },
  {
    id: 287, title: "Malioboro at Midnight", author: "Skysphire",
    category: "Novel", subcategory: "Adaptasi Alternative Universe (AU)",
    publisher: "Bukune", year: 2023, isbn: "978-602-220-489-3", pages: 344,
    price: 99000, discountPrice: 84150, stock: 30, soldCount: 4890, addedDate: "2026-12-05",
    image: "assets/books-4/Malioboro-at-Midnight.jpg", isFeatured: true, isRecommended: true, isBestSeller: true, isNewArrival: false, isPromo: true, isPreOrder: false,
    description: "Berlatar malam-malam syahdu Yogyakarta, novel adaptasi AU ini mengikuti pertemuan Malioboro Hartigan dan Serana Nigitha yang sama-sama memendam kesepian, menyembuhkan patah hati di sudut kota penuh kenangan."
  },
  {
    id: 288, title: "Dikta & Hukum", author: "Dhia'an Farah",
    category: "Novel", subcategory: "Adaptasi Alternative Universe (AU)",
    publisher: "Asoka Aksara x Loveable", year: 2021, isbn: "978-623-310-018-2", pages: 388,
    price: 99000, discountPrice: null, stock: 28, soldCount: 6210, addedDate: "2026-12-05",
    image: "assets/books-3/dikta-dan-hukum.jpg", isFeatured: true, isRecommended: true, isBestSeller: true, isNewArrival: false, isPromo: false, isPreOrder: false,
    description: "Adaptasi AU Twitter fenomenal tentang Dikta, mahasiswa hukum tingkat akhir yang cerdas dan disiplin, serta Nadhira, siswi kelas 12 yang ceroboh. Di balik perjodohan keluarga mereka, Dikta menyimpan rahasia penyakit berat dan daftar keinginan terakhir."
  },
  {
    id: 289, title: "Eccedentesiast", author: "ItaKrn",
    category: "Novel", subcategory: "Adaptasi Alternative Universe (AU)",
    publisher: "Akad", year: 2022, isbn: "978-623-984-112-6", pages: 340,
    price: 99000, discountPrice: 89100, stock: 26, soldCount: 4320, addedDate: "2026-12-05",
    image: "assets/books-3/Eccedentesiast.jpg", isFeatured: false, isRecommended: true, isBestSeller: true, isNewArrival: false, isPromo: true, isPreOrder: false,
    description: "Canva Narendra, anggota geng Diamond, terus belajar keras demi meraih kasih sayang kedua orang tuanya sambil menyembunyikan sakit gagal ginjal kronis, ditemani oleh Aily yang selalu menjadi rumah baginya."
  },
  {
    id: 290, title: "Dia Angkasa", author: "Nurwina Sari",
    category: "Novel", subcategory: "Adaptasi Alternative Universe (AU)",
    publisher: "Romancious", year: 2021, isbn: "978-623-310-035-9", pages: 412,
    price: 105000, discountPrice: null, stock: 32, soldCount: 5190, addedDate: "2026-12-05",
    image: "assets/books-3/Dia-Angkasa.jpg", isFeatured: true, isRecommended: true, isBestSeller: true, isNewArrival: false, isPromo: false, isPreOrder: false,
    description: "Angkasa Naufal Merapi dikenal sebagai ketua perkumpulan SATROVA yang disegani di SMA Andromeda, hingga kehadiran Aurelani Aurora—gadis berbandana biru yang keras kepala—perlahan mengubah dunianya."
  },
  {
    id: 291, title: "Azzamine", author: "Sophie Aulia",
    category: "Novel", subcategory: "Adaptasi Alternative Universe (AU)",
    publisher: "Bukune", year: 2022, isbn: "978-602-220-452-7", pages: 368,
    price: 99000, discountPrice: 84150, stock: 29, soldCount: 4760, addedDate: "2026-12-05",
    image: "assets/books-2/Azzamine.jpg", isFeatured: false, isRecommended: true, isBestSeller: true, isNewArrival: false, isPromo: true, isPreOrder: false,
    description: "Haura Jasmine yang tomboy dan telah menjalin hubungan dengan Deka mendadak dihadapkan pada perjodohan bersama Raden Azzam Al-Baihaqi, seorang hafiz lulusan Al-Azhar Kairo yang lembut dan sabar."
  },
  {
    id: 292, title: "Hello, Cello", author: "Nadia Ristivani",
    category: "Novel", subcategory: "Adaptasi Alternative Universe (AU)",
    publisher: "Bukune", year: 2022, isbn: "978-602-220-467-1", pages: 320,
    price: 95000, discountPrice: null, stock: 25, soldCount: 3890, addedDate: "2026-12-05",
    image: "assets/books-3/hello-cello.jpg", isFeatured: false, isRecommended: true, isBestSeller: true, isNewArrival: false, isPromo: false, isPreOrder: false,
    description: "Komedi romantis tentang Helga, penulis dengan trauma masa lalu, yang tak sengaja berkenalan dengan mahasiswa populer bernama Marcello (Cello) berawal dari sebuah pesan salah kirim."
  },
  {
    id: 293, title: "Hilmy Milan", author: "Nadia Ristivani",
    category: "Novel", subcategory: "Adaptasi Alternative Universe (AU)",
    publisher: "Bukune", year: 2021, isbn: "978-602-220-421-3", pages: 312,
    price: 95000, discountPrice: 80750, stock: 24, soldCount: 3640, addedDate: "2026-12-05",
    image: "assets/books-3/Hilmy-Milan.jpg", isFeatured: false, isRecommended: true, isBestSeller: true, isNewArrival: false, isPromo: true, isPreOrder: false,
    description: "Hilmy Ram Fahreza yang jenaka dan penuh percaya diri berjuang meluluhkan hati Milan Alessandra Camarro, mahasiswi cerdas dari keluarga mapan yang sulit didekati."
  },
  {
    id: 294, title: "Bandung After Rain", author: "Wulan Nur Amalia",
    category: "Novel", subcategory: "Adaptasi Alternative Universe (AU)",
    publisher: "Black Swan Books", year: 2024, isbn: "978-623-819-042-7", pages: 304,
    price: 99000, discountPrice: null, stock: 31, soldCount: 4050, addedDate: "2026-12-05",
    image: "assets/books-2/Bandung-After-Rain.jpg", isFeatured: true, isRecommended: true, isBestSeller: true, isNewArrival: true, isPromo: false, isPreOrder: false,
    description: "Di tengah rintik hujan Bandung, Hemachandra (Hema) dan Rania Azalea (Ra) harus menerima kenyataan berpisah menjelang hari jadi ketujuh mereka—sebuah kisah hangat tentang rindu, penerimaan, dan kota kenangan."
  },
  {
    id: 295, title: "00.00", author: "Ameylia Falensia",
    category: "Novel", subcategory: "Adaptasi Alternative Universe (AU)",
    publisher: "Loveable", year: 2021, isbn: "978-623-310-301-5", pages: 364,
    price: 109000, discountPrice: 92650, stock: 28, soldCount: 680, addedDate: "2026-12-05",
    image: "assets/books-2/00.00.jpg", isFeatured: true, isRecommended: true, isBestSeller: true, isNewArrival: false, isPromo: true, isPreOrder: false,
    description: "Novel adaptasi AU tentang Lengkara Putri Langit (Kara) yang berjuang menghadapi perlakuan dingin saudara tirinya, Nilam, sembari menemukan perlindungan tulus dari Masnaka Restu Putra (Naka)."
  },
  {
    id: 296, title: "Areksa", author: "ItaKrn",
    category: "Novel", subcategory: "Adaptasi Alternative Universe (AU)",
    publisher: "Akad", year: 2021, isbn: "978-623-984-215-4", pages: 356,
    price: 105000, discountPrice: null, stock: 26, soldCount: 540, addedDate: "2026-12-05",
    image: "assets/books-2/areksa.jpg", isFeatured: true, isRecommended: true, isBestSeller: true, isNewArrival: false, isPromo: false, isPreOrder: false,
    description: "Mengisahkan Areksa Dirgantara, ketua OSIS sekaligus wakil ketua geng Diamond di SMA Taruna Bakti, dan sahabat kecilnya Ilona (Ona) yang menavigasi luka keluarga serta perbedaan keyakinan."
  },
  {
    id: 297, title: "Angkasa dan 56 Hari", author: "Destashya WDP",
    category: "Novel", subcategory: "Adaptasi Alternative Universe (AU)",
    publisher: "Akad", year: 2022, isbn: "978-623-984-239-0", pages: 336,
    price: 99000, discountPrice: 84150, stock: 30, soldCount: 495, addedDate: "2026-12-05",
    image: "assets/books-2/Angkasa-dan-56-Hari.jpg", isFeatured: false, isRecommended: true, isBestSeller: true, isNewArrival: false, isPromo: true, isPreOrder: false,
    description: "Kisah Nadine Jedvanna dan sahabat masa kecilnya Angkasa Dirgantara yang menyatakan cinta setelah 15 tahun bersama, namun menghilang dua tahun dan kembali membawa kenyataan baru bersama kembarannya."
  },
  {
    id: 298, title: "Alster Lake", author: "Auryn Vientania",
    category: "Novel", subcategory: "Adaptasi Alternative Universe (AU)",
    publisher: "Bukune", year: 2022, isbn: "978-602-220-519-7", pages: 348,
    price: 108000, discountPrice: null, stock: 25, soldCount: 510, addedDate: "2026-12-05",
    image: "assets/books-2/Alster-Lake.jpg", isFeatured: true, isRecommended: true, isBestSeller: true, isNewArrival: false, isPromo: false, isPreOrder: false,
    description: "Alea Khiar tak sengaja meninggalkan buku Alster Lake miliknya di perpustakaan, yang justru ditemukan dan dikembalikan langsung oleh sang penulis, Dean Bjorn—membuka persahabatan hangat lintas budaya Jerman."
  },
  {
    id: 299, title: "Untitled", author: "Dhiya Azkia",
    category: "Novel", subcategory: "Adaptasi Alternative Universe (AU)",
    publisher: "Bumifiksi", year: 2023, isbn: "978-623-851-094-2", pages: 328,
    price: 99000, discountPrice: 84150, stock: 29, soldCount: 620, addedDate: "2026-12-05",
    image: "assets/books-1/Untitled.jpg", isFeatured: true, isRecommended: true, isBestSeller: true, isNewArrival: false, isPromo: true, isPreOrder: false,
    description: "Adaptasi AU populer karya @jeonavia tentang dinamika persahabatan, rahasia masa remaja, dan romansa manis-getir para siswa di SMA Bahureksa."
  },
  {
    id: 300, title: "Iyan Bukan Anak Tengah", author: "Armaraher",
    category: "Novel", subcategory: "Adaptasi Alternative Universe (AU)",
    publisher: "Penerbit Akad", year: 2023, isbn: "978-623-984-261-1", pages: 316,
    price: 99000, discountPrice: null, stock: 31, soldCount: 575, addedDate: "2026-12-05",
    image: "assets/books-3/iyan-bukan-anak-tengah.jpg", isFeatured: false, isRecommended: true, isBestSeller: true, isNewArrival: false, isPromo: false, isPreOrder: false,
    description: "Novel adaptasi AU yang menguras emosi tentang posisi anak tengah dalam keluarga, pergulatan batin mencari pengakuan, dan proses memaafkan luka di rumah sendiri."
  },
  {
    id: 301, title: "Mahika", author: "Aya",
    category: "Novel", subcategory: "Adaptasi Alternative Universe (AU)",
    publisher: "Nexterday Publisher", year: 2023, isbn: "978-623-890-118-3", pages: 332,
    price: 104000, discountPrice: null, stock: 27, soldCount: 460, addedDate: "2026-12-05",
    image: "assets/books-4/mahika.jpg", isFeatured: false, isRecommended: true, isBestSeller: true, isNewArrival: false, isPromo: false, isPreOrder: false,
    description: "Kisah adaptasi AU penuh ketegangan emosional tentang cinta segitiga antara Aksara Mahari, Deehan Dhaninjaya, dan Sadhara Dhaneswari yang harus memilih antara kesetiaan dan kata hati."
  },
  {
    id: 302, title: "2,578.0 KM", author: "Ayu Nugraheni",
    category: "Novel", subcategory: "Adaptasi Alternative Universe (AU)",
    publisher: "Loveable", year: 2023, isbn: "978-623-310-142-4", pages: 312,
    price: 99000, discountPrice: 84150, stock: 28, soldCount: 3420, addedDate: "2026-12-05",
    image: "assets/books-2/2,578,0-km.jpg", isFeatured: true, isRecommended: true, isBestSeller: true, isNewArrival: false, isPromo: true, isPreOrder: false,
    description: "Kisah Juni yang tetap nekat berangkat solo traveling ke Eropa setelah putus cinta tepat sepekan sebelum keberangkatan, lalu bertemu Elio—pria yang menemukan jurnal perjalanannya dan menemani proses penyembuhan hatinya."
  },
  {
    id: 303, title: "We Shouldn't Be Like This", author: "Aqiela",
    category: "Novel", subcategory: "Adaptasi Alternative Universe (AU)",
    publisher: "Bukune", year: 2023, isbn: "978-602-220-498-5", pages: 336,
    price: 99000, discountPrice: null, stock: 25, soldCount: 2980, addedDate: "2026-12-05",
    image: "assets/books-1/we-should'nt-be-like-this.jpg", isFeatured: false, isRecommended: true, isBestSeller: true, isNewArrival: true, isPromo: false, isPreOrder: false,
    description: "Berawal dari insiden atribut OSPEK mahasiswa baru yang tertinggal, Ghyani Asmaeera terus dipertemukan oleh kebetulan-kebetulan hangat bersama Dwiki Ersya di Semarang—membuka dinamika kedekatan yang manis sekaligus penuh keraguan."
  },
  {
    id: 304, title: "Dreamcatcher", author: "Nabila Rutami",
    category: "Novel", subcategory: "Adaptasi Alternative Universe (AU)",
    publisher: "Bukune", year: 2023, isbn: "978-602-220-505-0", pages: 324,
    price: 99000, discountPrice: 89100, stock: 24, soldCount: 2740, addedDate: "2026-12-05",
    image: "assets/books-3/dreamcatcher.jpg", isFeatured: false, isRecommended: true, isBestSeller: false, isNewArrival: true, isPromo: true, isPreOrder: false,
    description: "Separuh hidup Ila dihabiskan bersama Tanaya Respati Adinugroho (Tresa) dari sahabat menjadi pasangan suami istri, namun di luar harapan mereka justru harus berhadapan dengan kenyataan berpisah di depan hakim."
  },
  {
    id: 305, title: "Mariposa", author: "Luluk HF",
    category: "Novel", subcategory: "Adaptasi Wattpad & Fiksi Populer",
    publisher: "Coconut Books", year: 2018, isbn: "978-602-5508-61-5", pages: 482,
    price: 99000, discountPrice: 84150, stock: 42, soldCount: 7850, addedDate: "2026-12-05",
    image: "assets/books-4/mariposa.jpg", isFeatured: true, isRecommended: true, isBestSeller: true, isNewArrival: false, isPromo: true, isPreOrder: false,
    description: "Natasha Kay Loovi (Acha), gadis cantik nan cerdas, berjuang gigih meluluhkan hati Iqbal Guanna Freedman yang dingin seperti es—bagaikan mengejar kupu-kupu (mariposa) yang selalu menghindar saat didekati."
  },
  {
    id: 306, title: "Antares", author: "Rweinda",
    category: "Novel", subcategory: "Adaptasi Wattpad & Fiksi Populer",
    publisher: "Coconut Books", year: 2020, isbn: "978-623-7439-52-3", pages: 372,
    price: 99000, discountPrice: null, stock: 36, soldCount: 6410, addedDate: "2026-12-05",
    image: "assets/books-2/antares.jpg", isFeatured: true, isRecommended: true, isBestSeller: true, isNewArrival: false, isPromo: false, isPreOrder: false,
    description: "Antares Sebastian Aldevaro, ketua geng motor Calderioz yang disegani di SMA Erlangga, harus berurusan dengan Zeanne Queensha Bratadikara (Zea)—siswi pindahan pemberani yang diam-diam menyimpan misi rahasia."
  },
  {
    id: 307, title: "Galaksi", author: "Poppi Pertiwi",
    category: "Novel", subcategory: "Adaptasi Wattpad & Fiksi Populer",
    publisher: "Coconut Books", year: 2018, isbn: "978-602-5508-22-6", pages: 484,
    price: 99000, discountPrice: 84150, stock: 34, soldCount: 5920, addedDate: "2026-12-05",
    image: "assets/books-3/Galaksi.jpg", isFeatured: false, isRecommended: true, isBestSeller: true, isNewArrival: false, isPromo: true, isPreOrder: false,
    description: "Galaksi Aldebaran, pemimpin geng Ravispa yang dikenal keras di SMA Ganesha, dipertemukan dengan Kejora, siswi Paskibra berpendirian teguh yang berani menentangnya dan mewarnai masa putih abu-abu penuh konflik."
  },
  {
    id: 308, title: "Septihan", author: "Poppi Pertiwi",
    category: "Novel", subcategory: "Adaptasi Wattpad & Fiksi Populer",
    publisher: "Coconut Books", year: 2020, isbn: "978-623-7439-29-5", pages: 468,
    price: 99000, discountPrice: null, stock: 30, soldCount: 5110, addedDate: "2026-12-05",
    image: "assets/books-5/Septihan.jpg", isFeatured: false, isRecommended: true, isBestSeller: true, isNewArrival: false, isPromo: false, isPreOrder: false,
    description: "Kisah Septian Aidan Nugroho, siswa berprestasi yang pendiam dan misterius, ketika didekati Jihan Halana yang ekspresif. Untuk menjawab perasaan Jihan, Septian mengajukan satu syarat berat: meraih peringkat pertama."
  },
  {
    id: 309, title: "Mozachiko", author: "Poppi Pertiwi",
    category: "Novel", subcategory: "Adaptasi Wattpad & Fiksi Populer",
    publisher: "Loveable", year: 2019, isbn: "978-602-5406-94-2", pages: 380,
    price: 95000, discountPrice: 80750, stock: 29, soldCount: 4670, addedDate: "2026-12-05",
    image: "assets/books-4/Mozachiko.jpg", isFeatured: false, isRecommended: true, isBestSeller: true, isNewArrival: false, isPromo: true, isPreOrder: false,
    description: "Moza yang ceria dan pantang menyerah nekat menantang Chiko, cowok paling keras kepala di SMA Rajawali, untuk berpacaran sebulan—tanpa menyangka Chiko justru menyimpan rasa kepada Nency, adik tirinya sendiri."
  },
  {
    id: 310, title: "Teluk Alaska", author: "Eka Aryani",
    category: "Novel", subcategory: "Adaptasi Wattpad & Fiksi Populer",
    publisher: "Coconut Books", year: 2019, isbn: "978-602-5508-95-0", pages: 408,
    price: 99000, discountPrice: null, stock: 33, soldCount: 5340, addedDate: "2026-12-05",
    image: "assets/books-1/Teluk-Alaska.jpg", isFeatured: false, isRecommended: true, isBestSeller: true, isNewArrival: false, isPromo: false, isPreOrder: false,
    description: "Anastasia Mysha (Ana), siswi pendiam korban perundungan, kembali bertemu sahabat masa kecilnya Alister Raygan yang kini berubah menjadi sosok kasar—ibarat pertemuan dua lautan di Teluk Alaska yang sulit menyatu."
  },
  {
    id: 311, title: "Argantara", author: "Falistiyana",
    category: "Novel", subcategory: "Adaptasi Wattpad & Fiksi Populer",
    publisher: "Penerbit Galaxy", year: 2021, isbn: "978-623-959-142-7", pages: 364,
    price: 99000, discountPrice: 84150, stock: 28, soldCount: 4820, addedDate: "2026-12-05",
    image: "assets/books-2/Argantara.jpg", isFeatured: false, isRecommended: true, isBestSeller: true, isNewArrival: false, isPromo: true, isPreOrder: false,
    description: "Demi memenuhi wasiat keluarga, Argantara Reynad sang ketua geng motor Agberos terpaksa menjalani pernikahan dini dengan Syera Jehani, mantan wakil ketua OSIS yang disiplin dan tak pernah akur dengannya."
  },
  {
    id: 312, title: "Samuel", author: "ItaKrn",
    category: "Novel", subcategory: "Adaptasi Wattpad & Fiksi Populer",
    publisher: "Akad", year: 2021, isbn: "978-623-956-884-9", pages: 388,
    price: 99000, discountPrice: null, stock: 31, soldCount: 4590, addedDate: "2026-12-05",
    image: "assets/books-5/samuel.jpg", isFeatured: false, isRecommended: true, isBestSeller: true, isNewArrival: false, isPromo: false, isPreOrder: false,
    description: "Samuel Erlangga, ketua geng motor Diamond yang tegas, menerima perjodohan masa kecil dengan Azura sembari berjuang melindungi Azura dari ancaman musuh bisnis keluarga dan berdamai dengan trauma masa lalu."
  },
  {
    id: 313, title: "A+", author: "Ananda Putri",
    category: "Novel", subcategory: "Adaptasi Wattpad & Fiksi Populer",
    publisher: "Loveable x Romancious", year: 2021, isbn: "978-623-310-004-5", pages: 392,
    price: 99000, discountPrice: 89100, stock: 27, soldCount: 4180, addedDate: "2026-12-05",
    image: "assets/books-2/A+.jpg", isFeatured: true, isRecommended: true, isBestSeller: true, isNewArrival: false, isPromo: true, isPreOrder: false,
    description: "Di sekolah elit SMA Bina Indonesia dengan sistem peringkat paralel yang kejam, siswi pindahan Kalypso Dirgantari (Kai) bergabung bersama empat siswa jenius untuk membongkar rahasia kelam di balik sistem sekolah mereka."
  },
  {
    id: 314, title: "Kata", author: "Rintik Sedu",
    category: "Novel", subcategory: "Romansa & Kehidupan",
    publisher: "GagasMedia", year: 2018, isbn: "978-979-780-932-4", pages: 396,
    price: 99000, discountPrice: 84150, stock: 35, soldCount: 6890, addedDate: "2026-12-05",
    image: "assets/books-4/Kata.jpg", isFeatured: true, isRecommended: true, isBestSeller: true, isNewArrival: false, isPromo: true, isPreOrder: false,
    description: "Binta Dineschara hidup di antara dua pilihan: Biru yang meninggalkan kenangan mendalam di Banda Neira, dan Nugraha yang sabar menawarkan masa depan—hingga keduanya harus belajar berdamai dengan kata yang tak terucap."
  },
  {
    id: 315, title: "Geez & Ann", author: "Rintik Sedu",
    category: "Novel", subcategory: "Romansa & Kehidupan",
    publisher: "GagasMedia", year: 2017, isbn: "978-979-780-909-6", pages: 268,
    price: 88000, discountPrice: null, stock: 32, soldCount: 6150, addedDate: "2026-12-05",
    image: "assets/books-3/Geez-dan-Ann.jpg", isFeatured: false, isRecommended: true, isBestSeller: true, isNewArrival: false, isPromo: false, isPreOrder: false,
    description: "Perjalanan cinta Keana Amanda (Ann) yang mendambakan kepastian bersama Gazza Cahyadi (Geez) yang misterius, diuji jarak Jakarta–Berlin, rahasia, serta proses pendewasaan diri untuk merelakan mimpi."
  },
  {
    id: 316, title: "Dear Nathan", author: "Erisca Febriani",
    category: "Novel", subcategory: "Adaptasi Wattpad & Fiksi Populer",
    publisher: "Best Media", year: 2016, isbn: "978-602-6940-14-8", pages: 528,
    price: 99000, discountPrice: 84150, stock: 38, soldCount: 7420, addedDate: "2026-12-05",
    image: "assets/books-3/Dear-Nathan.jpg", isFeatured: true, isRecommended: true, isBestSeller: true, isNewArrival: false, isPromo: true, isPreOrder: false,
    description: "Pertemuan tak terduga di gerbang belakang sekolah mendekatkan Salma Alvira, siswi pindahan teladan, dengan Nathan yang hobi membuat ulah—mengawali kisah cinta remaja yang saling menguatkan dan mengubah satu sama lain."
  },
  {
    id: 317, title: "Kisah untuk Geri", author: "Erisca Febriani",
    category: "Novel", subcategory: "Adaptasi Wattpad & Fiksi Populer",
    publisher: "KataDepan", year: 2019, isbn: "978-623-7567-00-4", pages: 388,
    price: 99000, discountPrice: null, stock: 26, soldCount: 4410, addedDate: "2026-12-05",
    image: "assets/books-4/Kisah-untuk-Geri.jpg", isFeatured: false, isRecommended: true, isBestSeller: true, isNewArrival: false, isPromo: false, isPreOrder: false,
    description: "Ketika keluarganya mendadak bangkrut, Dinda Kamalia meminta Geri Alfian Putra—cowok pembuat onar yang membencinya—untuk pura-pura berpacaran, memicu hubungan kontrak yang berubah menjadi kisah penuh rasa dan luka."
  },
  {
    id: 318, title: "172 Days", author: "Nadzira Shafa",
    category: "Novel", subcategory: "Romansa & Kehidupan",
    publisher: "Motivaksi Inspira", year: 2022, isbn: "978-623-982-471-6", pages: 256,
    price: 95000, discountPrice: 80750, stock: 40, soldCount: 6950, addedDate: "2026-12-05",
    image: "assets/books-2/172-Days.jpg", isFeatured: true, isRecommended: true, isBestSeller: true, isNewArrival: false, isPromo: true, isPreOrder: false,
    description: "Diangkat dari kisah nyata Nadzira Shafa bersama mendiang Ameer Azzikra: tentang perjalanan hijrah, pertemuan lewat ta'aruf, hingga kenangan 172 hari pernikahan penuh cinta sebelum takdir memisahkan keduanya."
  },
  {
    id: 319, title: "Claires", author: "Valerie Patkar",
    category: "Novel", subcategory: "Romansa & Kehidupan",
    publisher: "Bhuana Sastra", year: 2018, isbn: "978-602-455-511-5", pages: 344,
    price: 98000, discountPrice: null, stock: 24, soldCount: 3820, addedDate: "2026-12-05",
    image: "assets/books-2/Claires.jpg", isFeatured: false, isRecommended: true, isBestSeller: false, isNewArrival: false, isPromo: false, isPreOrder: false,
    description: "Claire Paveitria yang kesepian ditinggal kekasihnya Kai Deverra berkarier di Inggris tanpa sengaja berkenalan dengan Ares Nota di Bali—menghadirkan dilema kesetiaan dan konflik cinta segitiga yang tajam."
  },
  {
    id: 320, title: "Nonversation", author: "Valerie Patkar",
    category: "Novel", subcategory: "Romansa & Kehidupan",
    publisher: "Bhuana Sastra", year: 2019, isbn: "978-623-216-481-9", pages: 356,
    price: 99000, discountPrice: 84150, stock: 26, soldCount: 4190, addedDate: "2026-12-05",
    image: "assets/books-4/Nonversation.jpg", isFeatured: false, isRecommended: true, isBestSeller: true, isNewArrival: false, isPromo: true, isPreOrder: false,
    description: "Persahabatan 12 tahun antara Audirga (Dirga) dan Theala Radista Queensy (Thea) diuji oleh cinta yang terpendam, luka masa lalu keluarga, serta ketakutan mengungkapkan isi hati yang sesungguhnya."
  },
  {
    id: 321, title: "Luka Cita", author: "Valerie Patkar",
    category: "Novel", subcategory: "Romansa & Kehidupan",
    publisher: "Bhuana Sastra", year: 2021, isbn: "978-623-04-0456-6", pages: 412,
    price: 108000, discountPrice: 91800, stock: 29, soldCount: 4510, addedDate: "2026-12-05",
    image: "assets/books-4/Luka-Cita.jpg", isFeatured: true, isRecommended: true, isBestSeller: true, isNewArrival: true, isPromo: true, isPreOrder: false,
    description: "Pertemuan Javier Killian Sjahlendra, pendiri startup kreatif yang idealis, dan Utara Paramayoga (Tara), mantan atlet catur nasional yang mundur setelah 14 tahun berjuang—tentang para pemimpi yang belajar memaafkan cita-cita."
  },
  {
    id: 322, title: "Midnight Diaries", author: "Skysphire",
    category: "Novel", subcategory: "Adaptasi Alternative Universe (AU)",
    publisher: "Bukune", year: 2024, isbn: "978-602-220-528-9", pages: 272,
    price: 99000, discountPrice: 84150, stock: 36, soldCount: 4720, addedDate: "2026-12-05",
    image: "assets/books-4/Midnight-Diaries.jpg", isFeatured: true, isRecommended: true, isBestSeller: true, isNewArrival: true, isPromo: true, isPreOrder: false,
    description: "Bagian dari semesta Malioboro at Midnight berformat diari berilustrasi yang merangkum kisah Malioboro Hartigan dalam tiga fase hidup: masa lalunya bersama Zara, pertemuannya dengan Serana Nighita, hingga saat mereka resmi bersama."
  },
  {
    id: 323, title: "My Youth", author: "Giantara Alam",
    category: "Novel", subcategory: "Adaptasi Alternative Universe (AU)",
    publisher: "Bukune", year: 2023, isbn: "978-602-220-501-2", pages: 332,
    price: 99000, discountPrice: null, stock: 28, soldCount: 3380, addedDate: "2026-12-05",
    image: "assets/books-4/my-youth.jpg", isFeatured: false, isRecommended: true, isBestSeller: true, isNewArrival: true, isPromo: false, isPreOrder: false,
    description: "Mengisahkan Clara yang tertutup dan penuh keraguan bertemu dengan Kala di kegiatan pengenalan kampus FISIP UI. Lewat obrolan pukul tiga pagi dan rasa nyaman di tengah keheningan, keduanya belajar tentang keberanian dan persahabatan."
  },
  {
    id: 324, title: "The Plot is Ours", author: "Annelie",
    category: "Novel", subcategory: "Adaptasi Alternative Universe (AU)",
    publisher: "Penerbit Jingga", year: 2023, isbn: "978-623-984-198-0", pages: 308,
    price: 99000, discountPrice: 89100, stock: 25, soldCount: 2910, addedDate: "2026-12-05",
    image: "assets/books-1/The-Plot-is-Ours.jpg", isFeatured: false, isRecommended: true, isBestSeller: false, isNewArrival: true, isPromo: true, isPreOrder: false,
    description: "Maaresha Arumi memilih taman bermain anak untuk menandatangani novel keenamnya di tengah kejenuhan menulis di Jakarta—membawanya pada perjalanan menemukan kembali cinta yang sederhana serta gairah merajut kata."
  },
  {
    id: 325, title: "Laskar & Jingga", author: "Tresia",
    category: "Novel", subcategory: "Adaptasi Alternative Universe (AU)",
    publisher: "Coconut Books", year: 2022, isbn: "978-623-7439-88-2", pages: 344,
    price: 99000, discountPrice: null, stock: 30, soldCount: 3850, addedDate: "2026-12-05",
    image: "assets/books-4/Laskar-dan-Jingga.jpg", isFeatured: false, isRecommended: true, isBestSeller: true, isNewArrival: false, isPromo: false, isPreOrder: false,
    description: "Hari-hari kelam Jingga perlahan memudar saat semesta mempertemukannya dengan Laskar. Namun takdir memaksa langkah mereka terpisah jarak dan rindu, menguji keyakinan keduanya untuk tetap saling menjaga mimpi."
  },
  {
    id: 326, title: "Home Sweet Loan", author: "Almira Bastari",
    category: "Novel", subcategory: "Viral TikTok & BookTok Indonesia",
    publisher: "Gramedia Pustaka Utama", year: 2022, isbn: "978-602-06-5880-3", pages: 312,
    price: 95000, discountPrice: 80750, stock: 45, soldCount: 8420, addedDate: "2026-12-05",
    image: "assets/books-3/Home-Sweet-Loan.jpg", isFeatured: true, isRecommended: true, isBestSeller: true, isNewArrival: false, isPromo: true, isPreOrder: false,
    description: "Kisah Kaluna, pekerja muda generasi sandwich yang berjuang menabung demi membeli rumah impian di tengah tuntutan keluarga besar dan realitas biaya hidup ibu kota—novel urban yang viral di BookTok karena sangat dekat dengan keseharian pekerja muda."
  },
  {
    id: 327, title: "Ganjil Genap", author: "Almira Bastari",
    category: "Novel", subcategory: "Viral TikTok & BookTok Indonesia",
    publisher: "Gramedia Pustaka Utama", year: 2020, isbn: "978-602-06-3890-4", pages: 344,
    price: 95000, discountPrice: null, stock: 32, soldCount: 5640, addedDate: "2026-12-05",
    image: "assets/books-3/Ganjil-Genap.jpg", isFeatured: false, isRecommended: true, isBestSeller: true, isNewArrival: false, isPromo: false, isPreOrder: false,
    description: "Gala diputus sepihak setelah 13 tahun berpacaran tepat ketika adiknya hendak menikah. Bersama tiga sahabatnya—Nandi, Sydney, dan Detira—Gala menyusun strategi pencarian jodoh kocak sekaligus realistis di tengah hiruk-pikuk Jakarta."
  },
  {
    id: 328, title: "23:59", author: "Brian Khrisna",
    category: "Novel", subcategory: "Viral TikTok & BookTok Indonesia",
    publisher: "Mediakita", year: 2023, isbn: "978-979-794-662-3", pages: 320,
    price: 99000, discountPrice: 84150, stock: 38, soldCount: 6290, addedDate: "2026-12-05",
    image: "assets/books-2/23-59.jpg", isFeatured: true, isRecommended: true, isBestSeller: true, isNewArrival: true, isPromo: true, isPreOrder: false,
    description: "Ami berusaha bangkit setelah diputuskan tanpa penjelasan oleh Raga, cinta pertamanya. Saat ia mencoba menerima pinangan Aransyah, rahasia yang disimpan Athif perlahan terkuak dan memaksa Ami berdamai dengan masa lalu."
  },
  {
    id: 329, title: "Merayakan Kehilangan", author: "Brian Khrisna",
    category: "Novel", subcategory: "Viral TikTok & BookTok Indonesia",
    publisher: "Mediakita", year: 2016, isbn: "978-979-794-521-3", pages: 212,
    price: 78000, discountPrice: null, stock: 29, soldCount: 4950, addedDate: "2026-12-05",
    image: "assets/books-4/Merayakan-Kehilangan.jpg", isFeatured: false, isRecommended: true, isBestSeller: true, isNewArrival: false, isPromo: false, isPreOrder: false,
    description: "Kumpulan prosa, sajak, dan refleksi patah hati yang mengajak pembaca memeluk rasa kehilangan alih-alih menyangkalnya, hingga siap kembali berdamai dengan keadaan dan membuka lembaran baru."
  },
  {
    id: 330, title: "Kami (Bukan) Sarjana Kertas", author: "J.S. Khairen",
    category: "Novel", subcategory: "Viral TikTok & BookTok Indonesia",
    publisher: "Bukune", year: 2019, isbn: "978-602-220-310-0", pages: 356,
    price: 99000, discountPrice: 84150, stock: 35, soldCount: 6780, addedDate: "2026-12-05",
    image: "assets/books-4/Kami-(Bukan)-Sarjana-Kertas.jpg", isFeatured: true, isRecommended: true, isBestSeller: true, isNewArrival: false, isPromo: true, isPreOrder: false,
    description: "Sekelompok mahasiswa di kampus swasta fiktif UDEL menjalani kelas konseling yang menggugat makna sejati sebuah ijazah—membuktikan bahwa mimpi, bakat, dan nilai diri tidak melulu diukur dari selembar kertas sarjana."
  },
  {
    id: 331, title: "Melangkah", author: "J.S. Khairen",
    category: "Novel", subcategory: "Viral TikTok & BookTok Indonesia",
    publisher: "Grasindo", year: 2020, isbn: "978-602-05-2331-6", pages: 368,
    price: 98000, discountPrice: null, stock: 30, soldCount: 5410, addedDate: "2026-12-05",
    image: "assets/books-4/Melangkah.jpg", isFeatured: false, isRecommended: true, isBestSeller: true, isNewArrival: false, isPromo: false, isPreOrder: false,
    description: "Novel petualangan bernuansa budaya Nusantara yang memadukan kisah empat sahabat dalam perjalanan melintasi ruang waktu dan misteri leluhur, penuh pesan tentang keberanian menghadapi ketakutan."
  },
  {
    id: 332, title: "Serangkai", author: "Valerie Patkar",
    category: "Novel", subcategory: "Viral TikTok & BookTok Indonesia",
    publisher: "Bhuana Ilmu Populer", year: 2021, isbn: "978-623-04-0623-2", pages: 384,
    price: 105000, discountPrice: 89250, stock: 31, soldCount: 4870, addedDate: "2026-12-05",
    image: "assets/books-5/Serangkai.jpg", isFeatured: false, isRecommended: true, isBestSeller: true, isNewArrival: false, isPromo: true, isPreOrder: false,
    description: "Pembalap F1 asal Indonesia, Kai Deverra, bertemu Karina Maladivas (Divas), petugas medis di sirkuit Zandvoort Belanda—dua jiwa yang sama-sama memikul duka dan belajar merayakan kesedihan bersama."
  },
  {
    id: 333, title: "The Architecture of Love", author: "Ika Natassa",
    category: "Novel", subcategory: "Viral TikTok & BookTok Indonesia",
    publisher: "Gramedia Pustaka Utama", year: 2016, isbn: "978-602-03-2926-0", pages: 304,
    price: 99000, discountPrice: 84150, stock: 34, soldCount: 7190, addedDate: "2026-12-05",
    image: "assets/books-1/The-Architecture-of-Love.jpg", isFeatured: true, isRecommended: true, isBestSeller: true, isNewArrival: false, isPromo: true, isPreOrder: false,
    description: "Raia Risjad, penulis yang mengalami writer's block usai bercerai, terbang ke New York dan bertemu River, arsitek misterius gemar membuat sketsa. Menjelajahi sudut kota bersama membuat keduanya menghadapi luka kehilangan masa lalu."
  },
  {
    id: 334, title: "Tukar Takdir", author: "Valiant Budi",
    category: "Novel", subcategory: "Viral TikTok & BookTok Indonesia",
    publisher: "Gramedia Pustaka Utama", year: 2019, isbn: "978-602-06-3120-2", pages: 208,
    price: 75000, discountPrice: null, stock: 28, soldCount: 4320, addedDate: "2026-12-05",
    image: "assets/books-1/Tukar-Takdir.jpg", isFeatured: false, isRecommended: true, isBestSeller: true, isNewArrival: false, isPromo: false, isPreOrder: false,
    description: "Kumpulan 12 kisah tentang pertemuan tak terduga dengan nasib, tragedi penerbangan, pilihan hidup dilematis, dan ketakutan terbesar manusia—karya refleksi takdir yang hangat dibicarakan di BookTok Indonesia."
  },
  {
    id: 335, title: "Tentang Kamu", author: "Tere Liye",
    category: "Novel", subcategory: "Viral TikTok & BookTok Indonesia",
    publisher: "Republika Penerbit", year: 2016, isbn: "978-602-0822-34-1", pages: 524,
    price: 99000, discountPrice: 84150, stock: 40, soldCount: 8910, addedDate: "2026-12-05",
    image: "assets/books-1/Tentang-Kamu.jpg", isFeatured: true, isRecommended: true, isBestSeller: true, isNewArrival: false, isPromo: true, isPreOrder: false,
    description: "Pengacara muda Zaman Zulkarnaen menelusuri jejak masa lalu Sri Ningsih dari Pulau Bungin, Surakarta, London, hingga Paris demi menemukan ahli waris harta bernilai fantastis—mengungkap kisah keteguhan dan kesabaran luar biasa."
  },
  {
    id: 336, title: "Milea: Suara dari Dilan", author: "Pidi Baiq",
    category: "Novel", subcategory: "Viral TikTok & BookTok Indonesia",
    publisher: "Pastel Books", year: 2016, isbn: "978-602-7870-99-4", pages: 360,
    price: 89000, discountPrice: null, stock: 36, soldCount: 7650, addedDate: "2026-12-05",
    image: "assets/books-4/Milea-Suara-dari-Dilan.jpg", isFeatured: false, isRecommended: true, isBestSeller: true, isNewArrival: false, isPromo: false, isPreOrder: false,
    description: "Penutup trilogi Dilan yang dituturkan langsung dari sudut pandang Dilan, menjawab alasan di balik sikapnya selama kisah cinta SMA Bandung era 90-an bersama Milea hingga konflik perpisahan mereka."
  },
  {
    id: 337, title: "SagaraS", author: "Tere Liye",
    category: "Novel", subcategory: "Viral TikTok & BookTok Indonesia",
    publisher: "PT Sabak Grip Nusantara", year: 2022, isbn: "978-623-972-626-3", pages: 384,
    price: 99000, discountPrice: 89100, stock: 33, soldCount: 6520, addedDate: "2026-12-05",
    image: "assets/books-5/SagaraS.jpg", isFeatured: true, isRecommended: true, isBestSeller: true, isNewArrival: false, isPromo: true, isPreOrder: false,
    description: "Buku ke-13 Serial Bumi yang menjawab misteri terbesar asal-usul orang tua Ali. Bersama Raib, Seli, dan Master B, Ali menembus tembok kokoh Klan SagaraS demi membuka rahasia keluarganya."
  },
  {
    id: 338, title: "Pareidolia", author: "Tere Liye",
    category: "Novel", subcategory: "Viral TikTok & BookTok Indonesia",
    publisher: "Sabak Grip Nusantara", year: 2026, isbn: "978-623-889-102-4", pages: 416,
    price: 109000, discountPrice: 92650, stock: 36, soldCount: 3890, addedDate: "2026-12-05",
    image: "assets/books-4/Pareidolia.jpg", isFeatured: true, isRecommended: true, isBestSeller: true, isNewArrival: true, isPromo: true, isPreOrder: false,
    description: "Novel terbaru Tere Liye tahun 2026 yang mengajak pembaca merenungkan arti kehidupan, perjuangan, kesuksesan, serta keteguhan manusia dalam menghadapi berbagai kemungkinan takdir."
  },
  {
    id: 339, title: "Rumah: Sebuah Novel", author: "J.S. Khairen",
    category: "Novel", subcategory: "Viral TikTok & BookTok Indonesia",
    publisher: "Elex Media Komputindo", year: 2026, isbn: "978-623-00-6941-2", pages: 336,
    price: 99000, discountPrice: null, stock: 34, soldCount: 3450, addedDate: "2026-12-05",
    image: "assets/books-5/Rumah-Sebuah-Novel.jpg", isFeatured: true, isRecommended: true, isBestSeller: true, isNewArrival: true, isPromo: false, isPreOrder: false,
    description: "Berkisah tentang Ria (27), seorang luxury travel planner yang mampu berkeliling dunia dan membeli apa saja, namun tak pernah menemukan tempat pulang—sebuah perjalanan batin memaknai kembali arti rumah dan keluarga."
  },
  {
    id: 340, title: "Setelah Melompat Aku Ingin Hidup", author: "Brian Khrisna",
    category: "Novel", subcategory: "Viral TikTok & BookTok Indonesia",
    publisher: "Grasindo", year: 2026, isbn: "978-602-05-3214-1", pages: 312,
    price: 99000, discountPrice: 84150, stock: 38, soldCount: 4120, addedDate: "2026-12-05",
    image: "assets/books-1/Setelah-Melompat-Aku-Ingin-Hidup.jpg", isFeatured: true, isRecommended: true, isBestSeller: true, isNewArrival: true, isPromo: true, isPreOrder: false,
    description: "Mori, pencabut nyawa yang telah bertugas 999 tahun, mendadak tergugah saat menjemput seseorang yang melompat dari atap gedung 215 meter namun masih menginginkan kesempatan hidup di detik terakhir—mengubah cara pandang Mori terhadap makna hidup."
  },
  {
    id: 341, title: "Langit Mengambil", author: "Ika Natassa",
    category: "Novel", subcategory: "Viral Instagram & Bookstagram",
    publisher: "Gramedia Pustaka Utama", year: 2026, isbn: "978-602-06-7821-4", pages: 328,
    price: 105000, discountPrice: null, stock: 32, soldCount: 3680, addedDate: "2026-12-05",
    image: "assets/books-4/langit-mengambil.jpg", isFeatured: true, isRecommended: true, isBestSeller: true, isNewArrival: true, isPromo: false, isPreOrder: false,
    description: "Mengikuti jurnalis lapangan bernama Tara yang mengalami trauma berat usai menjadi korban penganiayaan saat meliput kasus sensitif—menguji keteguhan cinta bersama suaminya, Raka, dan arti bertahan hidup berdampingan dengan luka."
  },
  {
    id: 342, title: "Musim yang Tak Sempat Kita Miliki", author: "Rintik Sedu",
    category: "Novel", subcategory: "Viral Instagram & Bookstagram",
    publisher: "Gramedia Pustaka Utama", year: 2025, isbn: "978-602-06-7498-8", pages: 304,
    price: 99000, discountPrice: 84150, stock: 35, soldCount: 4910, addedDate: "2026-12-05",
    image: "assets/books-4/Musim-yang-Tak-Sempat-Kita-Miliki.jpg", isFeatured: true, isRecommended: true, isBestSeller: true, isNewArrival: true, isPromo: true, isPreOrder: false,
    description: "Rani, editor buku di penghujung usia 20-an, mendapat proyek penulisan bersama perusahaan parfum yang menyeretnya kembali ke kenangan masa lalu dengan Dipta, di tengah kehadiran Surya yang diam-diam setia menantinya."
  },
  {
    id: 343, title: "Maaf Aku Lahir ke Bumi", author: "Marchella FP",
    category: "Pengembangan Diri", subcategory: "Viral Instagram & Bookstagram",
    publisher: "Kepustakaan Populer Gramedia", year: 2025, isbn: "978-623-134-312-7", pages: 196,
    price: 115000, discountPrice: 97750, stock: 30, soldCount: 4230, addedDate: "2026-12-05",
    image: "assets/books-4/Maaf-Aku-Lahir-ke-Bumi.jpg", isFeatured: true, isRecommended: true, isBestSeller: true, isNewArrival: true, isPromo: true, isPreOrder: false,
    description: "Buku bergambar dewasa berpadu prosa, puisi, dan ilustrasi karya Marchella FP yang menyoroti perjalanan batin Nuvola menghadapi budaya people pleaser—merayakan keberanian belajar berkata tidak demi kewarasan diri sendiri."
  },
  {
    id: 344, title: "Ikhlas Penuh Luka", author: "Boy Candra",
    category: "Novel", subcategory: "Viral Instagram & Bookstagram",
    publisher: "Grasindo", year: 2025, isbn: "978-602-05-3152-6", pages: 264,
    price: 89000, discountPrice: null, stock: 28, soldCount: 3740, addedDate: "2026-12-05",
    image: "assets/books-3/Ikhlas-Penuh-Luka.jpg", isFeatured: false, isRecommended: true, isBestSeller: true, isNewArrival: true, isPromo: false, isPreOrder: false,
    description: "Basri Sanjaya terpukul hebat dan diliputi penyesalan setelah kepergian sang ibu, lalu bertemu Genia Putri yang telah lama hidup mandiri—membawa keduanya pada perjalanan emosional untuk saling mengikhlaskan dan berdamai dengan masa lalu."
  },
  {
    id: 345, title: "Bandung Menjelang Pagi", author: "Brian Khrisna",
    category: "Novel", subcategory: "Viral TikTok & BookTok Indonesia",
    publisher: "Mediakita", year: 2024, isbn: "978-979-794-699-9", pages: 324,
    price: 99000, discountPrice: 84150, stock: 34, soldCount: 5380, addedDate: "2026-12-05",
    image: "assets/books-2/Bandung-Menjelang-Pagi.jpg", isFeatured: true, isRecommended: true, isBestSeller: true, isNewArrival: false, isPromo: true, isPreOrder: false,
    description: "Mengikuti Dipha, pekerja serabutan di jalanan Bandung dini hari, yang hidupnya berubah ketika bertemu gadis misterius bernama Vinda—memotret sisi keras sekaligus melankolis Kota Kembang menjelang fajar."
  },
  {
    id: 346, title: "Rumah untuk Alie", author: "Lenn Liu",
    category: "Novel", subcategory: "Viral TikTok & BookTok Indonesia",
    publisher: "PT Tekad Media Cakrawala", year: 2024, isbn: "978-623-851-045-4", pages: 348,
    price: 99000, discountPrice: 89100, stock: 40, soldCount: 6840, addedDate: "2026-12-05",
    image: "assets/books-5/Rumah-untuk-Alie.jpg", isFeatured: true, isRecommended: true, isBestSeller: true, isNewArrival: false, isPromo: true, isPreOrder: false,
    description: "Alie Ishala Samantha (16) dituduh menjadi penyebab kematian ibunya, membuat ayah dan keempat kakak laki-lakinya menolak kehadirannya. Di tengah luka fisik dan batin, Alie terus mencari arti sebuah rumah yang mau memeluknya."
  },
  {
    id: 347, title: "Bila Esok Ibu Tiada", author: "Nagiga Nur Ayati",
    category: "Novel", subcategory: "Viral TikTok & BookTok Indonesia",
    publisher: "Puspa Swara", year: 2024, isbn: "978-623-216-904-3", pages: 244,
    price: 85000, discountPrice: null, stock: 33, soldCount: 5910, addedDate: "2026-12-05",
    image: "assets/books-2/Bila-Esok-Ibu-Tiada.jpg", isFeatured: false, isRecommended: true, isBestSeller: true, isNewArrival: false, isPromo: false, isPreOrder: false,
    description: "Kumpulan kisah keluarga penuh haru tentang pengorbanan tanpa pamrih seorang ibu dan kehampaan mendalam yang dirasakan anak-anaknya ketika kesibukan membuat mereka terlambat meluangkan waktu bersamanya."
  },
  {
    id: 348, title: "Tabi", author: "Marchella FP",
    category: "Novel", subcategory: "Viral Instagram & Bookstagram",
    publisher: "Kepustakaan Populer Gramedia", year: 2023, isbn: "978-623-134-105-5", pages: 256,
    price: 99000, discountPrice: 84150, stock: 29, soldCount: 4460, addedDate: "2026-12-05",
    image: "assets/books-1/tabi.jpg", isFeatured: false, isRecommended: true, isBestSeller: true, isNewArrival: false, isPromo: true, isPreOrder: false,
    description: "Pada usia 32 tahun, Tabinda (Tabi) memutuskan berangkat solo traveling ke Jepang menapak tilas karier sang ayah sekaligus menyembuhkan luka patah hati dari masa lalu, luka masa kecil, dan ekspektasi sosial."
  },
  {
    id: 349, title: "Pukul Setengah Lima", author: "Rintik Sedu",
    category: "Novel", subcategory: "Viral Instagram & Bookstagram",
    publisher: "Gramedia Pustaka Utama", year: 2023, isbn: "978-602-06-7112-3", pages: 280,
    price: 95000, discountPrice: null, stock: 31, soldCount: 4780, addedDate: "2026-12-05",
    image: "assets/books-5/Pukul-Setengah-Lima.jpg", isFeatured: false, isRecommended: true, isBestSeller: true, isNewArrival: false, isPromo: false, isPreOrder: false,
    description: "Alina yang lelah memikul trauma keluarga tak sengaja berkenalan dengan seorang pria di bus kota tepat pukul setengah lima sore, lalu memperkenalkan diri dengan identitas baru sebagai Marni demi mencicipi kebahagiaan sesaat."
  },
  {
    id: 350, title: "Namaku Alam", author: "Leila S. Chudori",
    category: "Fiksi & Sastra", subcategory: "Viral Instagram & Bookstagram",
    publisher: "Kepustakaan Populer Gramedia", year: 2023, isbn: "978-623-134-063-8", pages: 438,
    price: 125000, discountPrice: 106250, stock: 32, soldCount: 5620, addedDate: "2026-12-05",
    image: "assets/books-4/Namaku-Alam.jpg", isFeatured: true, isRecommended: true, isBestSeller: true, isNewArrival: false, isPromo: true, isPreOrder: false,
    description: "Kelanjutan semesta Pulang dari sudut pandang Segara Alam, putra Hananto Prawiro, yang dikaruniai ingatan fotografis tajam—merekam diskriminasi, pencarian identitas, dan trauma sejarah kelam keluarganya pasca-1965."
  },
  {
    id: 351, title: "Sisi Tergelap Surga", author: "Brian Khrisna",
    category: "Novel", subcategory: "Viral TikTok & BookTok Indonesia",
    publisher: "Gramedia Pustaka Utama", year: 2023, isbn: "978-602-06-6845-1", pages: 304,
    price: 99000, discountPrice: null, stock: 30, soldCount: 5140, addedDate: "2026-12-05",
    image: "assets/books-1/Sisi-Tergelap-Surga.jpg", isFeatured: false, isRecommended: true, isBestSeller: true, isNewArrival: false, isPromo: false, isPreOrder: false,
    description: "Kisah slice-of-life yang menyoroti kehidupan warga kampung kumuh pinggiran Jakarta—pemulung, pengamen, dan pekerja malam—yang bertahan hidup di balik wajah keras ibu kota yang sering disebut surga harapan."
  },
  {
    id: 352, title: "01.00", author: "Ameylia Falensia",
    category: "Novel", subcategory: "Adaptasi Alternative Universe (AU)",
    publisher: "Loveable", year: 2022, isbn: "978-623-310-089-2", pages: 340,
    price: 99000, discountPrice: 84150, stock: 27, soldCount: 4350, addedDate: "2026-12-05",
    image: "assets/books-2/01.00.jpg", isFeatured: false, isRecommended: true, isBestSeller: true, isNewArrival: false, isPromo: true, isPreOrder: false,
    description: "Sekuel dari novel 00.00 yang mengisahkan Lengkara mencoba bangkit melanjutkan hidup setelah kepergian Masnaka akibat sakit jantung, hingga pertemuannya dengan Sekala perlahan membuka jalan menuju pemulihan luka batin."
  },
  {
    id: 353, title: "Laut Tengah", author: "Berliana Kimberly",
    category: "Novel", subcategory: "Adaptasi Alternative Universe (AU)",
    publisher: "Akad Publishing", year: 2022, isbn: "978-623-984-134-8", pages: 320,
    price: 99000, discountPrice: null, stock: 29, soldCount: 4680, addedDate: "2026-12-05",
    image: "assets/books-4/laut-tengah.jpg", isFeatured: false, isRecommended: true, isBestSeller: true, isNewArrival: false, isPromo: false, isPreOrder: false,
    description: "Ayla Hagia Sophia (Haia) mengambil keputusan berat menjadi istri kedua Teuku Bhumi Syam demi meraih beasiswa S-2 ke Korea Selatan dan keluar dari tekanan masa lalunya, di tengah hadirnya pemuda Korea bernama Haneul."
  },
  {
    id: 354, title: "Tiga Dalam Kayu", author: "Ziggy Zezsyazeoviennazabrizkie",
    category: "Fiksi & Sastra", subcategory: "Viral Instagram & Bookstagram",
    publisher: "Kepustakaan Populer Gramedia", year: 2022, isbn: "978-602-481-812-8", pages: 224,
    price: 88000, discountPrice: null, stock: 24, soldCount: 3190, addedDate: "2026-12-05",
    image: "assets/books-1/tiga-dalam-kayu.jpg", isFeatured: false, isRecommended: true, isBestSeller: false, isNewArrival: false, isPromo: false, isPreOrder: false,
    description: "Berlatar masa depan ketika perpustakaan menyerupai pekuburan prahistoris, seorang gadis dan sebelas buku menyingkap kisah-kisah ganjil namun tajam mengenai nasib, luka, dan realitas sosial perempuan serta anak."
  },
  {
    id: 355, title: "Buku Minta Dibanting", author: "Rintik Sedu",
    category: "Pengembangan Diri", subcategory: "Viral Instagram & Bookstagram",
    publisher: "GagasMedia", year: 2020, isbn: "978-979-780-954-6", pages: 176,
    price: 79000, discountPrice: 67150, stock: 30, soldCount: 5210, addedDate: "2026-12-05",
    image: "assets/books-2/buku-minta-dibanting.jpg", isFeatured: false, isRecommended: true, isBestSeller: true, isNewArrival: false, isPromo: true, isPreOrder: false,
    description: "Buku nonfiksi berilustrasi karakter ikonik Mblo dan Mblu yang merangkum kutipan, curhatan, dan sindiran jenaka seputar cinta bertepuk sebelah tangan—lengkap dengan halaman yang dirancang untuk disobek sebagai surat."
  },
  {
    id: 356, title: "Hold On, It Hurts (Sad Version)", author: "Noveni Adelia",
    category: "Novel", subcategory: "Adaptasi Alternative Universe (AU)",
    publisher: "Kawah Media x Akad", year: 2023, isbn: "978-623-984-165-2", pages: 348,
    price: 99000, discountPrice: 84150, stock: 28, soldCount: 5120, addedDate: "2026-12-05",
    image: "assets/books-3/hold-on-it-hurts-sad.jpg", isFeatured: true, isRecommended: true, isBestSeller: true, isNewArrival: false, isPromo: true, isPreOrder: false,
    description: "Versi asli bernuansa angst menguras air mata tentang Anindia, dokter muda yang terjebak perjodohan dingin bersama mantan kekasihnya Laksamana Jeandra Galuhpati di tengah bayang-bayang Karinina."
  },
  {
    id: 357, title: "Hold On, It Hurts (Happy Version)", author: "Noveni Adelia",
    category: "Novel", subcategory: "Adaptasi Alternative Universe (AU)",
    publisher: "Kawah Media x Akad", year: 2023, isbn: "978-623-984-166-9", pages: 368,
    price: 105000, discountPrice: null, stock: 32, soldCount: 5640, addedDate: "2026-12-05",
    image: "assets/books-3/hold-on-it-hurts-happy.jpg", isFeatured: true, isRecommended: true, isBestSeller: true, isNewArrival: false, isPromo: false, isPreOrder: false,
    description: "Edisi Happy Version dari Hold On, It Hurts yang membedah sisi terdalam keputusan Laksamana Jeandra sekaligus menghadirkan penyelesaian tuntas dan akhir bahagia bagi hubungan Anindia dan Jeandra."
  },
  {
    id: 358, title: "Lotus in the Mud", author: "Annelie",
    category: "Novel", subcategory: "Adaptasi Alternative Universe (AU)",
    publisher: "Akad Publishing", year: 2023, isbn: "978-623-984-182-9", pages: 324,
    price: 99000, discountPrice: 84150, stock: 30, soldCount: 4480, addedDate: "2026-12-05",
    image: "assets/books-4/lotus-in-the-mud.jpg", isFeatured: true, isRecommended: true, isBestSeller: true, isNewArrival: false, isPromo: true, isPreOrder: false,
    description: "Terinspirasi filosofi teratai yang mekar dari lumpur: mengisahkan Audine Prameswari si pemilik toko bunga dan Ocean Abelvan, model populer yang diam-diam bergulat dengan kecemasan—keduanya saling menguatkan dan menyembuhkan luka batin."
  },
  {
    id: 359, title: "Lintang Hukum", author: "Wahyuni Albiy",
    category: "Novel", subcategory: "Adaptasi Alternative Universe (AU)",
    publisher: "Cloudbooks Publishing", year: 2023, isbn: "978-623-851-021-8", pages: 340,
    price: 99000, discountPrice: null, stock: 26, soldCount: 3690, addedDate: "2026-12-05",
    image: "assets/books-4/lintang-hukum.jpg", isFeatured: false, isRecommended: true, isBestSeller: true, isNewArrival: false, isPromo: false, isPreOrder: false,
    description: "Rajendral dan Skala yang dulu dekat lewat ekstrakurikuler debat dipertemukan kembali saat sama-sama meraih beasiswa S2 Ilmu Hukum UI, lalu justru berhadapan di ruang sidang sebagai pengacara dan jaksa penuntut umum."
  },
  {
    id: 360, title: "Narasi Perihal Ayah", author: "Jaquenza Eden",
    category: "Novel", subcategory: "Adaptasi Alternative Universe (AU)",
    publisher: "Akad Publishing", year: 2023, isbn: "978-623-984-191-1", pages: 296,
    price: 95000, discountPrice: 80750, stock: 29, soldCount: 4120, addedDate: "2026-12-05",
    image: "assets/books-4/narasi-perihal-ayah.jpg", isFeatured: false, isRecommended: true, isBestSeller: true, isNewArrival: false, isPromo: true, isPreOrder: false,
    description: "Kisah reflektif Haekal Aditama (Ekal) berusia 12 tahun yang harus menghadapi kehilangan kedua orang tuanya hampir bersamaan, merawat kenangan di kursi bambu tempatnya biasa berbincang bersama sang ayah."
  },
  {
    id: 361, title: "Cake Shop", author: "Nana S.",
    category: "Novel", subcategory: "Adaptasi Alternative Universe (AU)",
    publisher: "Kawah Media", year: 2022, isbn: "978-623-984-121-8", pages: 316,
    price: 99000, discountPrice: null, stock: 31, soldCount: 4530, addedDate: "2026-12-05",
    image: "assets/books-2/cake-shop.jpg", isFeatured: true, isRecommended: true, isBestSeller: true, isNewArrival: false, isPromo: false, isPreOrder: false,
    description: "Berawal dari akun toko kue palsu milik Zora Marjorie untuk diam-diam memantau gebetannya Marelio Alexander, ia malah berhadapan dengan Ezio Arcello—pembeli pertama toko kue bodong tersebut yang memicu romansa jenaka."
  },
  {
    id: 362, title: "Extra Ordinary (Cake Shop Universe)", author: "Nana S.",
    category: "Novel", subcategory: "Adaptasi Alternative Universe (AU)",
    publisher: "Kawah Media x Akad", year: 2023, isbn: "978-623-984-174-4", pages: 328,
    price: 99000, discountPrice: 84150, stock: 27, soldCount: 3890, addedDate: "2026-12-05",
    image: "assets/books-3/extra-ordinary.jpg", isFeatured: false, isRecommended: true, isBestSeller: true, isNewArrival: false, isPromo: true, isPreOrder: false,
    description: "Buku terpisah yang masih berada dalam satu semesta dengan Cake Shop, menghadirkan kelanjutan cerita Zora Marjorie, Ezio Arcello, serta lingkaran pertemanan unik mereka dengan konflik hangat dan menghibur."
  },
  {
    id: 363, title: "Jogja with Bastian", author: "Visya Nabila",
    category: "Novel", subcategory: "Adaptasi Alternative Universe (AU)",
    publisher: "Cloudbooks Publishing", year: 2023, isbn: "978-623-851-011-9", pages: 332,
    price: 99000, discountPrice: null, stock: 28, soldCount: 3740, addedDate: "2026-12-05",
    image: "assets/books-3/jogja-with-bastian.jpg", isFeatured: false, isRecommended: true, isBestSeller: true, isNewArrival: false, isPromo: false, isPreOrder: false,
    description: "Sakura Adrea pindah ke Yogyakarta demi melanjutkan kuliah dan menepi dari trauma keluarga, lalu tinggal di Kost HZ dan bertemu Bastian Emilio—dari pertengkaran sepele hingga rahasia masa lalu keluarga mereka terkuak."
  },
  {
    id: 364, title: "Albiandra: The Untold Story", author: "Michel NF",
    category: "Novel", subcategory: "Adaptasi Alternative Universe (AU)",
    publisher: "Penerbit Tekad", year: 2023, isbn: "978-623-851-031-7", pages: 312,
    price: 99000, discountPrice: 89100, stock: 25, soldCount: 3920, addedDate: "2026-12-05",
    image: "assets/books-2/albiandra.jpg", isFeatured: false, isRecommended: true, isBestSeller: true, isNewArrival: false, isPromo: true, isPreOrder: false,
    description: "Spin-off dari kisah Rajawali tentang Neira, gadis bermata biru setenang Kepulauan Banda, yang menemani perjalanan Alifiandra—menyajikan kisah family-angst penuh emosi dan penerimaan takdir."
  },
  {
    id: 365, title: "Sarlita", author: "Rila",
    category: "Novel", subcategory: "Adaptasi Alternative Universe (AU)",
    publisher: "Cloudbooks Publishing", year: 2022, isbn: "978-623-851-005-8", pages: 320,
    price: 95000, discountPrice: null, stock: 24, soldCount: 3410, addedDate: "2026-12-05",
    image: "assets/books-5/sarlita.jpg", isFeatured: false, isRecommended: true, isBestSeller: false, isNewArrival: false, isPromo: false, isPreOrder: false,
    description: "Sarlita tumbuh di panti asuhan sembari mendambakan pelukan keluarga. Ketika seorang pria paruh baya mengaku sebagai ayah kandungnya, kepindahan Sarlita justru membuka rahasia besar yang mengubah hidupnya."
  },
  {
    id: 366, title: "Infinity Love", author: "Nindya Ivana",
    category: "Novel", subcategory: "Adaptasi Alternative Universe (AU)",
    publisher: "Coconut Books", year: 2023, isbn: "978-623-7439-95-0", pages: 344,
    price: 99000, discountPrice: 84150, stock: 29, soldCount: 3820, addedDate: "2026-12-05",
    image: "assets/books-3/infinity-love.jpg", isFeatured: false, isRecommended: true, isBestSeller: true, isNewArrival: false, isPromo: true, isPreOrder: false,
    description: "Kepindahan Kalea Melodyva ke Bogor menjadi titik hancurnya hubungan dengan Gahar. Di tengah kerapuhan itu hadir Shaqalla Gymnastiar yang setia menemani, menyeret Kalea pada dilema cinta di antara dua masa."
  },
  {
    id: 367, title: "Rajawali", author: "Michel NF",
    category: "Novel", subcategory: "Adaptasi Alternative Universe (AU)",
    publisher: "Romancious", year: 2022, isbn: "978-623-310-094-6", pages: 360,
    price: 99000, discountPrice: null, stock: 26, soldCount: 4210, addedDate: "2026-12-05",
    image: "assets/books-5/rajewali.jpg", isFeatured: false, isRecommended: true, isBestSeller: true, isNewArrival: false, isPromo: false, isPreOrder: false,
    description: "Kisah induk dari semesta Albiandra tentang persahabatan tongkrongan motor Rajawali dan cinta segitiga antara Raka, Jeha, dan Bian di tengah konflik kehilangan anggota serta luka masa lalu."
  },
  {
    id: 368, title: "Lara, Luka, Aksara", author: "Noveni Adelia",
    category: "Novel", subcategory: "Adaptasi Alternative Universe (AU)",
    publisher: "Kawah Media x Akad", year: 2024, isbn: "978-623-984-205-5", pages: 336,
    price: 99000, discountPrice: 84150, stock: 28, soldCount: 3650, addedDate: "2026-12-05",
    image: "assets/books-4/lara-luka-aksara.jpg", isFeatured: false, isRecommended: true, isBestSeller: true, isNewArrival: true, isPromo: true, isPreOrder: false,
    description: "Aksara Restupati bersumpah tak lagi membuka hati setelah kematian kekasih pertamanya, namun perjodohan dengan Giana Kalara—gadis dengan karakter sangat bertolak belakang—perlahan menguji pertahanan hatinya."
  },
  {
    id: 369, title: "0 MDPL", author: "Nurwina Sari",
    category: "Novel", subcategory: "Adaptasi Alternative Universe (AU)",
    publisher: "Romancious", year: 2025, isbn: "978-623-310-268-1", pages: 304,
    price: 99000, discountPrice: 89100, stock: 34, soldCount: 4610, addedDate: "2026-12-05",
    image: "assets/books-2/0-mdpl.jpg", isFeatured: true, isRecommended: true, isBestSeller: true, isNewArrival: true, isPromo: true, isPreOrder: false,
    description: "Kelanjutan semesta 3726 MDPL tentang perjalanan batin Rangga Raja selepas pendakian Rinjani—bertemu wajah-wajah baru sambil mencoba berdamai dengan kenangan mendalam tentang Andini Hangura."
  },
  {
    id: 370, title: "When The Rain Meets Hema", author: "Wulan Nur Amalia",
    category: "Novel", subcategory: "Adaptasi Alternative Universe (AU)",
    publisher: "Black Swan Books", year: 2025, isbn: "978-623-819-075-5", pages: 296,
    price: 99000, discountPrice: null, stock: 30, soldCount: 3790, addedDate: "2026-12-05",
    image: "assets/books-1/When-The-Rain-Meets-Hema.jpg", isFeatured: false, isRecommended: true, isBestSeller: true, isNewArrival: true, isPromo: false, isPreOrder: false,
    description: "Pelengkap semesta Bandung After Rain yang menyoroti sudut pandang serta pergulatan batin Hemachandra (Hema) selepas berpisah dengan Rania di kota Bandung."
  },
  {
    id: 371, title: "City of Ours", author: "Lilsunhc66",
    category: "Novel", subcategory: "Adaptasi Alternative Universe (AU)",
    publisher: "GagasMedia", year: 2023, isbn: "978-979-780-991-1", pages: 348,
    price: 99000, discountPrice: 84150, stock: 27, soldCount: 3940, addedDate: "2026-12-05",
    image: "assets/books-2/city-of-ours.jpg", isFeatured: false, isRecommended: true, isBestSeller: true, isNewArrival: false, isPromo: true, isPreOrder: false,
    description: "Model cantik Namira terbang ke London usai cintanya terhalang restu, lalu kembali bertemu teman masa kecilnya Rakhiel, seorang produser musik yang membantunya menemukan senyum dan warna baru di persimpangan cinta."
  },
  {
    id: 372, title: "Midnight in December", author: "Kith",
    category: "Novel", subcategory: "Adaptasi Alternative Universe (AU)",
    publisher: "Bukune", year: 2024, isbn: "978-602-220-534-0", pages: 332,
    price: 99000, discountPrice: null, stock: 29, soldCount: 4180, addedDate: "2026-12-05",
    image: "assets/books-4/midnight-in-december.jpg", isFeatured: true, isRecommended: true, isBestSeller: true, isNewArrival: true, isPromo: false, isPreOrder: false,
    description: "Kalisa Fidelya yang lelah oleh renggangnya hubungan jarak jauh dengan Malik dipertemukan dengan Bareska Harsachandra, penyiar radio kampus yang hangat—memaksa Kalisa mencari makna kata pulang yang sebenarnya."
  },
  {
    id: 373, title: "Autumn in Paris (Edisi 20 Tahun)", author: "Ilana Tan",
    category: "Novel", subcategory: "Romansa & Kehidupan",
    publisher: "Gramedia Pustaka Utama", year: 2026, isbn: "978-602-06-8120-7", pages: 272,
    price: 99000, discountPrice: null, stock: 0, soldCount: 410, addedDate: "2026-12-05",
    image: "assets/books-2/Autumn-in-Paris.jpg", isFeatured: true, isRecommended: true, isBestSeller: false, isNewArrival: true, isPromo: false, isPreOrder: true,
    poEstimate: "Periode PO: 28 Nov - 18 Des 2026 (Kirim 21 Des 2026)",
    poBonus: "Kata Pengantar Penulis + Pembatas Buku Resmi",
    poQuota: 60,
    description: "Edisi perayaan 20 tahun novel romantis ikonik tentang Tara Dupont yang mencintai Paris dan musim gugur serta Tatsuya Fujisawa yang menyimpan rahasia masa lalu di balik pertemuan tak terduga mereka."
  },
  {
    id: 374, title: "Tuhan, Maaf Aku Lelah", author: "Helobagas",
    category: "Pengembangan Diri", subcategory: "Refleksi & Spiritualitas",
    publisher: "Gramedia", year: 2026, isbn: "978-602-06-8134-4", pages: 216,
    price: 89000, discountPrice: null, stock: 0, soldCount: 365, addedDate: "2026-12-05",
    image: "assets/books-1/Tuhan-Maaf-Aku-Lelah.jpg", isFeatured: true, isRecommended: true, isBestSeller: false, isNewArrival: true, isPromo: false, isPreOrder: true,
    poEstimate: "Periode PO: 1 - 12 Des 2026 (Kirim 16 Des 2026)",
    poBonus: "Kartu Doa & Kutipan Reflektif",
    poQuota: 50,
    description: "Bacaan reflektif tentang rasa penat dan gelisah manusia menjalani hiruk-pikuk dunia, mengajak pembaca menata kembali niat serta menyambungkan hati kepada Sang Pencipta."
  },
  {
    id: 375, title: "Snowball's Chance", author: "John Reed",
    category: "Fiksi & Sastra", subcategory: "Sastra Terjemahan & Satir",
    publisher: "Sigma", year: 2026, isbn: "978-623-891-402-9", pages: 192,
    price: 92000, discountPrice: null, stock: 0, soldCount: 220, addedDate: "2026-12-05",
    image: "assets/books-1/Snowball's-Chance.jpg", isFeatured: false, isRecommended: true, isBestSeller: false, isNewArrival: true, isPromo: false, isPreOrder: true,
    poEstimate: "Periode PO: 27 Nov - 6 Des 2026 (Kirim 10 Des 2026)",
    poBonus: "Pembatas Buku Ilustrasi Satir",
    poQuota: 40,
    description: "Sekuel satir tajam sebagai respons atas Animal Farm karya George Orwell, berlatar kembalinya Snowball memperkenalkan perdagangan bebas dan konsumerisme hingga mengubah peternakan menjadi Animal Fair."
  },
  {
    id: 377, title: "Rumor Has It", author: "Noey",
    category: "Novel", subcategory: "Adaptasi Alternative Universe (AU)",
    publisher: "Akad Publishing", year: 2026, isbn: "978-623-984-301-4", pages: 320,
    price: 99000, discountPrice: null, stock: 0, soldCount: 380, addedDate: "2026-12-05",
    image: "assets/books-5/Rumor-Has-It.jpg", isFeatured: true, isRecommended: true, isBestSeller: false, isNewArrival: true, isPromo: false, isPreOrder: true,
    poEstimate: "Periode PO: Batch Desember 2026 (Kirim 20 Des 2026)",
    poBonus: "Photo Card Nevan & Agatha + Pembatas Buku",
    poQuota: 55,
    description: "Agatha Bellen, penulis thriller anti-romantis, dipaksa menulis novel romansa demi menghindari denda 200 juta dan menjadikan siswa baru Nevan Arnault sebagai model inspirasinya hingga rumor masa lalu kembali menghantui."
  },
  {
    id: 378, title: "A Piece of Tale: A Tale of Love", author: "Noveni Adelia",
    category: "Novel", subcategory: "Adaptasi Alternative Universe (AU)",
    publisher: "Akad Publishing", year: 2023, isbn: "978-623-984-179-9", pages: 312,
    price: 99000, discountPrice: null, stock: 26, soldCount: 3420, addedDate: "2026-12-05",
    image: "assets/books-2/A-Piece-of-Tale-love.jpg", isFeatured: false, isRecommended: true, isBestSeller: true, isNewArrival: false, isPromo: false, isPreOrder: false,
    description: "Novel romansa remaja karya Noveni Adelia yang mengeksplorasi kehangatan mencintai dan kepedihan kehilangan melalui kisah A Tale of Love dan A Tale of Loss bernuansa puitis."
  },
  {
    id: 379, title: "Hi Berlin 1998", author: "Wahyuni Albiy",
    category: "Novel", subcategory: "Adaptasi Alternative Universe (AU)",
    publisher: "Cloudbooks Publishing", year: 2024, isbn: "978-623-851-058-4", pages: 328,
    price: 99000, discountPrice: 84150, stock: 28, soldCount: 3760, addedDate: "2026-12-05",
    image: "assets/books-3/Hi-Berlin-1998.jpg", isFeatured: false, isRecommended: true, isBestSeller: true, isNewArrival: false, isPromo: true, isPreOrder: false,
    description: "Sakeza Labiru Boediman memegang teguh prinsip hanya ingin pasangan seumuran atau lebih tua, hingga ia justru terpikat oleh Jan Adam, pemuda blasteran Jerman yang lebih muda darinya."
  },
  {
    id: 380, title: "Berpayung Tuhan", author: "Jaquenza Eden",
    category: "Novel", subcategory: "Adaptasi Alternative Universe (AU)",
    publisher: "Akad Media Cakrawala", year: 2025, isbn: "978-623-984-289-5", pages: 324,
    price: 99000, discountPrice: 89100, stock: 31, soldCount: 4120, addedDate: "2026-12-05",
    image: "assets/books-2/Berpayung-Tuhan.jpg", isFeatured: true, isRecommended: true, isBestSeller: true, isNewArrival: true, isPromo: true, isPreOrder: false,
    description: "Khalil Syailendra (26) tertekan oleh kegagalan dan ekspektasi keluarga hingga mengakhiri hidupnya, lalu terjebak di ruangan putih menyaksikan kilas balik hidup yang menyingkap luka mendalam bagi orang-orang terkasih."
  },
  {
    id: 381, title: "Bermuara Tuhan", author: "Jaquenza Eden",
    category: "Novel", subcategory: "Adaptasi Alternative Universe (AU)",
    publisher: "Akad Publishing", year: 2025, isbn: "978-623-984-295-6", pages: 304,
    price: 99000, discountPrice: null, stock: 27, soldCount: 3580, addedDate: "2026-12-05",
    image: "assets/books-2/Bermuara-Tuhan.jpg", isFeatured: false, isRecommended: true, isBestSeller: true, isNewArrival: true, isPromo: false, isPreOrder: false,
    description: "Karya fiksi reflektif bernuansa spiritual karya Jaquenza Eden tentang perjalanan batin manusia mencari makna hidup, ketenangan, dan kepasrahan kepada Sang Pencipta."
  },
  {
    id: 382, title: "Hall of Friends", author: "Nadia Ristivani",
    category: "Novel", subcategory: "Adaptasi Alternative Universe (AU)",
    publisher: "Bukune", year: 2025, isbn: "978-602-220-561-6", pages: 336,
    price: 99000, discountPrice: 84150, stock: 32, soldCount: 4290, addedDate: "2026-12-05",
    image: "assets/books-3/Hall-of-Friends.jpg", isFeatured: true, isRecommended: true, isBestSeller: true, isNewArrival: true, isPromo: true, isPreOrder: false,
    description: "Mengangkat kisah cinta lama yang kembali berkelindan ketika para sahabat telah memasuki fase kehidupan dewasa, membawa konflik jujur dan hangat khas Nadia Ristivani."
  },
  {
    id: 383, title: "About You", author: "Visya Nabila",
    category: "Novel", subcategory: "Adaptasi Alternative Universe (AU)",
    publisher: "Cloudbooks Publishing", year: 2024, isbn: "978-623-851-049-2", pages: 316,
    price: 99000, discountPrice: null, stock: 29, soldCount: 3840, addedDate: "2026-12-05",
    image: "assets/books-2/About-You.jpg", isFeatured: false, isRecommended: true, isBestSeller: true, isNewArrival: false, isPromo: false, isPreOrder: false,
    description: "Gavesha (Asha) dan Bryan, dua penggemar musik yang jatuh cinta pada pandangan pertama karena selera lagu yang sama, memulai kisah manis penuh perjuangan Bryan memenangkan hati Asha."
  },
  {
    id: 384, title: "About Us", author: "Visya Nabila",
    category: "Novel", subcategory: "Adaptasi Alternative Universe (AU)",
    publisher: "Cloudbooks Publishing", year: 2025, isbn: "978-623-851-081-2", pages: 328,
    price: 99000, discountPrice: 84150, stock: 30, soldCount: 4050, addedDate: "2026-12-05",
    image: "assets/books-2/about-us.jpg", isFeatured: false, isRecommended: true, isBestSeller: true, isNewArrival: true, isPromo: true, isPreOrder: false,
    description: "Kelanjutan kisah Asha dan Bryan selepas lamaran di London ketika hubungan mereka merenggang akibat ego dan komunikasi, memaksa Bryan berjuang merebut kembali kepercayaan Asha."
  },
  {
    id: 385, title: "Dia Aurora", author: "Nurwina Sari",
    category: "Novel", subcategory: "Adaptasi Alternative Universe (AU)",
    publisher: "Romancious", year: 2022, isbn: "978-623-310-081-6", pages: 364,
    price: 99000, discountPrice: null, stock: 31, soldCount: 4620, addedDate: "2026-12-05",
    image: "assets/books-3/Dia-Aurora.jpg", isFeatured: false, isRecommended: true, isBestSeller: true, isNewArrival: false, isPromo: false, isPreOrder: false,
    description: "Bagian semesta Dia Angkasa tentang Aurora si gadis bandana biru yang berjuang menghadapi trauma kehilangan Angkasa dua tahun lalu, hingga bertemu senior misterius dengan nama panggilan yang sama."
  },
  {
    id: 386, title: "Dia Bara", author: "Nurwina Sari",
    category: "Novel", subcategory: "Adaptasi Alternative Universe (AU)",
    publisher: "Romancious", year: 2023, isbn: "978-623-310-169-1", pages: 348,
    price: 99000, discountPrice: 84150, stock: 28, soldCount: 4190, addedDate: "2026-12-05",
    image: "assets/books-3/dia-bara.jpg", isFeatured: false, isRecommended: true, isBestSeller: true, isNewArrival: false, isPromo: true, isPreOrder: false,
    description: "Cerita romansa remaja dalam semesta Nurwina Sari yang menyoroti karakter Bara menghadapi dinamika emosi, perjuangan hidup, kehilangan, serta keberanian membangun komitmen."
  },
  {
    id: 387, title: "Dia Razi", author: "Nurwina Sari",
    category: "Novel", subcategory: "Adaptasi Alternative Universe (AU)",
    publisher: "Romancious", year: 2024, isbn: "978-623-310-229-2", pages: 340,
    price: 99000, discountPrice: null, stock: 27, soldCount: 3910, addedDate: "2026-12-05",
    image: "assets/books-3/Dia-Razi.jpg", isFeatured: false, isRecommended: true, isBestSeller: true, isNewArrival: false, isPromo: false, isPreOrder: false,
    description: "Mengisahkan Razi yang berprinsip enggan berpacaran agar fokus pada cita-cita dan hobi basketnya, sampai kehadiran Aruna—gadis pencinta basket—perlahan menggoyahkan pendiriannya."
  },
  {
    id: 388, title: "Ketua Ekskul", author: "Michel NF",
    category: "Novel", subcategory: "Adaptasi Alternative Universe (AU)",
    publisher: "Romancious", year: 2022, isbn: "978-623-310-108-0", pages: 320,
    price: 95000, discountPrice: null, stock: 25, soldCount: 3640, addedDate: "2026-12-05",
    image: "assets/books-4/Ketua-Ekskul.jpg", isFeatured: false, isRecommended: true, isBestSeller: true, isNewArrival: false, isPromo: false, isPreOrder: false,
    description: "Perseteruan Caca dan Ali sejak SMP berlanjut di SMA saat keduanya sama-sama terpilih menjadi ketua ekstrakurikuler PMR dan Pramuka sehingga terpaksa sering bekerja sama."
  },
  {
    id: 389, title: "Endless Love", author: "Nindya Ivana",
    category: "Novel", subcategory: "Adaptasi Alternative Universe (AU)",
    publisher: "Loveable", year: 2024, isbn: "978-623-310-241-4", pages: 332,
    price: 99000, discountPrice: 84150, stock: 29, soldCount: 3980, addedDate: "2026-12-05",
    image: "assets/books-3/Endless-Love.jpg", isFeatured: false, isRecommended: true, isBestSeller: true, isNewArrival: false, isPromo: true, isPreOrder: false,
    description: "Setelah hubungannya dengan Gaharvian kandas di tahun keempat, Sherena perlahan bangkit bersama Alfakar—hingga masa lalu kembali menuntut Sherena memilih antara luka lama atau lembaran baru."
  },
  {
    id: 390, title: "Eternal Love", author: "Nindya Ivana",
    category: "Novel", subcategory: "Adaptasi Alternative Universe (AU)",
    publisher: "Rainbook Publishing", year: 2025, isbn: "978-623-872-041-5", pages: 344,
    price: 99000, discountPrice: null, stock: 30, soldCount: 3720, addedDate: "2026-12-05",
    image: "assets/books-3/Eternal-Love.jpg", isFeatured: false, isRecommended: true, isBestSeller: true, isNewArrival: true, isPromo: false, isPreOrder: false,
    description: "Dyaksa Rajaswara tetap memercayai cinta abadi meski orang tuanya bercerai, hingga kesetiaannya tujuh tahun kepada Ansara runtuh dan mempertemukannya dengan Malea Trisella yang juga sedang terluka."
  },
  {
    id: 391, title: "Marveluna", author: "ItaKrn",
    category: "Novel", subcategory: "Adaptasi Wattpad & Fiksi Populer",
    publisher: "Akad Publishing", year: 2022, isbn: "978-623-984-101-0", pages: 356,
    price: 99000, discountPrice: 84150, stock: 28, soldCount: 4410, addedDate: "2026-12-05",
    image: "assets/books-4/Marveluna.jpg", isFeatured: false, isRecommended: true, isBestSeller: true, isNewArrival: false, isPromo: true, isPreOrder: false,
    description: "Bagian Diamond Gang Series tentang Marvel Algara yang dididik keras demi bisnis keluarga padahal bermimpi menjadi pilot, menemukan warna hidup lewat persahabatan bersama Canva dan Aluna Marcella."
  },
  {
    id: 392, title: "Diary of Canva", author: "ItaKrn",
    category: "Novel", subcategory: "Adaptasi Wattpad & Fiksi Populer",
    publisher: "Akad Publishing", year: 2022, isbn: "978-623-984-119-5", pages: 288,
    price: 95000, discountPrice: null, stock: 26, soldCount: 3940, addedDate: "2026-12-05",
    image: "assets/books-3/Diary-of-Canva.jpg", isFeatured: false, isRecommended: true, isBestSeller: true, isNewArrival: false, isPromo: false, isPreOrder: false,
    description: "Menghadirkan catatan harian biru milik Canva Narendra yang mencurahkan suka, duka, serta beban hidupnya dalam diam demi menjaga kebahagiaan orang-orang di sekelilingnya."
  },
  {
    id: 393, title: "Rotasi Dunia Reiji", author: "ItaKrn",
    category: "Novel", subcategory: "Adaptasi Wattpad & Fiksi Populer",
    publisher: "Akad Publishing", year: 2023, isbn: "978-623-984-158-4", pages: 344,
    price: 99000, discountPrice: null, stock: 25, soldCount: 3510, addedDate: "2026-12-05",
    image: "assets/books-5/Rotasi-Dunia-Reiji.jpg", isFeatured: false, isRecommended: true, isBestSeller: true, isNewArrival: false, isPromo: false, isPreOrder: false,
    description: "Reiji, mahasiswa anggota band kampus yang kaku dan bekerja keras menghidupi adiknya dari keluarga broken home, mendadak kedatangan Aeris si mahasiswi baru ceplas-ceplos yang mengubah dunianya."
  },
  {
    id: 394, title: "Kota Para Pecundang", author: "ItaKrn, Erisca Febriani, Noveni Adelia",
    category: "Novel", subcategory: "Adaptasi Alternative Universe (AU)",
    publisher: "Akad Publishing", year: 2023, isbn: "978-623-984-171-3", pages: 276,
    price: 95000, discountPrice: 80750, stock: 27, soldCount: 3820, addedDate: "2026-12-05",
    image: "assets/books-4/Kota-Para-Pecundang.jpg", isFeatured: false, isRecommended: true, isBestSeller: true, isNewArrival: false, isPromo: true, isPreOrder: false,
    description: "Antologi tiga kisah tentang ketakutan, trauma, dan penyesalan manusia dari ItaKrn, Erisca Febriani, serta Noveni Adelia—termasuk kisah Marvin Algara menghadapi karma masa lalunya."
  },
  {
    id: 395, title: "Tongkrongan 55", author: "ItaKrn",
    category: "Novel", subcategory: "Adaptasi Wattpad & Fiksi Populer",
    publisher: "Akad Publishing", year: 2024, isbn: "978-623-984-224-6", pages: 264,
    price: 92000, discountPrice: null, stock: 24, soldCount: 3180, addedDate: "2026-12-05",
    image: "assets/books-1/Tongkrongan-55.jpg", isFeatured: false, isRecommended: true, isBestSeller: false, isNewArrival: false, isPromo: false, isPreOrder: false,
    description: "Novelet tentang Aksara Demario dan kawan-kawan komunitas seni Tongkrongan 55 yang memperjuangkan passion berkarya sambil menghadapi konflik keluarga serta kisah cinta remaja."
  },
  {
    id: 396, title: "Alive", author: "ItaKrn",
    category: "Novel", subcategory: "Adaptasi Wattpad & Fiksi Populer",
    publisher: "Akad Publishing", year: 2024, isbn: "978-623-984-247-5", pages: 300,
    price: 98000, discountPrice: null, stock: 26, soldCount: 3490, addedDate: "2026-12-05",
    image: "assets/books-2/Alive.jpg", isFeatured: false, isRecommended: true, isBestSeller: true, isNewArrival: false, isPromo: false, isPreOrder: false,
    description: "Pelengkap semesta Diary of Canva yang menyoroti fase penerimaan diri dan keteguhan bertahan hidup selepas melewati badai luka serta kehilangan mendalam."
  },
  {
    id: 397, title: "Girls Written By", author: "Skysphire",
    category: "Novel", subcategory: "Adaptasi Alternative Universe (AU)",
    publisher: "Bukune", year: 2023, isbn: "978-602-220-514-2", pages: 240,
    price: 95000, discountPrice: null, stock: 27, soldCount: 3670, addedDate: "2026-12-05",
    image: "assets/books-3/Girls-Written.jpg", isFeatured: false, isRecommended: true, isBestSeller: true, isNewArrival: false, isPromo: false, isPreOrder: false,
    description: "Kumpulan kisah fiksi karya Skysphire yang menyoroti sudut pandang perempuan dalam menghadapi dinamika percintaan, luka emosional, serta proses pendewasaan diri."
  },
  {
    id: 398, title: "Bandara, Stasiun, dan Tahun-Tahun Setelahnya", author: "Skysphire",
    category: "Novel", subcategory: "Adaptasi Alternative Universe (AU)",
    publisher: "Bukune", year: 2024, isbn: "978-602-220-542-5", pages: 312,
    price: 99000, discountPrice: 84150, stock: 31, soldCount: 4180, addedDate: "2026-12-05",
    image: "assets/books-2/Bandara-Stasiun-dan-Tahun-Tahun-Setelahnya.jpg", isFeatured: true, isRecommended: true, isBestSeller: true, isNewArrival: false, isPromo: true, isPreOrder: false,
    description: "Novel karya Skysphire tentang perjalanan hidup, perpisahan, pertemuan kembali di persimpangan waktu, dan perubahan makna rumah serta tempat singgah seiring berjalannya tahun."
  },
  {
    id: 399, title: "Summer in Seoul", author: "Ilana Tan",
    category: "Novel", subcategory: "Romansa & Kehidupan",
    publisher: "Gramedia Pustaka Utama", year: 2006, isbn: "978-979-22-2158-9", pages: 280,
    price: 89000, discountPrice: null, stock: 30, soldCount: 6240, addedDate: "2026-12-05",
    image: "assets/books-1/Summer-in-Seoul.jpg", isFeatured: false, isRecommended: true, isBestSeller: true, isNewArrival: false, isPromo: false, isPreOrder: false,
    description: "Pembuka Tetralogi Empat Musim tentang Jung Tae Woo, penyanyi muda Korea yang menyendiri selama empat tahun, dan Sandy, gadis Indonesia-Korea yang mengenali jati dirinya di musim panas Seoul."
  },
  {
    id: 400, title: "Winter in Tokyo", author: "Ilana Tan",
    category: "Novel", subcategory: "Romansa & Kehidupan",
    publisher: "Gramedia Pustaka Utama", year: 2008, isbn: "978-979-22-3766-5", pages: 320,
    price: 92000, discountPrice: 78200, stock: 32, soldCount: 6510, addedDate: "2026-12-05",
    image: "assets/books-1/wintwr-in-tokyo.jpg", isFeatured: false, isRecommended: true, isBestSeller: true, isNewArrival: false, isPromo: true, isPreOrder: false,
    description: "Ishida Keiko di Tokyo bertemu tetangga barunya Nishimura Kazuto yang baru pulang dari New York, merajut kehangatan musim dingin di tengah bayang-bayang masa lalu."
  },
  {
    id: 401, title: "Spring in London", author: "Ilana Tan",
    category: "Novel", subcategory: "Romansa & Kehidupan",
    publisher: "Gramedia Pustaka Utama", year: 2010, isbn: "978-979-22-5638-3", pages: 272,
    price: 89000, discountPrice: null, stock: 28, soldCount: 5890, addedDate: "2026-12-05",
    image: "assets/books-1/Spring-in-London.jpg", isFeatured: false, isRecommended: true, isBestSeller: true, isNewArrival: false, isPromo: false, isPreOrder: false,
    description: "Penutup Tetralogi Empat Musim berlatar musim semi London tentang fotografer Indonesia Danny Wibisono dan balerina muda Chloe Madison di tengah kesalahpahaman dan romansa hangat."
  },
  {
    id: 402, title: "Sunshine Becomes You", author: "Ilana Tan",
    category: "Novel", subcategory: "Romansa & Kehidupan",
    publisher: "Gramedia Pustaka Utama", year: 2012, isbn: "978-979-22-7992-4", pages: 432,
    price: 99000, discountPrice: null, stock: 29, soldCount: 6120, addedDate: "2026-12-05",
    image: "assets/books-1/Sunshine-Becomes-You.jpg", isFeatured: false, isRecommended: true, isBestSeller: true, isNewArrival: false, isPromo: false, isPreOrder: false,
    description: "Pianis ternama Alex Hirano di New York tanpa sengaja cedera karena penari kontemporer Mia Trent, memicu kedekatan unik di tengah konflik keluarga dan karier musik mereka."
  },
  {
    id: 403, title: "When the Sky is Blooming", author: "Ilana Tan",
    category: "Novel", subcategory: "Romansa & Kehidupan",
    publisher: "Gramedia Pustaka Utama", year: 2024, isbn: "978-602-06-7682-1", pages: 320,
    price: 105000, discountPrice: 89250, stock: 33, soldCount: 4780, addedDate: "2026-12-05",
    image: "assets/books-1/When-the-Sky-is-Blooming.jpg", isFeatured: true, isRecommended: true, isBestSeller: true, isNewArrival: false, isPromo: true, isPreOrder: false,
    description: "Novel comeback Ilana Tan berlatar Korea Selatan tentang aktris So-ra yang tengah diterpa kecaman publik serta Jun yang berjuang menyelesaikan kekacauan di balik hubungan rumit mereka."
  },
  {
    id: 404, title: "A Very Yuppy Wedding", author: "Ika Natassa",
    category: "Novel", subcategory: "Romansa & Kehidupan",
    publisher: "Gramedia Pustaka Utama", year: 2007, isbn: "978-979-22-3048-2", pages: 272,
    price: 89000, discountPrice: null, stock: 24, soldCount: 4520, addedDate: "2026-12-05",
    image: "assets/books-2/A-Very-Yuppy-Wedding.jpg", isFeatured: false, isRecommended: true, isBestSeller: true, isNewArrival: false, isPromo: false, isPreOrder: false,
    description: "Andrea, bankir muda workaholic berusia 29 tahun, menata ulang prioritas hidup dan kariernya menjelang pernikahan dengan Adjie di tengah dinamika dunia kerja urban Jakarta."
  },
  {
    id: 405, title: "Divortiare", author: "Ika Natassa",
    category: "Novel", subcategory: "Romansa & Kehidupan",
    publisher: "Gramedia Pustaka Utama", year: 2008, isbn: "978-979-22-4152-5", pages: 312,
    price: 95000, discountPrice: null, stock: 26, soldCount: 5140, addedDate: "2026-12-05",
    image: "assets/books-3/Divortiare.jpg", isFeatured: false, isRecommended: true, isBestSeller: true, isNewArrival: false, isPromo: false, isPreOrder: false,
    description: "Alexandra menghadapi pahitnya perceraian dari suaminya Beno, namun takdir justru berkali-kali mempertemukan kembali mantan pasangan tersebut dalam situasi yang menguji hati."
  },
  {
    id: 406, title: "Underground", author: "Ika Natassa",
    category: "Novel", subcategory: "Romansa & Kehidupan",
    publisher: "Gramedia Pustaka Utama", year: 2010, isbn: "978-979-22-5582-9", pages: 336,
    price: 95000, discountPrice: null, stock: 23, soldCount: 3890, addedDate: "2026-12-05",
    image: "assets/books-1/Underground.jpg", isFeatured: false, isRecommended: true, isBestSeller: false, isNewArrival: false, isPromo: false, isPreOrder: false,
    description: "Berlatar industri hiburan dan stasiun musik Amerika Serikat, mengikuti empat profesional muda—Liv, Stefan, Gavin, dan Claire—dengan ambisi, intrik, dan kerapuhan di balik gemerlap layar."
  },
  {
    id: 407, title: "Antologi Rasa", author: "Ika Natassa",
    category: "Novel", subcategory: "Romansa & Kehidupan",
    publisher: "Gramedia Pustaka Utama", year: 2011, isbn: "978-979-22-7209-3", pages: 340,
    price: 99000, discountPrice: 84150, stock: 31, soldCount: 6410, addedDate: "2026-12-05",
    image: "assets/books-2/Antologi-Rasa.jpg", isFeatured: true, isRecommended: true, isBestSeller: true, isNewArrival: false, isPromo: true, isPreOrder: false,
    description: "Persahabatan empat bankir—Harris, Keara, Ruly, dan Ian—yang diuji cinta bertepuk sebelah tangan ketika perasaan terpendam perlahan meretakkan batas persahabatan."
  },
  {
    id: 408, title: "Twivortiare", author: "Ika Natassa",
    category: "Novel", subcategory: "Romansa & Kehidupan",
    publisher: "Gramedia Pustaka Utama", year: 2012, isbn: "978-979-22-8678-6", pages: 296,
    price: 95000, discountPrice: null, stock: 29, soldCount: 5980, addedDate: "2026-12-05",
    image: "assets/books-1/Twivortiare.jpg", isFeatured: false, isRecommended: true, isBestSeller: true, isNewArrival: false, isPromo: false, isPreOrder: false,
    description: "Ditulis dalam format cuitan linimasa Twitter tentang pernikahan kilat dan perceraian bankir Alexandra serta dokter bedah Beno yang masih saling terikat satu sama lain."
  },
  {
    id: 409, title: "Twivortiare 2", author: "Ika Natassa",
    category: "Novel", subcategory: "Romansa & Kehidupan",
    publisher: "Gramedia Pustaka Utama", year: 2014, isbn: "978-602-03-0762-6", pages: 368,
    price: 99000, discountPrice: null, stock: 27, soldCount: 5410, addedDate: "2026-12-05",
    image: "assets/books-1/Twivortiare-2.jpg", isFeatured: false, isRecommended: true, isBestSeller: true, isNewArrival: false, isPromo: false, isPreOrder: false,
    description: "Kelanjutan kisah Alexandra dan Beno dalam menguji apakah lembaran baru benar-benar dapat dibangun setelah pernah gagal mempertahankan pernikahan sebelumnya."
  },
  {
    id: 410, title: "Critical Eleven", author: "Ika Natassa",
    category: "Novel", subcategory: "Romansa & Kehidupan",
    publisher: "Gramedia Pustaka Utama", year: 2015, isbn: "978-602-03-1892-9", pages: 344,
    price: 99000, discountPrice: 84150, stock: 34, soldCount: 7320, addedDate: "2026-12-05",
    image: "assets/books-2/Critical-Eleven.jpg", isFeatured: true, isRecommended: true, isBestSeller: true, isNewArrival: false, isPromo: true, isPreOrder: false,
    description: "Ale dan Anya bertemu di penerbangan Jakarta–Sydney lalu menikah singkat, sebelum tragedi besar mengguncang rumah tangga mereka layaknya sebelas menit paling kritis dalam penerbangan."
  },
  {
    id: 411, title: "Sementara, Selamanya", author: "Ika Natassa",
    category: "Novel", subcategory: "Romansa & Kehidupan",
    publisher: "Gramedia Pustaka Utama", year: 2020, isbn: "978-602-06-4418-9", pages: 216,
    price: 85000, discountPrice: null, stock: 25, soldCount: 4120, addedDate: "2026-12-05",
    image: "assets/books-5/Sementara-Selamanya.jpg", isFeatured: false, isRecommended: true, isBestSeller: true, isNewArrival: false, isPromo: false, isPreOrder: false,
    description: "Diangkat dari miniseri berjudul sama tentang pasangan suami istri Zara dan Saka yang diuji jarak fisik selama pandemi di tengah kesibukan profesi medis dan kreatif."
  },
  {
    id: 412, title: "Heartbreak Motel", author: "Ika Natassa",
    category: "Novel", subcategory: "Viral Instagram & Bookstagram",
    publisher: "Gramedia Pustaka Utama", year: 2022, isbn: "978-602-06-5948-0", pages: 400,
    price: 108000, discountPrice: 91800, stock: 32, soldCount: 6280, addedDate: "2026-12-05",
    image: "assets/books-3/Heartbreak-Motel.jpg", isFeatured: true, isRecommended: true, isBestSeller: true, isNewArrival: false, isPromo: true, isPreOrder: false,
    description: "Aktris papan atas Ava kerap menyepi ke motel terpencil demi menepi dari sorotan palsu industri hiburan, hingga dipertemukan dengan pria biasa yang mencintainya tanpa memandang ketenaran."
  },
  {
    id: 413, title: "Serendipity", author: "Erisca Febriani",
    category: "Novel", subcategory: "Adaptasi Wattpad & Fiksi Populer",
    publisher: "Coconut Books", year: 2016, isbn: "978-602-6940-54-4", pages: 404,
    price: 95000, discountPrice: null, stock: 28, soldCount: 4890, addedDate: "2026-12-05",
    image: "assets/books-1/Serendipity.jpg", isFeatured: false, isRecommended: true, isBestSeller: true, isNewArrival: false, isPromo: false, isPreOrder: false,
    description: "Rani bekerja paruh waktu sebagai pelayan kafe demi melunasi utang mendiang ayahnya, sambil menghadapi pengucilan di sekolah serta hubungan rumit dengan mantan pacar dan siswa baru misterius."
  },
  {
    id: 414, title: "Hello Salma", author: "Erisca Febriani",
    category: "Novel", subcategory: "Adaptasi Wattpad & Fiksi Populer",
    publisher: "Coconut Books", year: 2018, isbn: "978-602-5508-45-5", pages: 392,
    price: 99000, discountPrice: null, stock: 30, soldCount: 5410, addedDate: "2026-12-05",
    image: "assets/books-3/Hello-Salma.jpg", isFeatured: false, isRecommended: true, isBestSeller: true, isNewArrival: false, isPromo: false, isPreOrder: false,
    description: "Sekuel Dear Nathan saat hubungan Nathan dan Salma putus akibat tekanan keluarga Salma, memaksa keduanya menghadapi depresi, pertemuan baru dengan Rebecca, dan arti saling mendukung."
  },
  {
    id: 415, title: "Di Bawah Umur", author: "Erisca Febriani",
    category: "Novel", subcategory: "Adaptasi Wattpad & Fiksi Populer",
    publisher: "Coconut Books", year: 2020, isbn: "978-623-7439-14-1", pages: 368,
    price: 95000, discountPrice: 80750, stock: 26, soldCount: 4230, addedDate: "2026-12-05",
    image: "assets/books-3/Di-Bawah-Umur.jpg", isFeatured: false, isRecommended: true, isBestSeller: true, isNewArrival: false, isPromo: true, isPreOrder: false,
    description: "Remaja berandalan bernama Lana berubah sejak jatuh cinta pada siswi pindahan Larissa, namun hubungan mereka diuji kenakalan remaja serta kesalahan fatal yang mengancam masa depan."
  },
  {
    id: 416, title: "Dear Nathan: Thank You Salma", author: "Erisca Febriani",
    category: "Novel", subcategory: "Adaptasi Wattpad & Fiksi Populer",
    publisher: "Best Media", year: 2021, isbn: "978-623-6940-08-2", pages: 380,
    price: 99000, discountPrice: null, stock: 29, soldCount: 5120, addedDate: "2026-12-05",
    image: "assets/books-3/Dear-Nathan-Thank-You-Salma.jpg", isFeatured: false, isRecommended: true, isBestSeller: true, isNewArrival: false, isPromo: false, isPreOrder: false,
    description: "Penutup trilogi Dear Nathan yang menyoroti pendewasaan Nathan dan Salma di dunia aktivisme kampus ketika idealisme dan konflik eksternal menguji keutuhan cinta mereka."
  },
  {
    id: 417, title: "Geez & Ann #2", author: "Rintik Sedu",
    category: "Novel", subcategory: "Romansa & Kehidupan",
    publisher: "GagasMedia", year: 2017, isbn: "978-979-780-914-0", pages: 272,
    price: 89000, discountPrice: null, stock: 28, soldCount: 5190, addedDate: "2026-12-05",
    image: "assets/books-3/Geez-dan-Ann-2.jpg", isFeatured: false, isRecommended: true, isBestSeller: true, isNewArrival: false, isPromo: false, isPreOrder: false,
    description: "Kelanjutan kisah Geez dan Ann ketika jarak, kesibukan masing-masing, serta perbedaan prioritas hidup mulai membuat komitmen di usia muda semakin pelik."
  },
  {
    id: 418, title: "Buku Rahasia Geez", author: "Rintik Sedu",
    category: "Novel", subcategory: "Romansa & Kehidupan",
    publisher: "GagasMedia", year: 2018, isbn: "978-979-780-926-3", pages: 224,
    price: 85000, discountPrice: null, stock: 25, soldCount: 4620, addedDate: "2026-12-05",
    image: "assets/books-2/Buku-Rahasia-Geez.jpg", isFeatured: false, isRecommended: true, isBestSeller: true, isNewArrival: false, isPromo: false, isPreOrder: false,
    description: "Sudut pandang lain dari semesta Geez & Ann yang membuka isi hati, rahasia, dan alasan di balik setiap keputusan sulit yang diambil oleh Geez."
  },
  {
    id: 419, title: "Geez & Ann #3", author: "Rintik Sedu",
    category: "Novel", subcategory: "Romansa & Kehidupan",
    publisher: "GagasMedia", year: 2020, isbn: "978-979-780-962-1", pages: 284,
    price: 92000, discountPrice: null, stock: 27, soldCount: 4840, addedDate: "2026-12-05",
    image: "assets/books-3/Geez-dan-Ann-3.jpg", isFeatured: false, isRecommended: true, isBestSeller: true, isNewArrival: false, isPromo: false, isPreOrder: false,
    description: "Babak penutup dari perjalanan panjang hubungan romansa dan proses pendewasaan diri antara Geez dan Ann."
  },
  {
    id: 420, title: "Masih Ingatkah Kau Jalan Pulang", author: "Rintik Sedu & Sapardi Djoko Damono",
    category: "Fiksi & Sastra", subcategory: "Viral Instagram & Bookstagram",
    publisher: "Gramedia Pustaka Utama", year: 2020, isbn: "978-602-06-4475-2", pages: 120,
    price: 78000, discountPrice: 66300, stock: 31, soldCount: 5790, addedDate: "2026-12-05",
    image: "assets/books-4/Masih-Ingatkah-Kau-Jalan-Pulang.jpg", isFeatured: true, isRecommended: true, isBestSeller: true, isNewArrival: false, isPromo: true, isPreOrder: false,
    description: "Kolaborasi sastra lintas generasi antara Rintik Sedu dan penyair Sapardi Djoko Damono berupa puisi, prosa, dan ilustrasi tentang kerinduan, rumah, serta perjalanan pulang."
  },
  {
    id: 421, title: "Buku Minta Disayang", author: "Rintik Sedu",
    category: "Pengembangan Diri", subcategory: "Viral Instagram & Bookstagram",
    publisher: "GagasMedia", year: 2021, isbn: "978-979-780-974-4", pages: 184,
    price: 82000, discountPrice: null, stock: 29, soldCount: 4950, addedDate: "2026-12-05",
    image: "assets/books-2/Buku-Minta-Disayang.jpg", isFeatured: false, isRecommended: true, isBestSeller: true, isNewArrival: false, isPromo: false, isPreOrder: false,
    description: "Buku prosa dan validasi emosi untuk pembaca yang merasa lelah menghadapi hidup, mengingatkan bahwa setiap perasaan berhak didengar dan diri sendiri layak disayang."
  },
  {
    id: 422, title: "The Book of Almost", author: "Brian Khrisna",
    category: "Novel", subcategory: "Viral TikTok & BookTok Indonesia",
    publisher: "Mediakita", year: 2018, isbn: "978-979-794-576-3", pages: 236,
    price: 84000, discountPrice: null, stock: 28, soldCount: 5210, addedDate: "2026-12-05",
    image: "assets/books-1/The-Book-of-Almost.jpg", isFeatured: false, isRecommended: true, isBestSeller: true, isNewArrival: false, isPromo: false, isPreOrder: false,
    description: "Kumpulan cerita dan refleksi tentang hubungan yang serba hampir—hampir bersama, hampir memiliki, namun harus kandas sebelum benar-benar dimulai."
  },
  {
    id: 423, title: "Kudasai", author: "Brian Khrisna",
    category: "Novel", subcategory: "Viral TikTok & BookTok Indonesia",
    publisher: "Mediakita", year: 2019, isbn: "978-979-794-598-5", pages: 296,
    price: 89000, discountPrice: null, stock: 26, soldCount: 4690, addedDate: "2026-12-05",
    image: "assets/books-4/Kudasai.jpg", isFeatured: false, isRecommended: true, isBestSeller: true, isNewArrival: false, isPromo: false, isPreOrder: false,
    description: "Novel berlatar budaya populer Jepang yang memadukan humor khas anak muda dan luka romansa yang getir namun menghangatkan hati."
  },
  {
    id: 424, title: "Museum of Broken Heart", author: "Brian Khrisna",
    category: "Novel", subcategory: "Viral TikTok & BookTok Indonesia",
    publisher: "Mediakita", year: 2020, isbn: "978-979-794-614-2", pages: 248,
    price: 88000, discountPrice: 74800, stock: 30, soldCount: 5340, addedDate: "2026-12-05",
    image: "assets/books-4/Museum-of-Broken-Heart.jpg", isFeatured: false, isRecommended: true, isBestSeller: true, isNewArrival: false, isPromo: true, isPreOrder: false,
    description: "Antologi fiksi pendek yang memotret kepedihan patah hati manusia melalui kisah benda-benda peninggalan masa lalu yang tersimpan di sebuah museum kenangan."
  },
  {
    id: 425, title: "Parable", author: "Brian Khrisna",
    category: "Novel", subcategory: "Viral TikTok & BookTok Indonesia",
    publisher: "Mediakita", year: 2021, isbn: "978-979-794-642-5", pages: 416,
    price: 105000, discountPrice: null, stock: 27, soldCount: 4820, addedDate: "2026-12-05",
    image: "assets/books-4/Parable.jpg", isFeatured: false, isRecommended: true, isBestSeller: true, isNewArrival: false, isPromo: false, isPreOrder: false,
    description: "Novel fiksi penuh teka-teki tentang persahabatan, pencarian jati diri, dan sisi kehidupan orang-orang yang kerap dipandang sebelah mata."
  },
  {
    id: 426, title: "Ninevelove", author: "J.S. Khairen",
    category: "Novel", subcategory: "Romansa & Kehidupan",
    publisher: "Gramedia Pustaka Utama", year: 2016, isbn: "978-602-03-3124-9", pages: 312,
    price: 89000, discountPrice: null, stock: 24, soldCount: 4120, addedDate: "2026-12-05",
    image: "assets/books-4/Ninevelove.jpg", isFeatured: false, isRecommended: true, isBestSeller: false, isNewArrival: false, isPromo: false, isPreOrder: false,
    description: "Novel romansa perdana J.S. Khairen dengan dinamika benci jadi cinta yang dipadukan bersama konflik sosial serta realitas kehidupan anak muda."
  },
  {
    id: 427, title: "Rinduku Sederas Hujan Sore Itu", author: "J.S. Khairen",
    category: "Novel", subcategory: "Romansa & Kehidupan",
    publisher: "Gramedia Pustaka Utama", year: 2017, isbn: "978-602-03-7891-6", pages: 232,
    price: 82000, discountPrice: null, stock: 25, soldCount: 4410, addedDate: "2026-12-05",
    image: "assets/books-5/Rinduku-Sederas-Hujan-Sore-Itu.jpg", isFeatured: false, isRecommended: true, isBestSeller: false, isNewArrival: false, isPromo: false, isPreOrder: false,
    description: "Kumpulan cerita pendek, prosa, dan kutipan tentang hujan serta kenangan yang juga memuat gagasan fiksi spekulatif pemindahan ibu kota Nusantara."
  },
  {
    id: 428, title: "Kami (Bukan) Jongos Berdasi", author: "J.S. Khairen",
    category: "Novel", subcategory: "Viral TikTok & BookTok Indonesia",
    publisher: "Gramedia Pustaka Utama", year: 2019, isbn: "978-602-06-3521-7", pages: 360,
    price: 99000, discountPrice: null, stock: 29, soldCount: 5380, addedDate: "2026-12-05",
    image: "assets/books-3/Kami-(Bukan)-Jongos-Berdasi.jpg", isFeatured: false, isRecommended: true, isBestSeller: true, isNewArrival: false, isPromo: false, isPreOrder: false,
    description: "Lanjutan semesta anak kampus UDEL yang menyoroti idealisme mahasiswa, realitas dunia kerja setelah lulus, serta kritik tajam terhadap kondisi sosial-ekonomi."
  },
  {
    id: 429, title: "Kado Terbaik", author: "J.S. Khairen",
    category: "Novel", subcategory: "Viral TikTok & BookTok Indonesia",
    publisher: "Grasindo", year: 2022, isbn: "978-602-05-2914-1", pages: 328,
    price: 98000, discountPrice: 83300, stock: 31, soldCount: 5190, addedDate: "2026-12-05",
    image: "assets/books-3/kado-terbaik.jpg", isFeatured: false, isRecommended: true, isBestSeller: true, isNewArrival: false, isPromo: true, isPreOrder: false,
    description: "Novel emosional karya J.S. Khairen tentang perjalanan tokohnya menemukan makna hidup sesungguhnya serta hadiah tak terduga di tengah kekosongan hidup."
  },
  {
    id: 430, title: "Bungkam Suara", author: "J.S. Khairen",
    category: "Novel", subcategory: "Viral TikTok & BookTok Indonesia",
    publisher: "Grasindo", year: 2023, isbn: "978-602-05-3056-7", pages: 352,
    price: 99000, discountPrice: null, stock: 28, soldCount: 4720, addedDate: "2026-12-05",
    image: "assets/books-2/bungkam-suara.jpg", isFeatured: false, isRecommended: true, isBestSeller: true, isNewArrival: false, isPromo: false, isPreOrder: false,
    description: "Novel ketegangan dan misteri berlatar negara fiktif yang mengangkat isu psikologis seseorang yang terjebak kebisuan dan berjuang menyuarakan kebenaran."
  },
  {
    id: 431, title: "Fakir Asmara", author: "J.S. Khairen",
    category: "Novel", subcategory: "Viral TikTok & BookTok Indonesia",
    publisher: "Gramedia Pustaka Utama", year: 2022, isbn: "978-602-06-6312-8", pages: 304,
    price: 95000, discountPrice: null, stock: 27, soldCount: 4460, addedDate: "2026-12-05",
    image: "assets/books-3/kami-(bukan)-fakir-asmara.jpg", isFeatured: false, isRecommended: true, isBestSeller: true, isNewArrival: false, isPromo: false, isPreOrder: false,
    description: "Bagian seri Kami (Bukan) yang menyoroti sosok dosen inspiratif Kampus UDEL sebagai tempat pelarian dan penguat bagi para mahasiswa yang dilanda patah hati."
  },
  {
    id: 432, title: "5 Langkah", author: "Sazelinesz",
    category: "Novel", subcategory: "Adaptasi Alternative Universe (AU)",
    publisher: "Akad Publishing", year: 2024, isbn: "978-623-90432-64-2", pages: 304,
    price: 99000, discountPrice: null, stock: 22, soldCount: 1800, addedDate: "2026-12-06",
    image: "assets/books-2/5-langkah.jpg", isFeatured: false, isRecommended: true, isBestSeller: true, isNewArrival: false, isPromo: false, isPreOrder: false,
    description: "Mengisahkan tiga sahabat sejak kecil—Keenan, Sean, dan Sasa—yang persahabatannya diuji oleh cinta pertama dan perbedaan impian, hingga menyadari bahwa rumah sejati adalah orang-orang tempat kembali."
  },
  {
    id: 433, title: "7 Prajurit Bapak", author: "Wulan Nuramalia",
    category: "Novel", subcategory: "Fiksi Keluarga",
    publisher: "Mediakita", year: 2022, isbn: "978-623-90433-71-3", pages: 336,
    price: 99000, discountPrice: 84150, stock: 23, soldCount: 1973, addedDate: "2026-12-06",
    image: "assets/books-2/7-prajurit-bapak.jpg", isFeatured: true, isRecommended: true, isBestSeller: true, isNewArrival: false, isPromo: true, isPreOrder: false,
    description: "Kisah tujuh putra pensiunan tentara Pak Cahyo dengan jalan hidup berbeda, berfokus pada Yoga si anak tengah yang bermimpi menjadi penulis di tengah ekspektasi keluarga."
  },
  {
    id: 434, title: "70 Mil", author: "Anastasya",
    category: "Novel", subcategory: "Adaptasi Alternative Universe (AU)",
    publisher: "Bukune", year: 2023, isbn: "978-623-90434-78-4", pages: 320,
    price: 99000, discountPrice: null, stock: 24, soldCount: 2146, addedDate: "2026-12-06",
    image: "assets/books-2/70-mil.jpg", isFeatured: false, isRecommended: true, isBestSeller: true, isNewArrival: false, isPromo: false, isPreOrder: false,
    description: "Diadaptasi dari AU populer tentang Javio Devano dan Primrose Charlotte Navari yang bersahabat sejak kecil, diuji jarak, janji masa remaja, serta rahasia kondisi kesehatan Primrose."
  },
  {
    id: 435, title: "A Piece of Tale: A Tale of Loss", author: "Noveni Adelia",
    category: "Novel", subcategory: "Adaptasi Alternative Universe (AU)",
    publisher: "Akad Publishing", year: 2023, isbn: "978-623-90435-85-5", pages: 312,
    price: 99000, discountPrice: null, stock: 25, soldCount: 2319, addedDate: "2026-12-06",
    image: "assets/books-2/A-Piece-of-Tale-loss.jpg", isFeatured: false, isRecommended: true, isBestSeller: true, isNewArrival: false, isPromo: false, isPreOrder: false,
    description: "Bagian kisah A Piece of Tale karya Noveni Adelia yang menyelami sisi kepedihan kehilangan, penyesalan, dan proses berdamai dengan kenangan yang tertinggal."
  },
  {
    id: 436, title: "Anjing Mengeong, Kucing Menggonggong", author: "Eka Kurniawan",
    category: "Fiksi & Sastra", subcategory: "Sastra Kontemporer",
    publisher: "Gramedia Pustaka Utama", year: 2024, isbn: "978-623-90436-92-6", pages: 212,
    price: 95000, discountPrice: 80750, stock: 26, soldCount: 2492, addedDate: "2026-12-06",
    image: "assets/books-2/Anjing-Mengeong-Kucing-Menggonggong.jpg", isFeatured: true, isRecommended: true, isBestSeller: true, isNewArrival: false, isPromo: true, isPreOrder: false,
    description: "Mengikuti Sato Reang sejak usia tujuh tahun saat ayahnya memintanya menjadi anak saleh, memotret pergulatan batin, tuntutan moral, dan satir sosial khas Eka Kurniawan."
  },
  {
    id: 437, title: "Ayahku (Bukan) Pembohong", author: "Tere Liye",
    category: "Novel", subcategory: "Fiksi Keluarga",
    publisher: "Gramedia Pustaka Utama", year: 2011, isbn: "978-623-90437-99-7", pages: 304,
    price: 89000, discountPrice: 75650, stock: 27, soldCount: 2665, addedDate: "2026-12-06",
    image: "assets/books-2/Ayahku-(bukan-pembohong).jpg", isFeatured: true, isRecommended: true, isBestSeller: true, isNewArrival: false, isPromo: true, isPreOrder: false,
    description: "Dam dibesarkan dengan dongeng-dongeng luar biasa sang ayah yang sempat ia anggap bualan belaka, sampai seluruh tokoh kisah itu hadir saat sang ayah tiada."
  },
  {
    id: 438, title: "Berjuta Rasanya", author: "Tere Liye",
    category: "Fiksi & Sastra", subcategory: "Kumpulan Cerpen",
    publisher: "Mahaka Publishing", year: 2012, isbn: "978-623-90438-16-8", pages: 205,
    price: 79000, discountPrice: null, stock: 28, soldCount: 2838, addedDate: "2026-12-06",
    image: "assets/books-2/Berjuta-Rasanya.jpg", isFeatured: false, isRecommended: true, isBestSeller: true, isNewArrival: false, isPromo: false, isPreOrder: false,
    description: "Kumpulan 15 cerita pendek bertema spektrum emosi cinta—mulai dari jatuh cinta diam-diam, cinta bertepuk sebelah tangan, hingga ketulusan hati."
  },
  {
    id: 439, title: "Bunda, Aku Nggak Suka Dipukul", author: "Jaquenza Eden",
    category: "Novel", subcategory: "Adaptasi Alternative Universe (AU)",
    publisher: "Akad Publishing", year: 2024, isbn: "978-623-90439-23-9", pages: 296,
    price: 98000, discountPrice: 83300, stock: 29, soldCount: 3011, addedDate: "2026-12-06",
    image: "assets/books-2/Bunda-Aku-Nggak-Suka-Dipukul.jpg", isFeatured: false, isRecommended: true, isBestSeller: true, isNewArrival: false, isPromo: true, isPreOrder: false,
    description: "Mengangkat isu luka inner child melalui Ajisaka (Aji), anak laki-laki yang kerap menerima perlakuan kasar ibunya namun tetap memendam kasih sayang serta harapan akan pelukan hangat."
  },
  {
    id: 440, title: "Ceros dan Batozar", author: "Tere Liye",
    category: "Novel", subcategory: "Fantasi & Petualangan",
    publisher: "Gramedia Pustaka Utama", year: 2018, isbn: "978-623-90440-30-0", pages: 376,
    price: 99000, discountPrice: null, stock: 30, soldCount: 3184, addedDate: "2026-12-06",
    image: "assets/books-2/Ceros-dan-Batozar.jpg", isFeatured: false, isRecommended: true, isBestSeller: true, isNewArrival: false, isPromo: false, isPreOrder: false,
    description: "Buku spin-off Serial Bumi tentang petualangan Raib, Seli, dan Ali menghadapi makhluk purba berkepala badak serta menyingkap sisi kemanusiaan buronan legendaris Batozar."
  },
  {
    id: 441, title: "Cinta Tak Ada Mati", author: "Eka Kurniawan",
    category: "Fiksi & Sastra", subcategory: "Kumpulan Cerpen",
    publisher: "Gramedia Pustaka Utama", year: 2018, isbn: "978-623-90441-37-1", pages: 176,
    price: 85000, discountPrice: null, stock: 31, soldCount: 3357, addedDate: "2026-12-06",
    image: "assets/books-2/Cinta-Tak-Ada-Mati.jpg", isFeatured: false, isRecommended: true, isBestSeller: true, isNewArrival: false, isPromo: false, isPreOrder: false,
    description: "Antologi cerpen karya Eka Kurniawan termasuk kisah surealis Mardio yang mencintai Melatie selama puluhan tahun tanpa henti bahkan setelah maut memisahkan."
  },
  {
    id: 442, title: "Cintaku Antara Jakarta & Kuala Lumpur", author: "Tere Liye",
    category: "Novel", subcategory: "Romansa & Kehidupan",
    publisher: "Sabak Grip Nusantara", year: 2025, isbn: "978-623-90442-44-2", pages: 344,
    price: 99000, discountPrice: 89100, stock: 32, soldCount: 3530, addedDate: "2026-12-06",
    image: "assets/books-2/Cintaku-Antara-Jakarta-dan-Kuala-Lumpur.jpg", isFeatured: false, isRecommended: true, isBestSeller: true, isNewArrival: true, isPromo: true, isPreOrder: false,
    description: "James yang cerdas namun canggung dalam urusan asmara terjebak cinta segitiga antara penyanyi ternama asal Malaysia dan sahabat masa kecilnya, Tania."
  },
  {
    id: 443, title: "Corat-coret di Toilet", author: "Eka Kurniawan",
    category: "Fiksi & Sastra", subcategory: "Satir Sosial",
    publisher: "Gramedia Pustaka Utama", year: 2000, isbn: "978-623-90443-51-3", pages: 148,
    price: 78000, discountPrice: null, stock: 33, soldCount: 3703, addedDate: "2026-12-06",
    image: "assets/books-2/Corat-coret-di-Toilet.jpg", isFeatured: false, isRecommended: true, isBestSeller: false, isNewArrival: false, isPromo: false, isPreOrder: false,
    description: "Kumpulan cerpen satir sosial era pascareformasi 1998 yang berpusat pada aksi saling balas coretan anonim antarmahasiswa di dinding toilet kampus."
  },
  {
    id: 444, title: "Daun yang Jatuh Tak Pernah Membenci Angin", author: "Tere Liye",
    category: "Novel", subcategory: "Romansa & Kehidupan",
    publisher: "Gramedia Pustaka Utama", year: 2010, isbn: "978-623-90444-58-4", pages: 264,
    price: 89000, discountPrice: 75650, stock: 34, soldCount: 3876, addedDate: "2026-12-06",
    image: "assets/books-2/Daun-yang-Jatuh-tak-pernah-membenci-Angin.jpg", isFeatured: true, isRecommended: true, isBestSeller: true, isNewArrival: false, isPromo: true, isPreOrder: false,
    description: "Tania yang tumbuh dari keluarga miskin diselamatkan oleh Danar dan menyekolahkannya, sebelum rasa kagum itu tumbuh menjadi cinta tak terbalas yang penuh keikhlasan."
  },
  {
    id: 445, title: "Hafalan Shalat Delisa", author: "Tere Liye",
    category: "Novel", subcategory: "Fiksi Keluarga",
    publisher: "Republika Penerbit", year: 2005, isbn: "978-623-90445-65-5", pages: 266,
    price: 85000, discountPrice: 72250, stock: 35, soldCount: 4049, addedDate: "2026-12-06",
    image: "assets/books-3/Hafalan-Salat-Delisa.jpg", isFeatured: true, isRecommended: true, isBestSeller: true, isNewArrival: false, isPromo: true, isPreOrder: false,
    description: "Kisah ketegaran gadis kecil bernama Delisa di Lhoknga, Aceh yang tetap berusaha menuntaskan hafalan salatnya setelah tragedi tsunami 2004 merenggut ibu dan kakinya."
  },
  {
    id: 446, title: "Hi! In Love", author: "Shan",
    category: "Novel", subcategory: "Adaptasi Alternative Universe (AU)",
    publisher: "Coconut Books", year: 2023, isbn: "978-623-90446-72-6", pages: 308,
    price: 95000, discountPrice: null, stock: 36, soldCount: 4222, addedDate: "2026-12-06",
    image: "assets/books-3/Hi!-in-love.jpg", isFeatured: false, isRecommended: true, isBestSeller: true, isNewArrival: false, isPromo: false, isPreOrder: false,
    description: "Berawal dari sapaan ringan di usia tujuh belas tahun, hubungan Juna dan Zaza diuji saat tuntutan masa depan membuat Juna mengorbankan mimpinya sendiri."
  },
  {
    id: 447, title: "In Love with Player 11", author: "Tarisa",
    category: "Novel", subcategory: "Adaptasi Wattpad & Fiksi Populer",
    publisher: "Romancious", year: 2025, isbn: "978-623-90447-79-7", pages: 316,
    price: 99000, discountPrice: null, stock: 37, soldCount: 4395, addedDate: "2026-12-06",
    image: "assets/books-3/In-Love-with-Player-11.jpg", isFeatured: false, isRecommended: true, isBestSeller: true, isNewArrival: true, isPromo: false, isPreOrder: false,
    description: "Novel sport romance berlatar dunia basket sekolah yang menyoroti dinamika cinta remaja, rasa cemburu, intrik, dan bayang-bayang masa lalu di sekitar Player 11."
  },
  {
    id: 448, title: "Kau, Aku, dan Sepucuk Angpau Merah", author: "Tere Liye",
    category: "Novel", subcategory: "Romansa & Kehidupan",
    publisher: "Gramedia Pustaka Utama", year: 2012, isbn: "978-623-90448-86-8", pages: 512,
    price: 112000, discountPrice: 95200, stock: 38, soldCount: 4568, addedDate: "2026-12-06",
    image: "assets/books-4/Kau-Aku-dan-Sepucu-Angpau-Merah.jpg", isFeatured: true, isRecommended: true, isBestSeller: true, isNewArrival: false, isPromo: true, isPreOrder: false,
    description: "Berlatar Pontianak dan Sungai Kapuas, mengikuti Borno sang pengemudi speedboat yang jatuh hati pada Mei di tengah perbedaan tradisi serta misteri sepucuk angpau merah."
  },
  {
    id: 449, title: "Kumpulan Budak Setan", author: "Eka Kurniawan, Intan Paramaditha, Ugoran Prasad",
    category: "Fiksi & Sastra", subcategory: "Horor & Satir Sosial",
    publisher: "Gramedia Pustaka Utama", year: 2010, isbn: "978-623-90449-93-9", pages: 218,
    price: 88000, discountPrice: null, stock: 39, soldCount: 4741, addedDate: "2026-12-06",
    image: "assets/books-4/Kumpulan-Budak-Setan.jpg", isFeatured: false, isRecommended: true, isBestSeller: true, isNewArrival: false, isPromo: false, isPreOrder: false,
    description: "Antologi 12 cerita pendek horor penghormatan bagi karya Abdullah Harahap yang memadukan mitos mistis lokal dengan sisi gelap psikologi dan realitas sosial."
  },
  {
    id: 450, title: "Love Grows in Between", author: "Armaraher",
    category: "Novel", subcategory: "Adaptasi Alternative Universe (AU)",
    publisher: "Akad Publishing", year: 2024, isbn: "978-623-90450-10-0", pages: 320,
    price: 99000, discountPrice: 84150, stock: 22, soldCount: 4914, addedDate: "2026-12-06",
    image: "assets/books-4/Love-Grows-in-Between.jpg", isFeatured: false, isRecommended: true, isBestSeller: true, isNewArrival: false, isPromo: true, isPreOrder: false,
    description: "Pertemuan Riyan si pekerja bengkel sederhana dan Lia yang menyembuhkan duka kehilangan ayahnya perlahan menumbuhkan cinta tulus di tengah kehadiran pihak ketiga."
  },
  {
    id: 451, title: "Moga Bunda Disayang Allah", author: "Tere Liye",
    category: "Novel", subcategory: "Inspiratif",
    publisher: "Republika Penerbit", year: 2006, isbn: "978-623-90451-17-1", pages: 256,
    price: 85000, discountPrice: 72250, stock: 23, soldCount: 5087, addedDate: "2026-12-06",
    image: "assets/books-4/Moga-Bunda-diSayang-Allah.jpg", isFeatured: true, isRecommended: true, isBestSeller: true, isNewArrival: false, isPromo: true, isPreOrder: false,
    description: "Karang yang terpuruk oleh duka menerima tugas mengajar Melati, anak perempuan penyandang disabilitas ganda, dan lewat kesabaran berhasil memulihkan dunia mereka berdua."
  },
  {
    id: 452, title: "Ndoro Darmabumi", author: "Filiananur_",
    category: "Novel", subcategory: "Fiksi Sejarah & Romansa",
    publisher: "Mediakita", year: 2023, isbn: "978-623-90452-24-2", pages: 352,
    price: 99000, discountPrice: null, stock: 24, soldCount: 5260, addedDate: "2026-12-06",
    image: "assets/books-4/Ndoro-Darmabumi.jpg", isFeatured: false, isRecommended: true, isBestSeller: true, isNewArrival: false, isPromo: false, isPreOrder: false,
    description: "Berlatar era kolonial, mengikuti Peter Van Leeuwen (Darmabumi), pemuda Indo-Eropa yang menghadapi diskriminasi dan menemukan jati diri serta dilema cinta di sebuah desa terpencil."
  },
  {
    id: 453, title: "Negeri Para Bedebah", author: "Tere Liye",
    category: "Novel", subcategory: "Misteri & Thriller",
    publisher: "Gramedia Pustaka Utama", year: 2012, isbn: "978-623-90453-31-3", pages: 440,
    price: 105000, discountPrice: 89250, stock: 25, soldCount: 5433, addedDate: "2026-12-06",
    image: "assets/books-4/Negeri-Para-Bebedah.jpg", isFeatured: true, isRecommended: true, isBestSeller: true, isNewArrival: false, isPromo: true, isPreOrder: false,
    description: "Konsultan keuangan brilian bernama Thomas berkejaran dengan waktu kurang dari 24 jam menyelamatkan bank milik pamannya dari likuidasi di tengah konspirasi elite korup."
  },
  {
    id: 454, title: "Negeri di Ujung Tanduk", author: "Tere Liye",
    category: "Novel", subcategory: "Misteri & Thriller",
    publisher: "Gramedia Pustaka Utama", year: 2013, isbn: "978-623-90454-38-4", pages: 360,
    price: 99000, discountPrice: null, stock: 26, soldCount: 5606, addedDate: "2026-12-06",
    image: "assets/books-4/Negeri-di-ujung-Tanduk.jpg", isFeatured: false, isRecommended: true, isBestSeller: true, isNewArrival: false, isPromo: false, isPreOrder: false,
    description: "Sekuel Negeri Para Bedebah yang menyeret Thomas ke dalam pusaran skandal pembunuhan, intrik pemilu, dan megakorupsi triliunan rupiah yang mengancam hukum negeri."
  },
  {
    id: 455, title: "Perempuan Patah Hati yang Kembali Menemukan Cinta Melalui Mimpi", author: "Eka Kurniawan",
    category: "Fiksi & Sastra", subcategory: "Kumpulan Cerpen",
    publisher: "Bentang Pustaka", year: 2015, isbn: "978-623-90455-45-5", pages: 196,
    price: 85000, discountPrice: null, stock: 27, soldCount: 5779, addedDate: "2026-12-06",
    image: "assets/books-4/Perempuan-Patah-Hati-yang-Kembali-Menemukan-Cinta-melalui-Mimpi.png", isFeatured: false, isRecommended: true, isBestSeller: true, isNewArrival: false, isPromo: false, isPreOrder: false,
    description: "Antologi cerpen tentang cinta dan ironi kehidupan, termasuk kisah perempuan patah hati yang melihat calon kekasihnya berlari di pantai Pangandaran lewat mimpi."
  },
  {
    id: 456, title: "Redemansi", author: "Tarisa",
    category: "Novel", subcategory: "Adaptasi Wattpad & Fiksi Populer",
    publisher: "Romancious", year: 2024, isbn: "978-623-90456-52-6", pages: 304,
    price: 95000, discountPrice: null, stock: 28, soldCount: 5952, addedDate: "2026-12-06",
    image: "assets/books-5/Redemansi.jpg", isFeatured: false, isRecommended: true, isBestSeller: true, isNewArrival: false, isPromo: false, isPreOrder: false,
    description: "Tentang Javier dan Niel yang sama-sama memendam perasaan dalam diam sebelum berani berterus terang dan menjalani hubungan saling mendukung secara setara."
  },
  {
    id: 457, title: "Rembulan Tenggelam di Wajahmu", author: "Tere Liye",
    category: "Novel", subcategory: "Inspiratif",
    publisher: "Republika Penerbit", year: 2009, isbn: "978-623-90457-59-7", pages: 426,
    price: 102000, discountPrice: 86700, stock: 29, soldCount: 6125, addedDate: "2026-12-06",
    image: "assets/books-5/Rembulan-Tenggelam-di-Wajahmu.jpg", isFeatured: true, isRecommended: true, isBestSeller: true, isNewArrival: false, isPromo: true, isPreOrder: false,
    description: "Dalam kondisi koma antara hidup dan mati, Ray diberi kesempatan mengajukan lima pertanyaan besar kehidupan untuk menelusuri masa lalu dan berdamai dengan takdirnya."
  },
  {
    id: 458, title: "Sang Maha Sentana", author: "Filiananur_",
    category: "Novel", subcategory: "Fiksi Sejarah & Romansa",
    publisher: "Mediakita", year: 2024, isbn: "978-623-90458-66-8", pages: 344,
    price: 99000, discountPrice: null, stock: 30, soldCount: 6298, addedDate: "2026-12-06",
    image: "assets/books-5/Sang-Maha-Sentana.jpg", isFeatured: false, isRecommended: true, isBestSeller: true, isNewArrival: false, isPromo: false, isPreOrder: false,
    description: "Berlatar Jawa abad ke-19, bangsawan muda Sentana Aptodarmo nekat menebus kebebasan penari bernama Lembah di Solo, menentang status sosial demi cinta sejati."
  },
  {
    id: 459, title: "Sepotong Hati yang Baru", author: "Tere Liye",
    category: "Fiksi & Sastra", subcategory: "Kumpulan Cerpen",
    publisher: "Mahaka Publishing", year: 2012, isbn: "978-623-90459-73-9", pages: 206,
    price: 79000, discountPrice: null, stock: 31, soldCount: 1971, addedDate: "2026-12-06",
    image: "assets/books-5/Sepotong-Hati-yang-baru.jpg", isFeatured: false, isRecommended: true, isBestSeller: true, isNewArrival: false, isPromo: false, isPreOrder: false,
    description: "Kumpulan cerita pendek tentang patah hati, memaafkan masa lalu, melepaskan keterikatan yang menyakitkan, dan keberanian membuka lembaran kehidupan baru."
  },
  {
    id: 460, title: "Sunset Bersama Rosie", author: "Tere Liye",
    category: "Novel", subcategory: "Romansa & Kehidupan",
    publisher: "Republika Penerbit", year: 2011, isbn: "978-623-90460-80-0", pages: 426,
    price: 99000, discountPrice: 84150, stock: 32, soldCount: 2144, addedDate: "2026-12-06",
    image: "assets/books-1/Sunset-bersama-Rosie.jpg", isFeatured: false, isRecommended: true, isBestSeller: true, isNewArrival: false, isPromo: true, isPreOrder: false,
    description: "Malik memendam cinta seumur hidup kepada sahabat kecilnya Rosie, dan kembali hadir menjadi penyembuh di saat tragedi besar mengguncang keluarga Rosie."
  },
  {
    id: 461, title: "Teruslah Bodoh Jangan Pintar", author: "Tere Liye",
    category: "Novel", subcategory: "Drama & Satir",
    publisher: "Sabak Grip Nusantara", year: 2024, isbn: "978-623-90461-87-1", pages: 372,
    price: 99000, discountPrice: 84150, stock: 33, soldCount: 2317, addedDate: "2026-12-06",
    image: "assets/books-1/Teruslah-Bodoh-Jangan-Pintar.jpg", isFeatured: true, isRecommended: true, isBestSeller: true, isNewArrival: false, isPromo: true, isPreOrder: false,
    description: "Novel satir sosial tajam khas Tere Liye yang menyentil kemunafikan publik modern serta mengingatkan nilai ketulusan di tengah dunia yang gemar berpura-pura pintar."
  },
  {
    id: 462, title: "When Fate Brings Us Together", author: "Sinar Angsa Media",
    category: "Novel", subcategory: "Adaptasi Alternative Universe (AU)",
    publisher: "Sinar Angsa Media", year: 2024, isbn: "978-623-90462-94-2", pages: 312,
    price: 95000, discountPrice: null, stock: 34, soldCount: 2490, addedDate: "2026-12-06",
    image: "assets/books-1/When-Fate-Brings-Us-Together.jpg", isFeatured: false, isRecommended: true, isBestSeller: false, isNewArrival: false, isPromo: false, isPreOrder: false,
    description: "Mengangkat kisah sahabat masa kecil Shawn Sebastian dan Stella Keith Ashley yang terjebak dilema antara meresmikan perasaan cinta atau menjaga keutuhan persahabatan."
  },
  {
    id: 463, title: "Yang Telah Lama Pergi", author: "Tere Liye",
    category: "Novel", subcategory: "Fantasi & Petualangan",
    publisher: "Sabak Grip Nusantara", year: 2023, isbn: "978-623-90463-11-3", pages: 444,
    price: 105000, discountPrice: null, stock: 35, soldCount: 2663, addedDate: "2026-12-06",
    image: "assets/books-1/Yang-Telah-Lama-Pergi.jpg", isFeatured: false, isRecommended: true, isBestSeller: true, isNewArrival: false, isPromo: false, isPreOrder: false,
    description: "Kisah lanjutan semesta Pulang-Pergi yang mengupas pertobatan, pencarian jati diri, melepaskan dendam masa lalu, dan menemukan kedamaian sejati."
  },
  {
    id: 464, title: "Abang dan Semesta", author: "Sky",
    category: "Novel", subcategory: "Fiksi Keluarga",
    publisher: "Akad Publishing", year: 2024, isbn: "978-623-90464-18-4", pages: 316,
    price: 98000, discountPrice: null, stock: 36, soldCount: 2836, addedDate: "2026-12-06",
    image: "assets/books-2/abang-dan-semesta.jpg", isFeatured: false, isRecommended: true, isBestSeller: true, isNewArrival: false, isPromo: false, isPreOrder: false,
    description: "Menyoroti dinamika kehidupan bersaudara dalam satu atap keluarga dengan porsi cerita, beban batin, serta hangatnya saling melengkapi di tengah kerasnya persoalan hidup."
  },
  {
    id: 465, title: "#AboutFriends", author: "Tere Liye",
    category: "Pengembangan Diri", subcategory: "Refleksi & Kutipan",
    publisher: "Gramedia Pustaka Utama", year: 2017, isbn: "978-623-90465-25-5", pages: 160,
    price: 75000, discountPrice: null, stock: 37, soldCount: 3009, addedDate: "2026-12-06",
    image: "assets/books-2/about-friendship.jpg", isFeatured: false, isRecommended: true, isBestSeller: true, isNewArrival: false, isPromo: false, isPreOrder: false,
    description: "Buku kumpulan 100 kutipan pilihan tentang makna persahabatan sejati—mengingatkan bahwa sahabat tulus selalu punya tempat istimewa meski dipisahkan jarak dan waktu."
  },
  {
    id: 466, title: "#AboutLife", author: "Tere Liye",
    category: "Pengembangan Diri", subcategory: "Refleksi & Kutipan",
    publisher: "Gramedia Pustaka Utama", year: 2017, isbn: "978-623-90466-32-6", pages: 160,
    price: 75000, discountPrice: null, stock: 38, soldCount: 3182, addedDate: "2026-12-06",
    image: "assets/books-2/about-life.jpg", isFeatured: false, isRecommended: true, isBestSeller: true, isNewArrival: false, isPromo: false, isPreOrder: false,
    description: "Buku kumpulan 100 kutipan reflektif seputar rahasia kehidupan, takdir, kesabaran, kebahagiaan, dan cara menyikapi hari-hari berat dengan lapang dada."
  },
  {
    id: 467, title: "#AboutLove", author: "Tere Liye",
    category: "Pengembangan Diri", subcategory: "Refleksi & Kutipan",
    publisher: "Gramedia Pustaka Utama", year: 2016, isbn: "978-623-90467-39-7", pages: 160,
    price: 75000, discountPrice: null, stock: 39, soldCount: 3355, addedDate: "2026-12-06",
    image: "assets/books-2/about-love.jpg", isFeatured: false, isRecommended: true, isBestSeller: true, isNewArrival: false, isPromo: false, isPreOrder: false,
    description: "Kumpulan 100 kutipan pilihan tentang cinta—mengajak pembaca memahami kedewasaan, keberanian, kesetiaan, hingga keikhlasan dalam mencintai."
  },
  {
    id: 468, title: "After Losing You", author: "Wulan Nuramalia",
    category: "Novel", subcategory: "Fiksi Keluarga",
    publisher: "Mediakita", year: 2023, isbn: "978-623-90468-46-8", pages: 320,
    price: 99000, discountPrice: 84150, stock: 22, soldCount: 3528, addedDate: "2026-12-06",
    image: "assets/books-2/after-losing-you.jpg", isFeatured: false, isRecommended: true, isBestSeller: true, isNewArrival: false, isPromo: true, isPreOrder: false,
    description: "Spin-off dari 7 Prajurit Bapak yang menyoroti perjuangan hidup Asep Jonathan menghadapi tekanan ekonomi keluarga dan utang demi menepati janji serta cintanya pada Selena."
  },
  {
    id: 469, title: "Bahu Anak Pertama", author: "Armaraher",
    category: "Novel", subcategory: "Adaptasi Alternative Universe (AU)",
    publisher: "Akad Publishing", year: 2024, isbn: "978-623-90469-53-9", pages: 304,
    price: 99000, discountPrice: 84150, stock: 23, soldCount: 3701, addedDate: "2026-12-06",
    image: "assets/books-2/bahu-anak-pertama.jpg", isFeatured: true, isRecommended: true, isBestSeller: true, isNewArrival: false, isPromo: true, isPreOrder: false,
    description: "Menggambarkan beban mental Danan sebagai anak sulung generasi sandwich yang menanggung seluruh tuntutan ekonomi keluarga di tengah perlakuan tak adil orang tuanya."
  },
  {
    id: 470, title: "Berandal R", author: "I. A. A. Djiwaraga",
    category: "Novel", subcategory: "Adaptasi Wattpad & Fiksi Populer",
    publisher: "Akad Publishing", year: 2024, isbn: "978-623-90470-60-0", pages: 348,
    price: 99000, discountPrice: null, stock: 24, soldCount: 3874, addedDate: "2026-12-06",
    image: "assets/books-2/berandal-r.jpg", isFeatured: false, isRecommended: true, isBestSeller: true, isNewArrival: false, isPromo: false, isPreOrder: false,
    description: "Kisah remaja berlatar geng motor tentang Harugo Nubagja dan dinamika romansa sekolah penuh rahasia ketika seorang penulis muda terseret lingkaran pergaulan mereka."
  },
  {
    id: 471, title: "Best Part", author: "Dwi",
    category: "Novel", subcategory: "Adaptasi Alternative Universe (AU)",
    publisher: "Bukune", year: 2024, isbn: "978-623-90471-67-1", pages: 312,
    price: 99000, discountPrice: null, stock: 25, soldCount: 4047, addedDate: "2026-12-06",
    image: "assets/books-2/best-part.jpg", isFeatured: false, isRecommended: true, isBestSeller: true, isNewArrival: false, isPromo: false, isPreOrder: false,
    description: "Diangkat dari AU Twitter tentang Gamalandra Refaldo sang penyiar radio kampus yang dingin dengan Aletta yang ceria, menguji batas komunikasi serta ketakutan kehilangan."
  },
  {
    id: 472, title: "Between Scar and Star", author: "Ama_Rahmaaa",
    category: "Novel", subcategory: "Adaptasi Alternative Universe (AU)",
    publisher: "Sinar Angsa Media", year: 2024, isbn: "978-623-90472-74-2", pages: 316,
    price: 95000, discountPrice: null, stock: 26, soldCount: 4220, addedDate: "2026-12-06",
    image: "assets/books-2/between-scar-and-star.jpg", isFeatured: false, isRecommended: true, isBestSeller: true, isNewArrival: false, isPromo: false, isPreOrder: false,
    description: "Rhea yang selalu merasa tersisih oleh keluarganya dipertemukan dengan Skala—dua jiwa penuh luka yang perlahan membangun tempat pulang yang aman bersama."
  },
  {
    id: 473, title: "Bila Esok Ayah Tiada", author: "Muhamad Yasir",
    category: "Pengembangan Diri", subcategory: "Keluarga & Refleksi",
    publisher: "Pustaka Al-Kautsar", year: 2024, isbn: "978-623-90473-81-3", pages: 224,
    price: 82000, discountPrice: null, stock: 27, soldCount: 4393, addedDate: "2026-12-06",
    image: "assets/books-2/bila-esok-ayah-tiada.jpg", isFeatured: false, isRecommended: true, isBestSeller: true, isNewArrival: false, isPromo: false, isPreOrder: false,
    description: "Rangkaian kisah inspiratif dan renungan menyentuh tentang pengorbanan seorang ayah yang sering kali baru disadari anak-anaknya setelah kepergiannya."
  },
  {
    id: 474, title: "Brothershit Aftermath", author: "Jingga",
    category: "Novel", subcategory: "Adaptasi Alternative Universe (AU)",
    publisher: "Bukune", year: 2024, isbn: "978-623-90474-88-4", pages: 344,
    price: 99000, discountPrice: null, stock: 28, soldCount: 4566, addedDate: "2026-12-06",
    image: "assets/books-2/brothershit-aftermath.jpg", isFeatured: false, isRecommended: true, isBestSeller: true, isNewArrival: false, isPromo: false, isPreOrder: false,
    description: "Musim kedua kisah persaudaraan Sadewa Bhumisara dan adik tirinya Nakula Bagaskara dalam menghadapi stigma sosial serta silsilah keluarga yang ketat."
  },
  {
    id: 475, title: "Bumi dan Lukanya", author: "Revianaaprl",
    category: "Novel", subcategory: "Adaptasi Alternative Universe (AU)",
    publisher: "Coconut Books", year: 2024, isbn: "978-623-90475-95-5", pages: 332,
    price: 99000, discountPrice: 84150, stock: 29, soldCount: 4739, addedDate: "2026-12-06",
    image: "assets/books-2/bumi-dan-lukanya.jpg", isFeatured: false, isRecommended: true, isBestSeller: true, isNewArrival: false, isPromo: true, isPreOrder: false,
    description: "Remaja bernama Bumi Putra Langit yang tumbuh terabaikan dan divonis kanker darah bertemu Senjani, gadis yang menjadi obat sekaligus tempat ternyaman untuk bertahan hidup."
  },
  {
    id: 476, title: "Burning Red", author: "Jue",
    category: "Novel", subcategory: "Adaptasi Alternative Universe (AU)",
    publisher: "Skuad Publishing", year: 2024, isbn: "978-623-90476-12-6", pages: 308,
    price: 95000, discountPrice: null, stock: 30, soldCount: 4912, addedDate: "2026-12-06",
    image: "assets/books-2/burning-red.jpg", isFeatured: false, isRecommended: true, isBestSeller: false, isNewArrival: false, isPromo: false, isPreOrder: false,
    description: "Novel romansa remaja karya Jue yang memotret dinamika emosi intens, rahasia masa lalu, dan pergulatan hati dalam mencari arti cinta serta penerimaan diri."
  },
  {
    id: 477, title: "Butterflies Between Us", author: "Rieke Agnes",
    category: "Novel", subcategory: "Adaptasi Alternative Universe (AU)",
    publisher: "Akad Publishing", year: 2024, isbn: "978-623-90477-19-7", pages: 320,
    price: 99000, discountPrice: null, stock: 31, soldCount: 5085, addedDate: "2026-12-06",
    image: "assets/books-2/butterflies-between-us.jpg", isFeatured: false, isRecommended: true, isBestSeller: true, isNewArrival: false, isPromo: false, isPreOrder: false,
    description: "Nayesha Lunara yang hidupnya penuh aturan ketat orang tua bertemu Kael si pemain futsal berjiwa bebas yang mengajaknya keluar dari zona nyaman."
  },
  {
    id: 478, title: "Butterflies", author: "Ale",
    category: "Novel", subcategory: "Adaptasi Alternative Universe (AU)",
    publisher: "Bukune", year: 2023, isbn: "978-623-90478-26-8", pages: 296,
    price: 95000, discountPrice: null, stock: 32, soldCount: 5258, addedDate: "2026-12-06",
    image: "assets/books-2/butterflies.jpg", isFeatured: false, isRecommended: true, isBestSeller: true, isNewArrival: false, isPromo: false, isPreOrder: false,
    description: "Kisah pertemuan Abel Khaizure sang barista dan siswi bernama Amara Nibiru di kedai kopi, merangkai perjalanan penyembuhan luka batin yang puitis dan hangat."
  },
  {
    id: 479, title: "Cover Girl on My Court", author: "Della Lesmana",
    category: "Novel", subcategory: "Adaptasi Wattpad & Fiksi Populer",
    publisher: "Romancious", year: 2023, isbn: "978-623-90479-33-9", pages: 316,
    price: 95000, discountPrice: null, stock: 33, soldCount: 5431, addedDate: "2026-12-06",
    image: "assets/books-2/cover-girl-on-my-court.jpg", isFeatured: false, isRecommended: true, isBestSeller: false, isNewArrival: false, isPromo: false, isPreOrder: false,
    description: "Kael Sebastian sang kapten basket sekolah jatuh hati pada Iris Amara Putri sang gadis sampul populer dan berusaha menaklukkan hatinya lewat cara-cara penuh kejutan."
  },
  {
    id: 480, title: "Dago Love Story", author: "Skysphire",
    category: "Novel", subcategory: "Adaptasi Alternative Universe (AU)",
    publisher: "Bukune", year: 2023, isbn: "978-623-90480-40-0", pages: 328,
    price: 99000, discountPrice: null, stock: 34, soldCount: 5604, addedDate: "2026-12-06",
    image: "assets/books-2/dago-love-story.jpg", isFeatured: false, isRecommended: true, isBestSeller: true, isNewArrival: false, isPromo: false, isPreOrder: false,
    description: "Dago Kalingga yang larut dalam dunia malam tanpa percaya cinta mulai berubah sejak bertemu Shireena Mentari, gadis hangat yang menyinari hari-harinya."
  },
  {
    id: 481, title: "Dago Setelah Hujan", author: "Skysphire",
    category: "Novel", subcategory: "Adaptasi Alternative Universe (AU)",
    publisher: "Bukune", year: 2024, isbn: "978-623-90481-47-1", pages: 336,
    price: 99000, discountPrice: 84150, stock: 35, soldCount: 5777, addedDate: "2026-12-06",
    image: "assets/books-2/dago-setelah-hujan.jpg", isFeatured: false, isRecommended: true, isBestSeller: true, isNewArrival: false, isPromo: true, isPreOrder: false,
    description: "Sekuel Dago Love Story yang menyoroti fase pernikahan Dago dan Mentari saat keduanya dihadapkan pada persidangan perpisahan dan pertanyaan tentang sisa cinta."
  },
  {
    id: 482, title: "Dear J", author: "L. Lullaby",
    category: "Novel", subcategory: "Adaptasi Alternative Universe (AU)",
    publisher: "Akad Publishing", year: 2023, isbn: "978-623-90482-54-2", pages: 324,
    price: 99000, discountPrice: null, stock: 36, soldCount: 5950, addedDate: "2026-12-06",
    image: "assets/books-3/dear-j.jpg", isFeatured: false, isRecommended: true, isBestSeller: true, isNewArrival: false, isPromo: false, isPreOrder: false,
    description: "Mengisahkan Na Jaemin, remaja tunawicara korban perundungan keluarga dan sekolah, yang hidupnya mulai bercahaya saat mengenal Jung Jeha sebelum takdir menguji mereka."
  },
  {
    id: 483, title: "Destiny Wore the Right Name", author: "Indah Aini",
    category: "Novel", subcategory: "Adaptasi Alternative Universe (AU)",
    publisher: "Akad Publishing", year: 2024, isbn: "978-623-90483-61-3", pages: 316,
    price: 95000, discountPrice: null, stock: 37, soldCount: 6123, addedDate: "2026-12-06",
    image: "assets/books-3/destiny-wore-the-right-name.jpg", isFeatured: false, isRecommended: true, isBestSeller: false, isNewArrival: false, isPromo: false, isPreOrder: false,
    description: "Karina Josephine sang pemilik toko roti menutup hati usai putus dari artis ibu kota, namun justru dihadapkan pada dua pria baru sekaligus kembalinya sang mantan."
  },
  {
    id: 484, title: "Dikatakan atau Tidak Dikatakan, Itu Tetap Cinta", author: "Tere Liye",
    category: "Fiksi & Sastra", subcategory: "Puisi & Sajak",
    publisher: "Gramedia Pustaka Utama", year: 2016, isbn: "978-623-90484-68-4", pages: 128,
    price: 75000, discountPrice: null, stock: 38, soldCount: 6296, addedDate: "2026-12-06",
    image: "assets/books-3/dikatakan-atau-tidak-dikatakan-itu-tetap-cinta.jpg", isFeatured: false, isRecommended: true, isBestSeller: true, isNewArrival: false, isPromo: false, isPreOrder: false,
    description: "Kumpulan 24 sajak cinta berilustrasi tentang ketulusan menyimpan rasa dalam sabar dan kehormatan tanpa harus tergesa mengucapkannya."
  },
  {
    id: 485, title: "Dirgantara dan Kepulangan", author: "Jaquenza Eden",
    category: "Novel", subcategory: "Adaptasi Alternative Universe (AU)",
    publisher: "Akad Publishing", year: 2024, isbn: "978-623-90485-75-5", pages: 320,
    price: 99000, discountPrice: 84150, stock: 39, soldCount: 1969, addedDate: "2026-12-06",
    image: "assets/books-3/dirgantara-dan-kepulangan.jpg", isFeatured: false, isRecommended: true, isBestSeller: true, isNewArrival: false, isPromo: true, isPreOrder: false,
    description: "Di balik sosok Araka Biru Dirgantara yang tampak sempurna sebagai asisten dosen penyayang, ia memendam trauma mendalam hingga kekasihnya Kalani berjuang menyelamatkannya."
  },
  {
    id: 486, title: "Dongeng untuk Raka", author: "Armaraher",
    category: "Novel", subcategory: "Fiksi Keluarga",
    publisher: "Akad Publishing", year: 2024, isbn: "978-623-90486-82-6", pages: 308,
    price: 98000, discountPrice: null, stock: 22, soldCount: 2142, addedDate: "2026-12-06",
    image: "assets/books-3/dongeng-untuk-raka.jpg", isFeatured: false, isRecommended: true, isBestSeller: true, isNewArrival: false, isPromo: false, isPreOrder: false,
    description: "Damar merawat adiknya Raka setelah orang tua mereka tiada dan mencoba menenangkannya lewat dongeng pengantar, yang justru menjerat Damar pada kenyataan pahit."
  },
  {
    id: 487, title: "Eknath", author: "Sotogapaketomat",
    category: "Novel", subcategory: "Adaptasi Alternative Universe (AU)",
    publisher: "Bukune", year: 2024, isbn: "978-623-90487-89-7", pages: 312,
    price: 99000, discountPrice: null, stock: 23, soldCount: 2315, addedDate: "2026-12-06",
    image: "assets/books-3/eknath.jpg", isFeatured: false, isRecommended: true, isBestSeller: true, isNewArrival: false, isPromo: false, isPreOrder: false,
    description: "Dokter hewan bernama Kaluna yang mengidolakan band East Coast tak sengaja kedatangan pasien kucing peliharaan milik Juan Eknath, sang gitaris band idolanya."
  },
  {
    id: 488, title: "Elegi Haekal", author: "Dhia'an Farah",
    category: "Novel", subcategory: "Adaptasi Alternative Universe (AU)",
    publisher: "Loveable", year: 2024, isbn: "978-623-90488-96-8", pages: 336,
    price: 99000, discountPrice: 84150, stock: 24, soldCount: 2488, addedDate: "2026-12-06",
    image: "assets/books-3/elegi-haekal.jpg", isFeatured: false, isRecommended: true, isBestSeller: true, isNewArrival: false, isPromo: true, isPreOrder: false,
    description: "Haekal Hanasta (17) yang hanya tinggal berdua dengan ibunya merindukan dekapan kasih sayang, tanpa tahu kehadirannya justru membuka luka lama sang ibu."
  },
  {
    id: 489, title: "Entice and Entrap: Ian Kalima", author: "Kezia Olivia",
    category: "Novel", subcategory: "Adaptasi Alternative Universe (AU)",
    publisher: "Coconut Books", year: 2024, isbn: "978-623-90489-13-9", pages: 316,
    price: 95000, discountPrice: null, stock: 25, soldCount: 2661, addedDate: "2026-12-06",
    image: "assets/books-3/entice-dan-entrap.jpg", isFeatured: false, isRecommended: true, isBestSeller: true, isNewArrival: false, isPromo: false, isPreOrder: false,
    description: "Mahasiswa Sastra Indonesia bernama Ian Kalima berniat pensiun dari aliansi pers kampus dan membidik Cika sebagai penggantinya lewat PDKT kocak penuh kejutan."
  },
  {
    id: 490, title: "Face Claim", author: "Hanania Fidela Leylani",
    category: "Novel", subcategory: "Adaptasi Alternative Universe (AU)",
    publisher: "Akad Publishing", year: 2023, isbn: "978-623-90490-20-0", pages: 296,
    price: 95000, discountPrice: null, stock: 26, soldCount: 2834, addedDate: "2026-12-06",
    image: "assets/books-3/face-claim.jpg", isFeatured: false, isRecommended: true, isBestSeller: false, isNewArrival: false, isPromo: false, isPreOrder: false,
    description: "Kisah Jiro yang langsung terpikat pada pandangan pertama kepada seorang gadis karena wangi parfumnya mengingatkannya pada kehangatan mendiang ibunya."
  },
  {
    id: 491, title: "Fate Took the Long Way Home", author: "Indah Aini",
    category: "Novel", subcategory: "Adaptasi Alternative Universe (AU)",
    publisher: "Akad Publishing", year: 2024, isbn: "978-623-90491-27-1", pages: 324,
    price: 98000, discountPrice: null, stock: 27, soldCount: 3007, addedDate: "2026-12-06",
    image: "assets/books-3/fate-took-the-long-way-home.jpg", isFeatured: false, isRecommended: true, isBestSeller: true, isNewArrival: false, isPromo: false, isPreOrder: false,
    description: "Milena Jevanka berusaha melupakan mantan kekasihnya Leonel Azriel Maverick, namun takdir mempertemukan mereka kembali di kampus yang sama di tengah badai masalah keluarga."
  },
  {
    id: 492, title: "Finding K", author: "Pilar Wijaya",
    category: "Novel", subcategory: "Adaptasi Alternative Universe (AU)",
    publisher: "Sinar Angsa Media", year: 2024, isbn: "978-623-90492-34-2", pages: 328,
    price: 99000, discountPrice: null, stock: 28, soldCount: 3180, addedDate: "2026-12-06",
    image: "assets/books-3/finding-K.jpg", isFeatured: false, isRecommended: true, isBestSeller: true, isNewArrival: false, isPromo: false, isPreOrder: false,
    description: "Ken Azzuro yang hidup dalam bayang luka keluarga menemukan tempat aman pada Kanya Sa Harum, sebelum rahasia masa lalu menguji batas kekuatan mereka berdua."
  },
  {
    id: 493, title: "Gadis Fahri 2", author: "Gisela Orealine",
    category: "Novel", subcategory: "Adaptasi Alternative Universe (AU)",
    publisher: "Akad Publishing", year: 2024, isbn: "978-623-90493-41-3", pages: 312,
    price: 95000, discountPrice: null, stock: 29, soldCount: 3353, addedDate: "2026-12-06",
    image: "assets/books-3/gadis-fahri-2.jpg", isFeatured: false, isRecommended: true, isBestSeller: false, isNewArrival: false, isPromo: false, isPreOrder: false,
    description: "Hubungan Fahri dan Gladys goyah saat Gadis—perempuan dari masa lalu Fahri yang baru bercerai—mendadak kembali dan menguji ketulusan perasaan Fahri."
  },
  {
    id: 494, title: "Hallebore", author: "Kelled",
    category: "Novel", subcategory: "Adaptasi Alternative Universe (AU)",
    publisher: "Penerbit Tekad", year: 2024, isbn: "978-623-90494-48-4", pages: 320,
    price: 99000, discountPrice: null, stock: 30, soldCount: 3526, addedDate: "2026-12-06",
    image: "assets/books-3/hallebore.jpg", isFeatured: false, isRecommended: true, isBestSeller: true, isNewArrival: false, isPromo: false, isPreOrder: false,
    description: "Anne yang tiap malam masih mengirim pesan ke nomor mendiang Andrew dibuat terpaku saat pesan itu dibalas, tepat ketika Kaellian mulai mengisi hatinya di toko bunga."
  },
  {
    id: 495, title: "Harga Sebuah Percaya", author: "Tere Liye",
    category: "Novel", subcategory: "Fantasi & Petualangan",
    publisher: "Mahaka Publishing", year: 2017, isbn: "978-623-90495-55-5", pages: 304,
    price: 89000, discountPrice: null, stock: 31, soldCount: 3699, addedDate: "2026-12-06",
    image: "assets/books-3/harga-sebuah-percaya.jpg", isFeatured: false, isRecommended: true, isBestSeller: true, isNewArrival: false, isPromo: false, isPreOrder: false,
    description: "Jim si pemain biola yatim piatu menempuh pelayaran epik bersama armada Kota Terapung menuju Tanah Harapan demi membuktikan kesetiaan dan berdamai dengan kematian Nayla."
  },
  {
    id: 496, title: "Hello (Again), Cello", author: "Nadia Ristivani",
    category: "Novel", subcategory: "Adaptasi Alternative Universe (AU)",
    publisher: "Bukune", year: 2023, isbn: "978-623-90496-62-6", pages: 336,
    price: 105000, discountPrice: 89250, stock: 32, soldCount: 3872, addedDate: "2026-12-06",
    image: "assets/books-3/hello-(again)-cello.jpg", isFeatured: false, isRecommended: true, isBestSeller: true, isNewArrival: false, isPromo: true, isPreOrder: false,
    description: "Edisi kelanjutan kisah Helga dan Cello yang merangkum perjalanan hari-hari bahagia mereka setelah dipertemukan kembali oleh takdir dan berhasil melewati luka masa lalu."
  },
  {
    id: 497, title: "Hi, Kaloka Aswara!", author: "Tahuisiy",
    category: "Novel", subcategory: "Adaptasi Alternative Universe (AU)",
    publisher: "Sinar Angsa Media", year: 2024, isbn: "978-623-90497-69-7", pages: 308,
    price: 95000, discountPrice: null, stock: 33, soldCount: 4045, addedDate: "2026-12-06",
    image: "assets/books-3/hi-kaloka-aswara.jpg", isFeatured: false, isRecommended: true, isBestSeller: false, isNewArrival: false, isPromo: false, isPreOrder: false,
    description: "Spin-off Hold Me, Never Let Go tentang Kaloka yang hidup di bawah perlindungan ketat keluarganya, hingga sahabat kecilnya Rengganis menumbuhkan cinta yang mengubah hidupnya."
  },
  {
    id: 498, title: "In (Wounded) Love", author: "Pilar Wijaya",
    category: "Novel", subcategory: "Adaptasi Alternative Universe (AU)",
    publisher: "Gramedia Pustaka Utama", year: 2024, isbn: "978-623-90498-76-8", pages: 336,
    price: 99000, discountPrice: 84150, stock: 34, soldCount: 4218, addedDate: "2026-12-06",
    image: "assets/books-3/in-(wounded)-love.jpg", isFeatured: false, isRecommended: true, isBestSeller: true, isNewArrival: false, isPromo: true, isPreOrder: false,
    description: "Di tengah himpitan ekonomi dan pengkhianatan kekasihnya Gaven, mahasiswi perantauan Mayda Zaxera menemukan ketulusan cinta dari Aleric Harvey yang diam-diam menjaganya tiga tahun."
  },
  {
    id: 499, title: "Injury Time UTBK-SNBT 2027", author: "Tim Kompas Ilmu",
    category: "Pendidikan & Referensi", subcategory: "Persiapan Ujian & Tes",
    publisher: "Kompas Ilmu", year: 2026, isbn: "978-623-90499-83-9", pages: 464,
    price: 138000, discountPrice: 117300, stock: 35, soldCount: 4391, addedDate: "2026-12-06",
    image: "assets/books-3/injury-time-utbk-snbt-2027.png", isFeatured: false, isRecommended: true, isBestSeller: true, isNewArrival: true, isPromo: true, isPreOrder: false,
    description: "Panduan strategis UTBK-SNBT 2027 berisi rangkuman 7 subtes terbaru, bank soal bertingkat hingga level HOTS, trik cepat pengerjaan, serta simulasi tryout online."
  },
  {
    id: 500, title: "Janji", author: "Tere Liye",
    category: "Novel", subcategory: "Inspiratif",
    publisher: "Sabak Grip Nusantara", year: 2021, isbn: "978-623-90500-90-0", pages: 488,
    price: 105000, discountPrice: 89250, stock: 36, soldCount: 4564, addedDate: "2026-12-06",
    image: "assets/books-3/janji.jpeg", isFeatured: true, isRecommended: true, isBestSeller: true, isNewArrival: false, isPromo: true, isPreOrder: false,
    description: "Tiga santri pembuat onar—Hasan, Baso, dan Kaharuddin—mendapat misi mencari mantan santri bernama Bahar, membawa mereka menyelami arti persahabatan, pengorbanan, dan janji."
  },
  {
    id: 501, title: "Jila & Juna", author: "Sandriani Pace",
    category: "Novel", subcategory: "Adaptasi Alternative Universe (AU)",
    publisher: "Akad Publishing", year: 2024, isbn: "978-623-90501-97-1", pages: 304,
    price: 95000, discountPrice: null, stock: 37, soldCount: 4737, addedDate: "2026-12-06",
    image: "assets/books-3/jila-dan-juna.jpg", isFeatured: false, isRecommended: true, isBestSeller: false, isNewArrival: false, isPromo: false, isPreOrder: false,
    description: "Kedekatan dan obrolan malam membuat Jila berharap lebih kepada Juna, hingga ia sadar tidak semua kedekatan berujung kepastian ketika Juna menyukai sahabat mereka sendiri."
  },
  {
    id: 502, title: "Just Friend, Right?", author: "Regita & Lenn Liu",
    category: "Novel", subcategory: "Adaptasi Alternative Universe (AU)",
    publisher: "Tekad Media Cakrawala", year: 2024, isbn: "978-623-90502-14-2", pages: 316,
    price: 99000, discountPrice: null, stock: 38, soldCount: 4910, addedDate: "2026-12-06",
    image: "assets/books-3/just-friend-right.jpg", isFeatured: false, isRecommended: true, isBestSeller: true, isNewArrival: false, isPromo: false, isPreOrder: false,
    description: "Aji dan Selena terjebak friendzone penuh penyangkalan dan cemburu diam-diam, sampai rahasia yang disimpan Selena memaksa Aji jujur pada isi hatinya."
  },
  {
    id: 503, title: "Kau Sungguh Boleh Pergi", author: "Tere Liye",
    category: "Fiksi & Sastra", subcategory: "Puisi & Sajak",
    publisher: "Sabak Grip Nusantara", year: 2024, isbn: "978-623-90503-21-3", pages: 112,
    price: 75000, discountPrice: null, stock: 39, soldCount: 5083, addedDate: "2026-12-06",
    image: "assets/books-4/kau-sungguh-boleh-pergi.jpg", isFeatured: false, isRecommended: true, isBestSeller: true, isNewArrival: false, isPromo: false, isPreOrder: false,
    description: "Kumpulan sajak tentang cinta, patah hati, dan keikhlasan melepaskan orang terkasih dengan keyakinan bahwa fajar baru pasti tiba setelah malam gelap."
  },
  {
    id: 504, title: "Komet", author: "Tere Liye",
    category: "Novel", subcategory: "Fantasi & Petualangan",
    publisher: "Gramedia Pustaka Utama", year: 2018, isbn: "978-623-90504-28-4", pages: 384,
    price: 99000, discountPrice: null, stock: 22, soldCount: 5256, addedDate: "2026-12-06",
    image: "assets/books-4/komet.jpg", isFeatured: false, isRecommended: true, isBestSeller: true, isNewArrival: false, isPromo: false, isPreOrder: false,
    description: "Buku ke-6 Serial Bumi yang membawa Raib, Seli, dan Ali menjelajah Klan Komet di tengah Festival Bunga Matahari demi mencari pusaka terkuat melawan Si Tanpa Mahkota."
  },
  {
    id: 505, title: "Komet Minor", author: "Tere Liye",
    category: "Novel", subcategory: "Fantasi & Petualangan",
    publisher: "Gramedia Pustaka Utama", year: 2019, isbn: "978-623-90505-35-5", pages: 376,
    price: 99000, discountPrice: 84150, stock: 23, soldCount: 5429, addedDate: "2026-12-06",
    image: "assets/books-4/komet-minor.jpg", isFeatured: false, isRecommended: true, isBestSeller: true, isNewArrival: false, isPromo: true, isPreOrder: false,
    description: "Kelanjutan langsung Komet (Serial Bumi #7) ketika pengkhianatan Si Tanpa Mahkota membuat Raib, Seli, dan Ali terdampar di Klan Komet Minor bersama Master B."
  },
  {
    id: 506, title: "Lelaki Harimau", author: "Eka Kurniawan",
    category: "Fiksi & Sastra", subcategory: "Sastra Kontemporer",
    publisher: "Gramedia Pustaka Utama", year: 2004, isbn: "978-623-90506-42-6", pages: 192,
    price: 85000, discountPrice: null, stock: 24, soldCount: 5602, addedDate: "2026-12-06",
    image: "assets/books-4/lelaki-harimau.jpg", isFeatured: false, isRecommended: true, isBestSeller: true, isNewArrival: false, isPromo: false, isPreOrder: false,
    description: "Novel sastra realisme magis tentang pemuda bernama Margio yang membunuh Anwar Sadat serta mengaku melakukannya lewat harimau putih di dalam dirinya di tengah keluarga penuh luka."
  },
  {
    id: 507, title: "Lovechitec", author: "Windy Joana H.",
    category: "Novel", subcategory: "Adaptasi Wattpad & Fiksi Populer",
    publisher: "Bukune", year: 2023, isbn: "978-623-90507-49-7", pages: 320,
    price: 95000, discountPrice: null, stock: 25, soldCount: 5775, addedDate: "2026-12-06",
    image: "assets/books-4/lovechitec.jpg", isFeatured: false, isRecommended: true, isBestSeller: false, isNewArrival: false, isPromo: false, isPreOrder: false,
    description: "Ajeng nekat masuk jurusan arsitektur dan berbohong demi mendekati Rendy si mahasiswa arsitektur berhati dingin, sampai kebohongannya sendiri mengancam segalanya."
  },
  {
    id: 508, title: "Lukisan Tanpa Warna", author: "Tarisa",
    category: "Novel", subcategory: "Adaptasi Wattpad & Fiksi Populer",
    publisher: "Romancious", year: 2024, isbn: "978-623-90508-56-8", pages: 308,
    price: 95000, discountPrice: null, stock: 26, soldCount: 5948, addedDate: "2026-12-06",
    image: "assets/books-4/lukisan-tanpa-warna.jpg", isFeatured: false, isRecommended: true, isBestSeller: true, isNewArrival: false, isPromo: false, isPreOrder: false,
    description: "Juwita Mireya yang terlahir buta warna total menuangkan perasaan lewat sketsa hitam-putih sebelum kehadiran gitaris muda Elang Ragasta mengenalkannya pada warna kehidupan."
  },
  {
    id: 509, title: "Make U Mine", author: "Indah Aini",
    category: "Novel", subcategory: "Adaptasi Alternative Universe (AU)",
    publisher: "Akad Publishing", year: 2023, isbn: "978-623-90509-63-9", pages: 304,
    price: 95000, discountPrice: null, stock: 27, soldCount: 6121, addedDate: "2026-12-06",
    image: "assets/books-4/make-u-mine.jpg", isFeatured: false, isRecommended: true, isBestSeller: false, isNewArrival: false, isPromo: false, isPreOrder: false,
    description: "Kafka Maverick si anak band sekaligus pemain basket jatuh cinta pada siswi berprestasi Alluna Odelyn yang gengsian dan kerap tak peka terhadap usahanya."
  },
  {
    id: 510, title: "Mantan Masa Gitu", author: "Junet",
    category: "Novel", subcategory: "Adaptasi Alternative Universe (AU)",
    publisher: "Tekad Media Cakrawala", year: 2026, isbn: "978-623-90510-70-0", pages: 312,
    price: 99000, discountPrice: null, stock: 28, soldCount: 6294, addedDate: "2026-12-06",
    image: "assets/books-4/mantan-masa-gitu.jpg", isFeatured: false, isRecommended: true, isBestSeller: true, isNewArrival: true, isPromo: false, isPreOrder: false,
    description: "Komedi romantis tentang Maul yang menempuh segala cara kocak berbekal referensi anime dan donat demi meluluhkan hati mantannya Maura yang sangat gengsian."
  },
  {
    id: 511, title: "Master Key UTBK-SNBT 2027", author: "Marthen Kanginan dkk.",
    category: "Pendidikan & Referensi", subcategory: "Persiapan Ujian & Tes",
    publisher: "Yrama Widya", year: 2026, isbn: "978-623-90511-77-1", pages: 520,
    price: 145000, discountPrice: 123250, stock: 29, soldCount: 1967, addedDate: "2026-12-06",
    image: "assets/books-4/master-key-utbk-snbt-2027.jpg", isFeatured: false, isRecommended: true, isBestSeller: true, isNewArrival: true, isPromo: true, isPreOrder: false,
    description: "Buku panduan lengkap UTBK-SNBT 2027 berisi pembedahan materi mendalam, bank latihan soal terstandar tinggi, dan strategi menaklukkan sistem penilaian IRT."
  },
  {
    id: 512, title: "Melukis Semesta", author: "Skysphire",
    category: "Novel", subcategory: "Adaptasi Alternative Universe (AU)",
    publisher: "Bukune", year: 2024, isbn: "978-623-90512-84-2", pages: 316,
    price: 99000, discountPrice: null, stock: 30, soldCount: 2140, addedDate: "2026-12-06",
    image: "assets/books-4/melukis-semesta.jpg", isFeatured: false, isRecommended: true, isBestSeller: true, isNewArrival: false, isPromo: false, isPreOrder: false,
    description: "Mengikuti kisah si kembar Alan dan Dissa bersama konflik emosional Aluna dan Ara dalam merajut arti keluarga, persahabatan, dan kebahagiaan di bawah semesta."
  },
  {
    id: 513, title: "Menfess Made Me Yours", author: "Cheyrriees",
    category: "Novel", subcategory: "Adaptasi Alternative Universe (AU)",
    publisher: "Akad Publishing", year: 2024, isbn: "978-623-90513-91-3", pages: 296,
    price: 95000, discountPrice: null, stock: 31, soldCount: 2313, addedDate: "2026-12-06",
    image: "assets/books-4/menfess-made-me-yours.jpg", isFeatured: false, isRecommended: true, isBestSeller: false, isNewArrival: false, isPromo: false, isPreOrder: false,
    description: "Keisengan Shenara Anindita mengirim menfess mengaku pacar siswa populer Sevrion Bastian berbalik mengejutkan ketika Sevrion justru mengiyakan pengakuan tersebut."
  },
  {
    id: 514, title: "Mystery Basketball", author: "Tarisa",
    category: "Novel", subcategory: "Misteri & Thriller",
    publisher: "Romancious", year: 2024, isbn: "978-623-90514-98-4", pages: 300,
    price: 95000, discountPrice: null, stock: 32, soldCount: 2486, addedDate: "2026-12-06",
    image: "assets/books-4/mystery-basketball.jpg", isFeatured: false, isRecommended: true, isBestSeller: false, isNewArrival: false, isPromo: false, isPreOrder: false,
    description: "Siswi pindahan Ghea bersikeras bergabung klub basket SMA Genius meski dilarang Nebula dan Kafka, hingga ia mengalami teror mistis mengerikan di lapangan."
  },
  {
    id: 515, title: "Mystery Theater", author: "Tarisa",
    category: "Novel", subcategory: "Misteri & Thriller",
    publisher: "Romancious", year: 2025, isbn: "978-623-90515-15-5", pages: 312,
    price: 99000, discountPrice: null, stock: 33, soldCount: 2659, addedDate: "2026-12-06",
    image: "assets/books-4/mystery-theater.jpg", isFeatured: false, isRecommended: true, isBestSeller: true, isNewArrival: true, isPromo: false, isPreOrder: false,
    description: "Nebula dan Arkan menemukan tiket teater tua yang membawa mereka melintasi waktu ke tahun 2010 di Teater Bayatera, menyingkap konspirasi kelam pembunuhan berantai."
  },
  {
    id: 516, title: "Nebula", author: "Tere Liye",
    category: "Novel", subcategory: "Fantasi & Petualangan",
    publisher: "Gramedia Pustaka Utama", year: 2020, isbn: "978-623-90516-22-6", pages: 376,
    price: 99000, discountPrice: 84150, stock: 34, soldCount: 2832, addedDate: "2026-12-06",
    image: "assets/books-4/nebula.jpg", isFeatured: false, isRecommended: true, isBestSeller: true, isNewArrival: false, isPromo: true, isPreOrder: false,
    description: "Serial Bumi #8/spin-off Selena tentang perkuliahan Selena, Mata, dan Tazk di Akademi Bayangan Tingkat Tinggi serta intrik pengkhianatan yang mengungkap asal-usul Raib."
  },
  {
    id: 517, title: "Oi Abang Oi", author: "Armaraher",
    category: "Novel", subcategory: "Adaptasi Alternative Universe (AU)",
    publisher: "Akad Publishing", year: 2024, isbn: "978-623-90517-29-7", pages: 304,
    price: 98000, discountPrice: null, stock: 35, soldCount: 3005, addedDate: "2026-12-06",
    image: "assets/books-4/oi-abang-oi.jpg", isFeatured: false, isRecommended: true, isBestSeller: true, isNewArrival: false, isPromo: false, isPreOrder: false,
    description: "Dirfan Prananda korban broken home dipaksa menerima kehadiran Asta—anak dari perselingkuhan sang ayah—sementara bundanya justru menyambut Asta dengan penuh ketulusan."
  },
  {
    id: 518, title: "Once Upon a Time", author: "Dheyamela",
    category: "Novel", subcategory: "Misteri & Thriller",
    publisher: "Akad Publishing", year: 2024, isbn: "978-623-90518-36-8", pages: 328,
    price: 99000, discountPrice: null, stock: 36, soldCount: 3178, addedDate: "2026-12-06",
    image: "assets/books-4/once-upon-a-time.jpg", isFeatured: false, isRecommended: true, isBestSeller: true, isNewArrival: false, isPromo: false, isPreOrder: false,
    description: "Teror pembunuhan berantai bertema dongeng oleh sosok Grimm di SMA menyeret Leya dan siswa misterius Glenn ke dalam permainan maut demi mengungkap kebenaran."
  },
  {
    id: 519, title: "Opposite Orbits", author: "Fafalala",
    category: "Novel", subcategory: "Adaptasi Alternative Universe (AU)",
    publisher: "Sinar Angsa Media", year: 2024, isbn: "978-623-90519-43-9", pages: 316,
    price: 95000, discountPrice: null, stock: 37, soldCount: 3351, addedDate: "2026-12-06",
    image: "assets/books-4/opposite-orbits.jpg", isFeatured: false, isRecommended: true, isBestSeller: false, isNewArrival: false, isPromo: false, isPreOrder: false,
    description: "Aira siswi terbaik kelas kecerdasan dan Razkal siswa terbaik kelas talenta di Luminara High School terpaksa bekerja sama hingga menyingkap luka tersembunyi masing-masing."
  },
  {
    id: 520, title: "Randhika dan Binar", author: "Gisela Orealine",
    category: "Novel", subcategory: "Adaptasi Alternative Universe (AU)",
    publisher: "Akad Publishing", year: 2024, isbn: "978-623-90520-50-0", pages: 324,
    price: 99000, discountPrice: null, stock: 38, soldCount: 3524, addedDate: "2026-12-06",
    image: "assets/books-5/randhina-dan-binar.jpg", isFeatured: false, isRecommended: true, isBestSeller: true, isNewArrival: false, isPromo: false, isPreOrder: false,
    description: "Randhika rela pindah dari Australia ke Bandung demi mendekati Binar, namun harus bersaing dengan sepupunya sendiri Jagas dan bayang-bayang masa lalu keluarga mereka."
  },
  {
    id: 521, title: "Ray, Rat, dan Bibu", author: "Lolimilkyy",
    category: "Novel", subcategory: "Fiksi Keluarga",
    publisher: "Black Swan Books", year: 2026, isbn: "978-623-90521-57-1", pages: 308,
    price: 99000, discountPrice: null, stock: 39, soldCount: 3697, addedDate: "2026-12-06",
    image: "assets/books-5/ray-rat-dan-bibu.jpg", isFeatured: false, isRecommended: true, isBestSeller: true, isNewArrival: true, isPromo: false, isPreOrder: false,
    description: "Drama keluarga menyentuh tentang dinamika hubungan orang tua dan anak kecil bernama Bibu yang menguji makna keutuhan serta tanggung jawab di dalam rumah."
  },
  {
    id: 522, title: "Retak", author: "Azhara Natasya",
    category: "Novel", subcategory: "Adaptasi Wattpad & Fiksi Populer",
    publisher: "Coconut Books", year: 2023, isbn: "978-623-90522-64-2", pages: 336,
    price: 95000, discountPrice: null, stock: 22, soldCount: 3870, addedDate: "2026-12-06",
    image: "assets/books-5/retak.jpg", isFeatured: false, isRecommended: true, isBestSeller: true, isNewArrival: false, isPromo: false, isPreOrder: false,
    description: "Gladys disalahkan dan dikucilkan keluarganya pascakematian sang kakak di tengah perundungan sekolah, sakit gagal ginjal, dan retaknya hubungannya bersama Aldo."
  },
  {
    id: 523, title: "Romansa Kota Bandung", author: "Kezia Olivia",
    category: "Novel", subcategory: "Adaptasi Alternative Universe (AU)",
    publisher: "Coconut Books", year: 2024, isbn: "978-623-90523-71-3", pages: 312,
    price: 95000, discountPrice: null, stock: 23, soldCount: 4043, addedDate: "2026-12-06",
    image: "assets/books-5/romansa-kota-bandung.jpg", isFeatured: false, isRecommended: true, isBestSeller: false, isNewArrival: false, isPromo: false, isPreOrder: false,
    description: "Berawal sebagai panitia ospek di Bandung, Kamila Furi melihat ketulusan Prameswara Kito di balik rumor buruk yang menempel padanya hingga merajut kasih bersama."
  },
  {
    id: 524, title: "Selena", author: "Tere Liye",
    category: "Novel", subcategory: "Fantasi & Petualangan",
    publisher: "Gramedia Pustaka Utama", year: 2020, isbn: "978-623-90524-78-4", pages: 368,
    price: 99000, discountPrice: 84150, stock: 24, soldCount: 4216, addedDate: "2026-12-06",
    image: "assets/books-5/selena.jpg", isFeatured: false, isRecommended: true, isBestSeller: true, isNewArrival: false, isPromo: true, isPreOrder: false,
    description: "Kisah masa muda Selena sebelum menjadi guru matematika Raib, Seli, dan Ali, mulai dari perjuangannya di ABTT hingga hubungannya yang rumit dengan Tamus."
  },
  {
    id: 525, title: "Sesuk", author: "Tere Liye",
    category: "Novel", subcategory: "Misteri & Thriller",
    publisher: "Sabak Grip Nusantara", year: 2022, isbn: "978-623-90525-85-5", pages: 326,
    price: 95000, discountPrice: null, stock: 25, soldCount: 4389, addedDate: "2026-12-06",
    image: "assets/books-1/sesuk.jpg", isFeatured: false, isRecommended: true, isBestSeller: true, isNewArrival: false, isPromo: false, isPreOrder: false,
    description: "Novel horor psikologis tentang keluarga yang pindah ke perumahan terpencil beraturan aneh, hingga ritual mistis bernama Sesuk membuat anak bungsu mereka lenyap."
  },
  {
    id: 526, title: "Si Anak Badai", author: "Tere Liye",
    category: "Novel", subcategory: "Fiksi Keluarga",
    publisher: "Republika Penerbit", year: 2019, isbn: "978-623-90526-92-6", pages: 328,
    price: 89000, discountPrice: null, stock: 26, soldCount: 4562, addedDate: "2026-12-06",
    image: "assets/books-1/si-anak-badai.jpg", isFeatured: false, isRecommended: true, isBestSeller: true, isNewArrival: false, isPromo: false, isPreOrder: false,
    description: "Petualangan Zaenal dan sahabatnya di Kampung Manowa yang terapung di atas air saat kekompakan warga diuji oleh ancaman proyek pembangunan pelabuhan besar."
  },
  {
    id: 527, title: "Si Anak Cahaya", author: "Tere Liye",
    category: "Novel", subcategory: "Fiksi Keluarga",
    publisher: "Republika Penerbit", year: 2018, isbn: "978-623-90527-99-7", pages: 412,
    price: 95000, discountPrice: null, stock: 27, soldCount: 4735, addedDate: "2026-12-06",
    image: "assets/books-1/si-anak-cahaya.jpg", isFeatured: false, isRecommended: true, isBestSeller: true, isNewArrival: false, isPromo: false, isPreOrder: false,
    description: "Kisah Nurmas (Nung), gadis kecil cerdas dan kritis di kampung pedalaman, yang peristiwa heroik masa kecilnya membuat warga menjulukinya Si Anak Cahaya."
  },
  {
    id: 528, title: "Si Anak Kuat", author: "Tere Liye",
    category: "Novel", subcategory: "Fiksi Keluarga",
    publisher: "Republika Penerbit", year: 2018, isbn: "978-623-90528-16-8", pages: 368,
    price: 92000, discountPrice: null, stock: 28, soldCount: 4908, addedDate: "2026-12-06",
    image: "assets/books-1/si-anak-kuat.jpg", isFeatured: false, isRecommended: true, isBestSeller: true, isNewArrival: false, isPromo: false, isPreOrder: false,
    description: "Menyoroti si bungsu Amelia yang memiliki keteguhan hati dan mimpi memajukan kampung halamannya di tengah dinamika keluarga besar Bapak dan Mamak."
  },
  {
    id: 529, title: "Si Anak Pemberani", author: "Tere Liye",
    category: "Novel", subcategory: "Fiksi Keluarga",
    publisher: "Republika Penerbit", year: 2018, isbn: "978-623-90529-23-9", pages: 416,
    price: 95000, discountPrice: null, stock: 29, soldCount: 5081, addedDate: "2026-12-06",
    image: "assets/books-1/si-anak-pemberani.jpg", isFeatured: false, isRecommended: true, isBestSeller: true, isNewArrival: false, isPromo: false, isPreOrder: false,
    description: "Eliana si anak sulung berjiwa kepemimpinan kuat memimpin perlawanan anak-anak kampung saat sungai, hutan, dan alam desa dirusak oleh penambangan ilegal."
  },
  {
    id: 530, title: "Si Anak Pintar", author: "Tere Liye",
    category: "Novel", subcategory: "Fiksi Keluarga",
    publisher: "Republika Penerbit", year: 2018, isbn: "978-623-90530-30-0", pages: 360,
    price: 92000, discountPrice: null, stock: 30, soldCount: 5254, addedDate: "2026-12-06",
    image: "assets/books-1/si-anak-pintar.jpg", isFeatured: false, isRecommended: true, isBestSeller: true, isNewArrival: false, isPromo: false, isPreOrder: false,
    description: "Petualangan masa kecil Pukat si anak kedua yang cerdik dengan beragam eksperimen unik serta pelajaran berharga mengenai kejujuran dan ilmu pengetahuan."
  },
  {
    id: 531, title: "Si Anak Spesial", author: "Tere Liye",
    category: "Novel", subcategory: "Fiksi Keluarga",
    publisher: "Republika Penerbit", year: 2018, isbn: "978-623-90531-37-1", pages: 364,
    price: 92000, discountPrice: null, stock: 31, soldCount: 5427, addedDate: "2026-12-06",
    image: "assets/books-1/si-anak-special.jpg", isFeatured: false, isRecommended: true, isBestSeller: true, isNewArrival: false, isPromo: false, isPreOrder: false,
    description: "Burlian yang keras kepala tumbuh berbekal keyakinan Bapak dan Mamak bahwa ia adalah anak spesial, menemani petualangannya di kampung hingga menjelajahi dunia."
  },
  {
    id: 532, title: "Stuck in Our Memories", author: "Anggi D'Shifa",
    category: "Novel", subcategory: "Adaptasi Alternative Universe (AU)",
    publisher: "Cloudbooks Publishing", year: 2026, isbn: "978-623-90532-44-2", pages: 320,
    price: 99000, discountPrice: null, stock: 32, soldCount: 5600, addedDate: "2026-12-06",
    image: "assets/books-1/stuck-in-our-memories.jpg", isFeatured: false, isRecommended: true, isBestSeller: true, isNewArrival: true, isPromo: false, isPreOrder: false,
    description: "Novel adaptasi AU tentang kenangan masa lalu, kehilangan, dan memori cinta mendalam yang terus mengikat para tokohnya di persimpangan waktu."
  },
  {
    id: 533, title: "Surat untuk Jenaka", author: "Gigrey",
    category: "Novel", subcategory: "Fantasi & Petualangan",
    publisher: "Akad Publishing", year: 2024, isbn: "978-623-90533-51-3", pages: 344,
    price: 99000, discountPrice: 84150, stock: 33, soldCount: 5773, addedDate: "2026-12-06",
    image: "assets/books-1/surat-untuk-jenaka.jpg", isFeatured: false, isRecommended: true, isBestSeller: true, isNewArrival: false, isPromo: true, isPreOrder: false,
    description: "Mahasiswi hukum bernama Jenaka terlempar ke Hindia Belanda tahun 1923 lewat gelang warisan dan berjuang membongkar tuduhan pembunuhan terhadap nenek buyutnya."
  },
  {
    id: 534, title: "Sweet Like Acai Bowl", author: "Jue",
    category: "Novel", subcategory: "Adaptasi Alternative Universe (AU)",
    publisher: "Akad Publishing", year: 2024, isbn: "978-623-90534-58-4", pages: 312,
    price: 95000, discountPrice: null, stock: 34, soldCount: 5946, addedDate: "2026-12-06",
    image: "assets/books-1/sweet-like-acai-bowl.jpg", isFeatured: false, isRecommended: true, isBestSeller: false, isNewArrival: false, isPromo: false, isPreOrder: false,
    description: "Sheey Mirani bertekad mengejar kakak kelas jenius Sadib Satya dengan membuka usaha acai bowl dan mengikuti OSN agar bisa merasa setara di hadapannya."
  },
  {
    id: 535, title: "Tanah Bangsawan", author: "Filiananur_",
    category: "Novel", subcategory: "Fiksi Sejarah & Romansa",
    publisher: "Mediakita", year: 2024, isbn: "978-623-90535-65-5", pages: 356,
    price: 99000, discountPrice: null, stock: 35, soldCount: 6119, addedDate: "2026-12-06",
    image: "assets/books-1/tanah-bangsawan.jpg", isFeatured: false, isRecommended: true, isBestSeller: true, isNewArrival: false, isPromo: false, isPreOrder: false,
    description: "Berlatar tahun 1798 di Hindia-Belanda, bangsawan Belanda Lars Diedrik jatuh cinta pada gadis pribumi bernama Rumi di tengah perbedaan status sosial dan ancaman konflik."
  },
  {
    id: 536, title: "The Ballerina", author: "Caroline Puspojudo",
    category: "Novel", subcategory: "Romansa & Kehidupan",
    publisher: "Gramedia Pustaka Utama", year: 2023, isbn: "978-623-90536-72-6", pages: 288,
    price: 95000, discountPrice: null, stock: 36, soldCount: 6292, addedDate: "2026-12-06",
    image: "assets/books-1/the-ballerina.jpg", isFeatured: false, isRecommended: true, isBestSeller: false, isNewArrival: false, isPromo: false, isPreOrder: false,
    description: "Alissa, model muda yang hidup di bawah kendali ketat orang tuanya, bertemu Jaya di Jakarta yang mendukungnya mengejar kembali mimpi masa kecil sebagai balerina."
  },
  {
    id: 537, title: "The Berlin Apartment", author: "Parkisye",
    category: "Novel", subcategory: "Adaptasi Alternative Universe (AU)",
    publisher: "Bukune", year: 2024, isbn: "978-623-90537-79-7", pages: 328,
    price: 99000, discountPrice: 84150, stock: 37, soldCount: 1965, addedDate: "2026-12-06",
    image: "assets/books-1/the-berlin-apartment.jpg", isFeatured: false, isRecommended: true, isBestSeller: true, isNewArrival: false, isPromo: true, isPreOrder: false,
    description: "Perjuangan Kirana Arunika kuliah kedokteran di Jerman dengan biaya pas-pasan membawanya ke Berlin, tempat Keenan Mahesa berbagi kamar apartemen dan menguatkan langkahnya."
  },
  {
    id: 538, title: "Through the Flower Shop Window", author: "Annelie",
    category: "Novel", subcategory: "Adaptasi Alternative Universe (AU)",
    publisher: "Akad Publishing", year: 2024, isbn: "978-623-90538-86-8", pages: 240,
    price: 89000, discountPrice: null, stock: 38, soldCount: 2138, addedDate: "2026-12-06",
    image: "assets/books-1/the-flower-shop-window.jpg", isFeatured: false, isRecommended: true, isBestSeller: true, isNewArrival: false, isPromo: false, isPreOrder: false,
    description: "Kelanjutan semesta Lotus in the Mud tentang Ocean, Audine, dan putri mereka Anira yang melayani pelanggan akhir pekan di toko bunga Fairy Blossom."
  },
  {
    id: 539, title: "The One I Swore to Hate", author: "R. Saras",
    category: "Novel", subcategory: "Adaptasi Alternative Universe (AU)",
    publisher: "Bukune", year: 2024, isbn: "978-623-90539-93-9", pages: 320,
    price: 99000, discountPrice: null, stock: 39, soldCount: 2311, addedDate: "2026-12-06",
    image: "assets/books-1/the-one-i-swore-to-hate.jpg", isFeatured: false, isRecommended: true, isBestSeller: true, isNewArrival: false, isPromo: false, isPreOrder: false,
    description: "Selene Zizianne menganggap Ezhar Adler Yurez sebagai sumber masalah paling menyebalkan, sampai keduanya sadar sama-sama memikul trauma ayah dan belajar saling menyembuhkan."
  },
  {
    id: 540, title: "Tulisan Sastra", author: "Tenderlova",
    category: "Novel", subcategory: "Fiksi Keluarga",
    publisher: "Elex Media Komputindo", year: 2023, isbn: "978-623-90540-10-0", pages: 352,
    price: 99000, discountPrice: 84150, stock: 22, soldCount: 2484, addedDate: "2026-12-06",
    image: "assets/books-1/tulisan-sastra.jpg", isFeatured: true, isRecommended: true, isBestSeller: true, isNewArrival: false, isPromo: true, isPreOrder: false,
    description: "Andhika Sastra Gautama yang humoris namun membenci hujan mencintai musik, keluarga, dan Sahara—sebelum sebuah tragedi menguji arti keikhlasan dan penerimaan takdir."
  },
  {
    id: 541, title: "Warteg in Love", author: "Iyya",
    category: "Novel", subcategory: "Adaptasi Alternative Universe (AU)",
    publisher: "Bukune", year: 2024, isbn: "978-623-90541-17-1", pages: 304,
    price: 95000, discountPrice: null, stock: 23, soldCount: 2657, addedDate: "2026-12-06",
    image: "assets/books-1/warteg-in-love.jpg", isFeatured: false, isRecommended: true, isBestSeller: true, isNewArrival: false, isPromo: false, isPreOrder: false,
    description: "Sarah yang malas menjaga warteg mamanya jatuh hati pada pelanggan tampan bernama Adrian, sampai gulai tunjang buatannya sendiri membawa kejutan masuk IGD."
  },
  {
    id: 542, title: "What Comes After Heartbreak", author: "Alea",
    category: "Novel", subcategory: "Adaptasi Alternative Universe (AU)",
    publisher: "Akad Publishing", year: 2024, isbn: "978-623-90542-24-2", pages: 316,
    price: 95000, discountPrice: null, stock: 24, soldCount: 2830, addedDate: "2026-12-06",
    image: "assets/books-1/what-comes-after-heartbreak.jpg", isFeatured: false, isRecommended: true, isBestSeller: false, isNewArrival: false, isPromo: false, isPreOrder: false,
    description: "Spin-off When Life Gives You Aurora tentang Sakhyan dan Naura yang berawal dari tuduhan menfess base sekolah lalu saling menemani memulihkan patah hati."
  },
  {
    id: 543, title: "When Life Gives You Aurora", author: "Alea",
    category: "Novel", subcategory: "Adaptasi Alternative Universe (AU)",
    publisher: "Akad Publishing", year: 2024, isbn: "978-623-90543-31-3", pages: 324,
    price: 99000, discountPrice: 84150, stock: 25, soldCount: 3003, addedDate: "2026-12-06",
    image: "assets/books-1/when-life-gives-you-aurora.jpg", isFeatured: false, isRecommended: true, isBestSeller: true, isNewArrival: false, isPromo: true, isPreOrder: false,
    description: "Mantan atlet renang Keizuro yang kehilangan arah bertemu siswi pindahan asal Jakarta bernama Aurora serta geng Sunda Empire Reborn yang membangkitkan kembali mimpinya."
  },
  {
    id: 544, title: "When Role Player Brought Us Together", author: "Icel",
    category: "Novel", subcategory: "Adaptasi Alternative Universe (AU)",
    publisher: "Coconut Books", year: 2024, isbn: "978-623-90544-38-4", pages: 304,
    price: 95000, discountPrice: null, stock: 26, soldCount: 3176, addedDate: "2026-12-06",
    image: "assets/books-1/when-role-player-brought-us-together.jpg", isFeatured: false, isRecommended: true, isBestSeller: false, isNewArrival: false, isPromo: false, isPreOrder: false,
    description: "Sekretaris kelas Anin yang kerap dibuat kesal oleh teman sekelasnya Abim ternyata memiliki crush virtual bernama Devano di dunia Roleplayer media sosial."
  },
  {
    id: 545, title: "When You Think You're Special", author: "heyitsbonnie",
    category: "Novel", subcategory: "Adaptasi Alternative Universe (AU)",
    publisher: "Bukune", year: 2024, isbn: "978-623-90545-45-5", pages: 312,
    price: 95000, discountPrice: null, stock: 27, soldCount: 3349, addedDate: "2026-12-06",
    image: "assets/books-1/when-you-think-you're-special.jpg", isFeatured: false, isRecommended: true, isBestSeller: true, isNewArrival: false, isPromo: false, isPreOrder: false,
    description: "Ella patah hati saat sadar kebaikan Joviel berlaku untuk siapa saja, lalu bertekad move on di tengah hadirnya Yudhis yang selalu konsisten menemaninya."
  },
  {
    id: 546, title: "Why? Bencana di Bumi", author: "YeaRimDang",
    category: "Buku Anak", subcategory: "Komik Sains & Pengetahuan",
    publisher: "Elex Media Komputindo", year: 2022, isbn: "978-623-90546-52-6", pages: 160,
    price: 110000, discountPrice: null, stock: 28, soldCount: 3522, addedDate: "2026-12-06",
    image: "assets/books-1/why-bencana-di-bumi.jpg", isFeatured: false, isRecommended: true, isBestSeller: true, isNewArrival: false, isPromo: false, isPreOrder: false,
    description: "Komik sains edukatif mengenai penyebab gempa bumi, tsunami, letusan gunung api, cuaca ekstrem, serta pemanfaatan sensor dan teknologi mitigasi bencana."
  },
  {
    id: 547, title: "Why? Big Data & Statistik", author: "YeaRimDang",
    category: "Buku Anak", subcategory: "Komik Sains & Pengetahuan",
    publisher: "Elex Media Komputindo", year: 2023, isbn: "978-623-90547-59-7", pages: 160,
    price: 110000, discountPrice: null, stock: 29, soldCount: 3695, addedDate: "2026-12-06",
    image: "assets/books-1/why-big-data-dan-statistik.jpg", isFeatured: false, isRecommended: true, isBestSeller: true, isNewArrival: false, isPromo: false, isPreOrder: false,
    description: "Memperkenalkan konsep mahadata dan ilmu statistik melalui ilustrasi komik tentang bagaimana data masif dianalisis untuk memprediksi cuaca, tren, dan keamanan."
  },
  {
    id: 548, title: "Why? Internet of Things & Geometri", author: "YeaRimDang",
    category: "Buku Anak", subcategory: "Komik Sains & Pengetahuan",
    publisher: "Elex Media Komputindo", year: 2023, isbn: "978-623-90548-66-8", pages: 160,
    price: 110000, discountPrice: null, stock: 30, soldCount: 3868, addedDate: "2026-12-06",
    image: "assets/books-1/why-internet-of-things-dan-geometri.jpg", isFeatured: false, isRecommended: true, isBestSeller: true, isNewArrival: false, isPromo: false, isPreOrder: false,
    description: "Mengupas cara kerja perangkat pintar saling terhubung lewat internet dan sensor, serta peran geometri di balik teknologi rumah dan kota pintar."
  },
  {
    id: 549, title: "Why? Kecerdasan Buatan & Angka", author: "YeaRimDang",
    category: "Buku Anak", subcategory: "Komik Sains & Pengetahuan",
    publisher: "Elex Media Komputindo", year: 2023, isbn: "978-623-90549-73-9", pages: 160,
    price: 110000, discountPrice: null, stock: 31, soldCount: 4041, addedDate: "2026-12-06",
    image: "assets/books-1/why-kecerdasan-buatan-dan-angka.jpg", isFeatured: false, isRecommended: true, isBestSeller: true, isNewArrival: false, isPromo: false, isPreOrder: false,
    description: "Menjelaskan cara komputer belajar melalui algoritma, machine learning, dan logika angka untuk mendukung kesehatan, robotika, hingga asisten virtual."
  },
  {
    id: 550, title: "Why? Kode & Bilangan Prima", author: "YeaRimDang",
    category: "Buku Anak", subcategory: "Komik Sains & Pengetahuan",
    publisher: "Elex Media Komputindo", year: 2023, isbn: "978-623-90550-80-0", pages: 160,
    price: 110000, discountPrice: null, stock: 32, soldCount: 4214, addedDate: "2026-12-06",
    image: "assets/books-1/why-kode-dan-bilangan-prima.jpg", isFeatured: false, isRecommended: true, isBestSeller: true, isNewArrival: false, isPromo: false, isPreOrder: false,
    description: "Komik edukasi yang mengenalkan peran bilangan prima serta sistem pengkodean sebagai fondasi utama keamanan siber dan enkripsi data modern."
  },
  {
    id: 551, title: "Why? Robot & Persamaan Matematika", author: "YeaRimDang",
    category: "Buku Anak", subcategory: "Komik Sains & Pengetahuan",
    publisher: "Elex Media Komputindo", year: 2023, isbn: "978-623-90551-87-1", pages: 160,
    price: 110000, discountPrice: null, stock: 33, soldCount: 4387, addedDate: "2026-12-06",
    image: "assets/books-1/why-robot-dan-persamaan-matematika.jpg", isFeatured: false, isRecommended: true, isBestSeller: true, isNewArrival: false, isPromo: false, isPreOrder: false,
    description: "Mengulas perkembangan robot otomatis cerdas beserta persamaan matematika yang menjadi fondasi teknologi kecerdasan buatan, IoT, dan robotika."
  },
  {
    id: 552, title: "Written in the Margin", author: "Fay",
    category: "Novel", subcategory: "Adaptasi Alternative Universe (AU)",
    publisher: "Bukune", year: 2024, isbn: "978-623-90552-94-2", pages: 312,
    price: 95000, discountPrice: null, stock: 34, soldCount: 4560, addedDate: "2026-12-06",
    image: "assets/books-1/written-in-the-margin.jpg", isFeatured: false, isRecommended: true, isBestSeller: true, isNewArrival: false, isPromo: false, isPreOrder: false,
    description: "Alea Shaquiela menjadikan Marcello sebagai tokoh utama catatan hidupnya, sebelum sadar bahwa Sean Arkanata si teman setia di sisi dialah pemeran utama sebenarnya."
  },
  {
    id: 553, title: "You Should Be Mine", author: "Rizki Fitrianti",
    category: "Novel", subcategory: "Adaptasi Alternative Universe (AU)",
    publisher: "Gramedia Pustaka Utama", year: 2024, isbn: "978-623-90553-11-3", pages: 328,
    price: 99000, discountPrice: 84150, stock: 35, soldCount: 4733, addedDate: "2026-12-06",
    image: "assets/books-1/you-should-mine.jpg", isFeatured: false, isRecommended: true, isBestSeller: true, isNewArrival: false, isPromo: true, isPreOrder: false,
    description: "Shabitha Namira si pemilik toko bunga kecil terlibat hubungan pura-pura dengan vokalis band terkenal Hezakiel Noah hingga menyingkap rahasia keluarga masa lalu."
  },
  {
    id: 554, title: "Take a Chance with Me", author: "Adin Anastasya",
    category: "Novel", subcategory: "Romansa & Musik",
    publisher: "Bukune", year: 2024, isbn: "978-623-90554-18-4", pages: 312,
    price: 99000, discountPrice: null, stock: 28, soldCount: 1640, addedDate: "2026-12-07",
    image: "assets/books-1/take-a-chance-with-me.jpg", isFeatured: false, isRecommended: true, isBestSeller: false, isNewArrival: true, isPromo: false, isPreOrder: false,
    description: "Kisah fiksi romansa remaja bernuansa musik tentang keberanian mengambil risiko demi kesempatan kedua dalam cinta dan mimpi, berlatar panggung band The Midnight Blues dengan pesan utama Take the Risk or Lose the Chance."
  },
  {
    id: 555, title: "Teka-Teki Rumah Aneh", author: "Uketsu",
    category: "Fiksi & Sastra", subcategory: "Horor & Satir Sosial",
    publisher: "Gramedia Pustaka Utama", year: 2024, isbn: "978-623-90555-25-5", pages: 216,
    price: 89000, discountPrice: 75650, stock: 42, soldCount: 5120, addedDate: "2026-12-07",
    image: "assets/books-1/teka-teki-rumah-aneh.jpg", isFeatured: true, isRecommended: true, isBestSeller: true, isNewArrival: true, isPromo: true, isPreOrder: false,
    description: "Seorang penulis lepas diminta meneliti denah sebuah rumah seken di Tokyo yang memiliki ruang tersembunyi tanpa akses pintu. Bersama arsitek Kurihara, kejanggalan tata ruang itu menyingkap rantai rahasia kelam dan tragedi masa lalu."
  },
  {
    id: 556, title: "The Alpha Girl's Guide", author: "Henry Manampiring",
    category: "Pengembangan Diri", subcategory: "Kebiasaan & Produktivitas",
    publisher: "GagasMedia", year: 2020, isbn: "978-623-90556-32-6", pages: 268,
    price: 98000, discountPrice: null, stock: 36, soldCount: 6420, addedDate: "2026-12-07",
    image: "assets/books-1/the-alpha-girls.jpg", isFeatured: true, isRecommended: true, isBestSeller: true, isNewArrival: false, isPromo: false, isPreOrder: false,
    description: "Panduan praktis dan jenaka bagi perempuan muda untuk membangun kemandirian, kepercayaan diri, karakter pemimpin, karier, serta hubungan sehat—dilengkapi wawancara bersama figur perempuan inspiratif Indonesia."
  },
  {
    id: 557, title: "The Art of Holding On and Letting Go", author: "Kristin Bartley Lenz",
    category: "Novel", subcategory: "Romansa & Kehidupan",
    publisher: "Elephant Rock Books", year: 2016, isbn: "978-623-90557-39-7", pages: 304,
    price: 165000, discountPrice: null, stock: 18, soldCount: 920, addedDate: "2026-12-07",
    image: "assets/books-1/the-art-of-holding-on-and-letting-go.jpg", isFeatured: false, isRecommended: true, isBestSeller: false, isNewArrival: true, isPromo: false, isPreOrder: false,
    description: "Setelah tragedi pendakian merenggut kedua orang tuanya di Ekuador, pemanjat tebing remaja Cara Jenkins harus meninggalkan kehidupan nomaden dan tinggal bersama kakek-neneknya di pinggiran Detroit sembari belajar memaknai kehilangan."
  },
  {
    id: 558, title: "The Bridge Home", author: "Padma Venkatraman",
    category: "Fiksi & Sastra", subcategory: "Sastra Terjemahan",
    publisher: "Nancy Paulsen Books", year: 2019, isbn: "978-623-90558-46-8", pages: 208,
    price: 158000, discountPrice: null, stock: 21, soldCount: 1180, addedDate: "2026-12-07",
    image: "assets/books-1/the-bridge-home.jpg", isFeatured: false, isRecommended: true, isBestSeller: false, isNewArrival: true, isPromo: false, isPreOrder: false,
    description: "Viji dan kakaknya, Rukku, melarikan diri dari rumah ke jalanan kota Chennai, India. Bersama dua anak jalanan Muthi dan Arul, mereka membangun keluarga kecil di bawah jembatan terbengkalai demi bertahan hidup dengan harapan dan persaudaraan."
  },
  {
    id: 559, title: "Aksara: Kita & Semesta", author: "Aireen Natasha",
    category: "Novel", subcategory: "Adaptasi Alternative Universe (AU)",
    publisher: "Penerbit Mandiri", year: 2024, isbn: "978-623-90559-53-9", pages: 296,
    price: 92000, discountPrice: null, stock: 25, soldCount: 1350, addedDate: "2026-12-07",
    image: "assets/books-2/AKSARA-KITA-SEMESTA.jpg", isFeatured: false, isRecommended: true, isBestSeller: false, isNewArrival: true, isPromo: false, isPreOrder: false,
    description: "Novel fiksi remaja dan adaptasi AU karya Aireen Natasha berlatar kehangatan sudut Hikaru Cafe, menyoroti pertemuan tak terduga dan ironi takdir yang dirangkum dalam kutipan \"Semesta suka bercanda hal-hal yang tidak lucu.\""
  },
  {
    id: 560, title: "Dancing With Our Hands Tied", author: "Tuleep",
    category: "Novel", subcategory: "Adaptasi Alternative Universe (AU)",
    publisher: "Penerbit Mandiri", year: 2024, isbn: "978-623-90560-60-0", pages: 308,
    price: 94000, discountPrice: null, stock: 24, soldCount: 1410, addedDate: "2026-12-07",
    image: "assets/books-2/Dancing-With-Our-Hands-Tied.jpg", isFeatured: false, isRecommended: true, isBestSeller: false, isNewArrival: true, isPromo: false, isPreOrder: false,
    description: "Edisi cetak cerita fiksi populer karya Tuleep yang memadukan nuansa puitis dan romansa emosional tentang dua hati yang berusaha menjaga ritme perasaan meski terikat jarak serta keadaan."
  },
  {
    id: 561, title: "Act of Money", author: "Dinda Delvira",
    category: "Novel", subcategory: "Adaptasi Wattpad & Fiksi Populer",
    publisher: "Rainbook Publishing", year: 2023, isbn: "978-623-90561-67-1", pages: 344,
    price: 99000, discountPrice: 84150, stock: 30, soldCount: 2890, addedDate: "2026-12-07",
    image: "assets/books-2/act-of-money.jpg", isFeatured: false, isRecommended: true, isBestSeller: true, isNewArrival: false, isPromo: true, isPreOrder: false,
    description: "Hanindhiya Hazel, siswi SMA berprestasi dari keluarga sederhana, berulang kali bersinggungan dengan Kalandra Garendra Raymond si pemuda kaya yang kerap menunjukkan perhatiannya melalui materi—memicu konflik gengsi hingga belajar arti ketulusan."
  },
  {
    id: 562, title: "Almost Is Never Enough", author: "Sefryana Khairil",
    category: "Novel", subcategory: "Romansa & Kehidupan",
    publisher: "GagasMedia", year: 2015, isbn: "978-623-90562-74-2", pages: 320,
    price: 95000, discountPrice: null, stock: 22, soldCount: 2450, addedDate: "2026-12-07",
    image: "assets/books-2/almost-is-never-enough.jpg", isFeatured: false, isRecommended: true, isBestSeller: false, isNewArrival: false, isPromo: false, isPreOrder: false,
    description: "Pasangan suami-istri Al dan Maura meminta bantuan sahabat mereka, Ella, untuk menjadi ibu pengganti. Namun kecelakaan tragis merenggut nyawa Maura dan menempatkan Al serta Ella dalam dilema pengasuhan dan perasaan yang tak terelakkan."
  },
  {
    id: 563, title: "Anonymous Crush", author: "HaniiFiah",
    category: "Novel", subcategory: "Adaptasi Wattpad & Fiksi Populer",
    publisher: "Akad x Skuad", year: 2022, isbn: "978-623-90563-81-3", pages: 324,
    price: 99000, discountPrice: null, stock: 29, soldCount: 2630, addedDate: "2026-12-07",
    image: "assets/books-2/anonymus-crush.jpg", isFeatured: false, isRecommended: true, isBestSeller: true, isNewArrival: false, isPromo: false, isPreOrder: false,
    description: "Abeyla Arkiya mencoba fitur obrolan anonim atas saran sahabatnya, tanpa menyangka lawan bicaranya adalah Mahen Karsanjaya, kapten basket sekolah yang selama ini menjadi idola rahasianya."
  },
  {
    id: 564, title: "Hana Tara Hata", author: "Tere Liye",
    category: "Novel", subcategory: "Fantasi & Petualangan",
    publisher: "Sabak Grip Nusantara", year: 2025, isbn: "978-623-90564-88-4", pages: 388,
    price: 109000, discountPrice: 92650, stock: 46, soldCount: 4820, addedDate: "2026-12-07",
    image: "assets/books-3/Hana-Tara-Hata.jpg", isFeatured: true, isRecommended: true, isBestSeller: true, isNewArrival: true, isPromo: true, isPreOrder: false,
    description: "Buku ke-17 Serial Bumi yang menyoroti perjalanan Hana di Padang Perdu Klan Matahari dengan kemampuan langka membaca alam sekitar—kisah tentang luka, pengorbanan, pertarungan di dunia paralel, dan arti memaafkan."
  },
  {
    id: 565, title: "KaLyra: Petarung Bintang", author: "Astrie Anggita",
    category: "Novel", subcategory: "Fantasi & Petualangan",
    publisher: "Penerbit Mandiri", year: 2024, isbn: "978-623-90565-95-5", pages: 352,
    price: 99000, discountPrice: null, stock: 20, soldCount: 1520, addedDate: "2026-12-07",
    image: "assets/books-3/Kalyra-Petarung-Bintang.jpg", isFeatured: false, isRecommended: false, isBestSeller: false, isNewArrival: true, isPromo: false, isPreOrder: false,
    description: "Mengisahkan Lyra, juara tarung tangguh di bawah lindungan kedelapan kakak laki-lakinya, yang terseret ke lintas dimensi antarbintang penuh intrik kerajaan antariksa dan harus menjawab takdirnya sebagai Petarung Bintang."
  },
  {
    id: 566, title: "Desa: Suatu Tempat yang Nyaman untuk Bersantai", author: "Maura Mauza",
    category: "Novel", subcategory: "Adaptasi Alternative Universe (AU)",
    publisher: "Penerbit Mandiri", year: 2024, isbn: "978-623-90566-12-6", pages: 276,
    price: 88000, discountPrice: null, stock: 26, soldCount: 1940, addedDate: "2026-12-07",
    image: "assets/books-3/desa.jpg", isFeatured: false, isRecommended: true, isBestSeller: true, isNewArrival: true, isPromo: false, isPreOrder: false,
    description: "Cerita fiksi bernuansa pedesaan yang tenang dan menyegarkan karya Maura Mauza—menghadirkan pelarian hangat dari hiruk-pikuk kota di sebuah rumah kayu berlatar pegunungan, tempat segala resah menemukan jeda untuk bersantai."
  },
  {
    id: 567, title: "Funiculi Funicula", author: "Toshikazu Kawaguchi",
    category: "Fiksi & Sastra", subcategory: "Sastra Terjemahan",
    publisher: "Gramedia Pustaka Utama", year: 2021, isbn: "978-623-90567-19-7", pages: 224,
    price: 78000, discountPrice: 66300, stock: 44, soldCount: 7350, addedDate: "2026-12-07",
    image: "assets/books-3/funicula-funicula.jpg", isFeatured: true, isRecommended: true, isBestSeller: true, isNewArrival: false, isPromo: true, isPreOrder: false,
    description: "Di sebuah kafe tua bawah tanah di gang sempit Tokyo, pengunjung bisa kembali ke masa lalu selama kopi masih hangat—dengan syarat mutlak bahwa apa pun yang dilakukan tidak akan mengubah kenyataan di masa kini."
  },
  {
    id: 568, title: "High Reputation", author: "Quinn",
    category: "Novel", subcategory: "Adaptasi Alternative Universe (AU)",
    publisher: "Bukune", year: 2024, isbn: "978-623-90568-26-8", pages: 336,
    price: 99000, discountPrice: null, stock: 31, soldCount: 2740, addedDate: "2026-12-07",
    image: "assets/books-3/high-reputation.jpg", isFeatured: false, isRecommended: true, isBestSeller: true, isNewArrival: true, isPromo: false, isPreOrder: false,
    description: "Adaptasi AU populer tentang Alisha Amaazi, model muda yang cuitan isengnya dibalas langsung oleh pembalap idola Haries Emerald, menyeret keduanya ke dalam sorotan publik dan intrik lingkaran sosial kalangan atas."
  },
  {
    id: 569, title: "Himpunan", author: "Citra Saras",
    category: "Novel", subcategory: "Adaptasi Wattpad & Fiksi Populer",
    publisher: "Sunset Road", year: 2023, isbn: "978-623-90569-33-9", pages: 348,
    price: 99000, discountPrice: null, stock: 33, soldCount: 3180, addedDate: "2026-12-07",
    image: "assets/books-3/himpunan.jpg", isFeatured: false, isRecommended: true, isBestSeller: true, isNewArrival: false, isPromo: false, isPreOrder: false,
    description: "Dinamika kehidupan kampus berbalut romansa dan intrik organisasi mahasiswa: Dimas yang berambisi memimpin Himpunan Mahasiswa (Kabinet Irreguler) bekerja sama dengan Naya di tengah persaingan dan benih perasaan."
  },
  {
    id: 570, title: "Jiro", author: "Loka Hati",
    category: "Novel", subcategory: "Adaptasi Wattpad & Fiksi Populer",
    publisher: "Loveable", year: 2023, isbn: "978-623-90570-40-0", pages: 312,
    price: 96000, discountPrice: null, stock: 27, soldCount: 2210, addedDate: "2026-12-07",
    image: "assets/books-3/jiro.jpg", isFeatured: false, isRecommended: true, isBestSeller: false, isNewArrival: false, isPromo: false, isPreOrder: false,
    description: "Jiro punya tiga cita-cita besar: mahir memasak, masuk FKUI, dan menaklukkan hati gebetannya dengan bantuan panduan \"How to Romance 101\" dari sahabatnya Leon—memicu kisah komedi romantis masa SMA yang hangat."
  },
  {
    id: 571, title: "Pasta Kacang Merah", author: "Durian Sukegawa",
    category: "Fiksi & Sastra", subcategory: "Sastra Terjemahan",
    publisher: "Gramedia Pustaka Utama", year: 2022, isbn: "978-623-90571-47-1", pages: 216,
    price: 75000, discountPrice: 63750, stock: 38, soldCount: 4190, addedDate: "2026-12-07",
    image: "assets/books-4/pasta-kacang-merah.jpg", isFeatured: true, isRecommended: true, isBestSeller: true, isNewArrival: false, isPromo: true, isPreOrder: false,
    description: "Sentaro, penjaga kedai dorayaki yang terlilit utang dan masa lalu kelam, menerima pekerja sepuh bernama Tokue yang menyimpan resep pasta kacang merah paling lezat sekaligus rahasia hidup yang menguji prasangka masyarakat."
  },
  {
    id: 572, title: "Patuhi Rules!", author: "Yossi Zahra",
    category: "Novel", subcategory: "Adaptasi Alternative Universe (AU)",
    publisher: "Bukune", year: 2024, isbn: "978-623-90572-54-2", pages: 320,
    price: 98000, discountPrice: null, stock: 29, soldCount: 2560, addedDate: "2026-12-07",
    image: "assets/books-4/patuhi-rules.jpg", isFeatured: false, isRecommended: true, isBestSeller: true, isNewArrival: true, isPromo: false, isPreOrder: false,
    description: "Gavra dan Kinara terikat pernikahan perjodohan demi kepentingan keluarga dan membuat aturan ketat agar tidak saling mencampuri hidup masing-masing—hingga perasaan tulus perlahan menguji seluruh peraturan yang mereka buat."
  },
  {
    id: 573, title: "Poetry in Our Heads", author: "Kith",
    category: "Novel", subcategory: "Romansa & Kehidupan",
    publisher: "Gramedia Pustaka Utama", year: 2023, isbn: "978-623-90573-61-3", pages: 296,
    price: 92000, discountPrice: null, stock: 24, soldCount: 1870, addedDate: "2026-12-07",
    image: "assets/books-4/poetry-in-our-heads.jpg", isFeatured: false, isRecommended: true, isBestSeller: false, isNewArrival: true, isPromo: false, isPreOrder: false,
    description: "Malik Wartana berjuang menghadapi duka mendalam pascakepergian sang ayah. Pertemuannya dengan Kalandra dan Greta Tsahara menuntunnya menyelami proses pemulihan batin dan belajar berdamai dengan kehilangan."
  },
  {
    id: 574, title: "Semua Ikan di Langit", author: "Ziggy Zezsyazeoviennazabrizkie",
    category: "Fiksi & Sastra", subcategory: "Fantasi & Surealis",
    publisher: "Grasindo", year: 2017, isbn: "978-623-90574-68-4", pages: 252,
    price: 88000, discountPrice: null, stock: 34, soldCount: 5340, addedDate: "2026-12-07",
    image: "assets/books-5/Semua-Ikan-di-Langit.jpg", isFeatured: true, isRecommended: true, isBestSeller: true, isNewArrival: false, isPromo: false, isPreOrder: false,
    description: "Pemenang Sayembara Novel DKJ 2016: fabel surealis nan filosofis tentang sebuah bus yang melaju menembus ruang dan waktu bersama tokoh-tokoh eksentrik, mengisahkan Beliau dan pencarian makna semesta yang puitis."
  },
  {
    id: 575, title: "Gercep CPNS & PPPK 2024/2025", author: "Muhammad Amien",
    category: "Pendidikan & Referensi", subcategory: "Persiapan Ujian & Tes",
    publisher: "Yrama Widya", year: 2024, isbn: "978-623-90575-75-5", pages: 620,
    price: 155000, discountPrice: 131750, stock: 32, soldCount: 2910, addedDate: "2026-12-07",
    image: "assets/books-5/gercep-cpns-pppk.jpg", isFeatured: false, isRecommended: true, isBestSeller: true, isNewArrival: true, isPromo: true, isPreOrder: false,
    description: "Modul dan bank soal terlengkap seleksi CPNS & PPPK untuk formasi guru, dosen, tenaga kesehatan, teknis, dan kementerian—mencakup ringkasan materi TWK, TIU, TKP, SKB, serta latihan soal penalaran sesuai kisi-kisi terbaru."
  },
  {
    id: 576, title: "Panduan Belajar Mandiri Bahasa Korea 1 (EPS-TOPIK)", author: "HRD Korea",
    category: "Pendidikan & Referensi", subcategory: "Bahasa & Tata Bahasa",
    publisher: "HRD Korea & Kemnaker", year: 2024, isbn: "978-623-90576-82-6", pages: 340,
    price: 118000, discountPrice: null, stock: 26, soldCount: 1980, addedDate: "2026-12-07",
    image: "assets/books-5/panduan-belajar-mandiri-bahasa-korea-1.jpg", isFeatured: false, isRecommended: true, isBestSeller: false, isNewArrival: true, isPromo: false, isPreOrder: false,
    description: "Buku standar resmi pembelajaran mandiri bahasa Korea EPS-TOPIK untuk pelajar Indonesia—membahas Hangeul, tata bahasa dasar, kosakata kerja dan keseharian, serta latihan soal terstruktur."
  },
  {
    id: 577, title: "Rumah Lebah", author: "Ruwi Meita",
    category: "Novel", subcategory: "Misteri & Thriller",
    publisher: "Bhuana Ilmu Populer", year: 2018, isbn: "978-623-90577-89-7", pages: 264,
    price: 85000, discountPrice: null, stock: 28, soldCount: 3120, addedDate: "2026-12-07",
    image: "assets/books-5/rumah-lebah.jpg", isFeatured: false, isRecommended: true, isBestSeller: true, isNewArrival: false, isPromo: false, isPreOrder: false,
    description: "Thriller psikologis tentang Mala, bocah enam tahun cerdas yang terobsesi ensiklopedia, bersama sang ibu Nawai. Penglihatan dan mimpi aneh Mala tentang pembunuhan perlahan membuka rahasia gelap penghuni di sekitar Rumah Lebah."
  },
  {
    id: 578, title: "Sampai Jumpa", author: "haneulyheaven",
    category: "Novel", subcategory: "Adaptasi Alternative Universe (AU)",
    publisher: "Penerbit Mandiri", year: 2024, isbn: "978-623-90578-96-8", pages: 292,
    price: 90000, discountPrice: null, stock: 22, soldCount: 1490, addedDate: "2026-12-07",
    image: "assets/books-5/sampai-jumpa.jpg", isFeatured: false, isRecommended: true, isBestSeller: false, isNewArrival: true, isPromo: false, isPreOrder: false,
    description: "Novel misteri-drama karya haneulyheaven dengan nuansa kelam sebuah diari bersimbah rahasia dan penginapan terpencil di kaki pegunungan, menyisakan pesan perpisahan \"Terima kasih, atas kasih sayangnya.\""
  },
  {
    id: 579, title: "Spy x Family Vol. 1", author: "Tatsuya Endo",
    category: "Komik & Manga", subcategory: "Komedi & Keluarga",
    publisher: "Elex Media Komputindo", year: 2020, isbn: "978-623-90579-13-9", pages: 200,
    price: 48000, discountPrice: null, stock: 30, soldCount: 3730, addedDate: "2026-12-07",
    image: "assets/books-5/Spy-x-Family-Vol-1.jpg", isFeatured: true, isRecommended: true, isBestSeller: true, isNewArrival: false, isPromo: false, isPreOrder: false,
    description: "Misi 1–5: Agen rahasia Westalis bersandi Twilight memulai Operasi Strix dengan menyamar sebagai psikiater Loid Forger, mengadopsi anak telepat bernama Anya, dan menikahi pembunuh bayaran Yor Briar demi mendekati Donovan Desmond."
  },
  {
    id: 580, title: "Spy x Family Vol. 2", author: "Tatsuya Endo",
    category: "Komik & Manga", subcategory: "Komedi & Keluarga",
    publisher: "Elex Media Komputindo", year: 2020, isbn: "978-623-90580-20-0", pages: 200,
    price: 48000, discountPrice: null, stock: 30, soldCount: 3645, addedDate: "2026-12-07",
    image: "assets/books-5/Spy-x-Family-Vol-2.jpg", isFeatured: false, isRecommended: true, isBestSeller: true, isNewArrival: false, isPromo: false, isPreOrder: false,
    description: "Misi 6–11: Keluarga Forger menghadapi wawancara masuk superketat di Akademi Eden, mengantar hari pertama Anya bersekolah bersama Damian Desmond, hingga kunjungan mendadak Yuri Briar si polisi rahasia."
  },
  {
    id: 581, title: "Spy x Family Vol. 3", author: "Tatsuya Endo",
    category: "Komik & Manga", subcategory: "Komedi & Keluarga",
    publisher: "Elex Media Komputindo", year: 2021, isbn: "978-623-90581-27-1", pages: 200,
    price: 48000, discountPrice: null, stock: 30, soldCount: 3560, addedDate: "2026-12-07",
    image: "assets/books-5/Spy-x-Family-Vol-3.jpg", isFeatured: false, isRecommended: true, isBestSeller: true, isNewArrival: false, isPromo: false, isPreOrder: false,
    description: "Misi 12–17: Ketegangan makan malam perdana bersama Yuri Briar yang memburu Twilight, disusul ambisi Anya meraih Stella Star pertamanya di Akademi Eden lewat aksi heroik penuh kekacauan."
  },
  {
    id: 582, title: "Spy x Family Vol. 4", author: "Tatsuya Endo",
    category: "Komik & Manga", subcategory: "Komedi & Keluarga",
    publisher: "Elex Media Komputindo", year: 2021, isbn: "978-623-90582-34-2", pages: 200,
    price: 48000, discountPrice: null, stock: 30, soldCount: 3475, addedDate: "2026-12-07",
    image: "assets/books-5/Spy-x-Family-Vol-4.jpg", isFeatured: false, isRecommended: true, isBestSeller: false, isNewArrival: false, isPromo: false, isPreOrder: false,
    description: "Misi 18–23: Pencarian anjing peliharaan menyeret Anya dan keluarga Forger ke dalam plot pengeboman teroris menjelang konferensi diplomatik, mempertemukan mereka dengan anjing peramal masa depan bernama Bond."
  },
  {
    id: 583, title: "Spy x Family Vol. 5", author: "Tatsuya Endo",
    category: "Komik & Manga", subcategory: "Komedi & Keluarga",
    publisher: "Elex Media Komputindo", year: 2021, isbn: "978-623-90583-41-3", pages: 200,
    price: 48000, discountPrice: null, stock: 30, soldCount: 3390, addedDate: "2026-12-07",
    image: "assets/books-5/Spy-x-Family-Vol-5.jpg", isFeatured: false, isRecommended: true, isBestSeller: false, isNewArrival: false, isPromo: false, isPreOrder: false,
    description: "Misi 24–30: Ujian tengah semester Akademi Eden membuat Loid pontang-panting menjaga nilai Anya dari ancaman Tonitrus Bolt, sementara rekan agen Fiona Frost alias Nightfall muncul dalam misi tenis bawah tanah Campbelldon."
  },
  {
    id: 584, title: "Spy x Family Vol. 6", author: "Tatsuya Endo",
    category: "Komik & Manga", subcategory: "Komedi & Keluarga",
    publisher: "Elex Media Komputindo", year: 2022, isbn: "978-623-90584-48-4", pages: 200,
    price: 48000, discountPrice: null, stock: 30, soldCount: 3305, addedDate: "2026-12-07",
    image: "assets/books-5/Spy-x-Family-Vol-6.jpg", isFeatured: false, isRecommended: true, isBestSeller: false, isNewArrival: false, isPromo: false, isPreOrder: false,
    description: "Misi 31–37: Klimaks turnamen tenis bawah tanah Campbelldon bersama Nightfall yang diam-diam mengincar peran istri Loid, dilanjutkan persiapan menuju pertemuan elite para Imperial Scholars di Akademi Eden."
  },
  {
    id: 585, title: "Spy x Family Vol. 7", author: "Tatsuya Endo",
    category: "Komik & Manga", subcategory: "Komedi & Keluarga",
    publisher: "Elex Media Komputindo", year: 2022, isbn: "978-623-90585-55-5", pages: 200,
    price: 48000, discountPrice: null, stock: 30, soldCount: 3220, addedDate: "2026-12-07",
    image: "assets/books-5/Spy-x-Family-Vol-7.jpg", isFeatured: false, isRecommended: true, isBestSeller: false, isNewArrival: false, isPromo: false, isPreOrder: false,
    description: "Misi 38–44: Loid akhirnya berhadapan langsung dengan target utama Donovan Desmond dalam jamuan alumni Eden, sementara Yor menerima misi pengawalan rahasia di atas kapal pesiar mewah Princess Lorelei."
  },
  {
    id: 586, title: "Spy x Family Vol. 8", author: "Tatsuya Endo",
    category: "Komik & Manga", subcategory: "Komedi & Keluarga",
    publisher: "Elex Media Komputindo", year: 2022, isbn: "978-623-90586-62-6", pages: 200,
    price: 48000, discountPrice: null, stock: 30, soldCount: 3135, addedDate: "2026-12-07",
    image: "assets/books-5/Spy-x-Family-Vol-8.jpg", isFeatured: false, isRecommended: true, isBestSeller: false, isNewArrival: false, isPromo: false, isPreOrder: false,
    description: "Misi 45–52: Pertempuran sengit di atas kapal pesiar Princess Lorelei memaksa Yor mengeluarkan seluruh kemampuan Thorn Princess demi melindungi keluarga kliennya, tanpa diketahui Loid dan Anya yang tengah berlibur."
  },
  {
    id: 587, title: "Spy x Family Vol. 9", author: "Tatsuya Endo",
    category: "Komik & Manga", subcategory: "Komedi & Keluarga",
    publisher: "Elex Media Komputindo", year: 2023, isbn: "978-623-90587-69-7", pages: 200,
    price: 48000, discountPrice: null, stock: 30, soldCount: 3050, addedDate: "2026-12-07",
    image: "assets/books-5/Spy-x-Family-Vol-9.jpg", isFeatured: false, isRecommended: true, isBestSeller: false, isNewArrival: false, isPromo: false, isPreOrder: false,
    description: "Misi 53–61: Penutup petualangan berdarah di kapal pesiar yang mempertemukan keluarga Forger saat liburan bersama, diikuti kisah keseharian WISE dan upaya meredam ketegangan diplomatik pascamisi."
  },
  {
    id: 588, title: "Spy x Family Vol. 10", author: "Tatsuya Endo",
    category: "Komik & Manga", subcategory: "Komedi & Keluarga",
    publisher: "Elex Media Komputindo", year: 2023, isbn: "978-623-90588-76-8", pages: 200,
    price: 48000, discountPrice: null, stock: 30, soldCount: 2965, addedDate: "2026-12-07",
    image: "assets/books-5/Spy-x-Family-Vol-10.jpg", isFeatured: false, isRecommended: true, isBestSeller: false, isNewArrival: false, isPromo: false, isPreOrder: false,
    description: "Misi 62–66: Mengungkap kilas balik masa kecil Twilight di tengah perang Westalis-Ostania yang membentuk tekadnya menjadi mata-mata demi mencegah anak-anak menangis."
  },
  {
    id: 589, title: "Spy x Family Vol. 11", author: "Tatsuya Endo",
    category: "Komik & Manga", subcategory: "Komedi & Keluarga",
    publisher: "Elex Media Komputindo", year: 2024, isbn: "978-623-90589-83-9", pages: 200,
    price: 48000, discountPrice: null, stock: 30, soldCount: 2880, addedDate: "2026-12-07",
    image: "assets/books-5/Spy-x-Family-Vol-11.jpg", isFeatured: false, isRecommended: true, isBestSeller: false, isNewArrival: false, isPromo: false, isPreOrder: false,
    description: "Misi 67–75: Persahabatan Anya dan Damian semakin diuji menjelang karyawisata sekolah ke museum, sebelum bus kelas mereka mendadak dibajak kelompok ekstremis Red Circus."
  },
  {
    id: 590, title: "Spy x Family Vol. 14", author: "Tatsuya Endo",
    category: "Komik & Manga", subcategory: "Komedi & Keluarga",
    publisher: "Elex Media Komputindo", year: 2025, isbn: "978-623-90590-90-0", pages: 200,
    price: 48000, discountPrice: null, stock: 30, soldCount: 2625, addedDate: "2026-12-07",
    image: "assets/books-5/Spy-x-Family-Vol-14.jpg", isFeatured: false, isRecommended: true, isBestSeller: false, isNewArrival: false, isPromo: false, isPreOrder: false,
    description: "Misi 93–99: Hasil ujian akhir semester Akademi Eden membawa kejutan bagi Anya, diikuti liburan ski keluarga Forger dan kilas balik masa muda Henry Henderson serta Martha Marriott."
  },
  {
    id: 591, title: "Spy x Family Vol. 15", author: "Tatsuya Endo",
    category: "Komik & Manga", subcategory: "Komedi & Keluarga",
    publisher: "Elex Media Komputindo", year: 2026, isbn: "978-623-90591-97-1", pages: 200,
    price: 48000, discountPrice: null, stock: 30, soldCount: 2540, addedDate: "2026-12-07",
    image: "assets/books-5/Spy-x-Family-Vol-15.jpg", isFeatured: false, isRecommended: true, isBestSeller: true, isNewArrival: true, isPromo: false, isPreOrder: false,
    description: "Misi 100–108: Menyelami kisah menyentuh Henry Henderson dan Martha di masa perang East-West serta perjuangan Martha bertahan hidup di garis depan demi bisa pulang melintasi perbatasan ke Ostania."
  },
  {
    id: 592, title: "Spy x Family Vol. 16", author: "Tatsuya Endo",
    category: "Komik & Manga", subcategory: "Komedi & Keluarga",
    publisher: "Elex Media Komputindo", year: 2026, isbn: "978-623-90592-14-2", pages: 200,
    price: 48000, discountPrice: null, stock: 30, soldCount: 2455, addedDate: "2026-12-07",
    image: "assets/books-5/Spy-x-Family-Vol-16.jpg", isFeatured: false, isRecommended: true, isBestSeller: true, isNewArrival: true, isPromo: false, isPreOrder: false,
    description: "Misi 109–118: Melinda Desmond mendatangi klinik Loid untuk konseling pribadi, membuka celah informasi paling krusial tentang rahasia Donovan Desmond sementara semester baru Eden diwarnai ketegangan antarnegara."
  },
  {
    id: 593, title: "Spy x Family Vol. 17", author: "Tatsuya Endo",
    category: "Komik & Manga", subcategory: "Komedi & Keluarga",
    publisher: "Elex Media Komputindo", year: 2026, isbn: "978-623-90593-21-3", pages: 200,
    price: 48000, discountPrice: null, stock: 30, soldCount: 2370, addedDate: "2026-12-07",
    image: "assets/books-5/Spy-x-Family-Vol-17.jpg", isFeatured: false, isRecommended: true, isBestSeller: true, isNewArrival: true, isPromo: false, isPreOrder: false,
    description: "Misi 119–127: Tekanan pekerjaan dan rumah tangga mendorong Yor berkencan sungguhan dengan Loid dan merenungi perasaannya sendiri, sementara catatan rahasia Melinda mengungkap fakta baru soal Donovan Desmond."
  },
  {
    id: 594, title: "Spy x Family Vol. 18", author: "Tatsuya Endo",
    category: "Komik & Manga", subcategory: "Komedi & Keluarga",
    publisher: "Elex Media Komputindo", year: 2026, isbn: "978-623-90594-28-4", pages: 200,
    price: 48000, discountPrice: null, stock: 30, soldCount: 2285, addedDate: "2026-12-07",
    image: "assets/books-5/Spy-x-Family-Vol-18.jpg", isFeatured: false, isRecommended: true, isBestSeller: true, isNewArrival: true, isPromo: false, isPreOrder: false,
    description: "Misi 128–135: Kencan Loid dan Yor menonton rekaman langsung acara TV di studio diusik oleh Yuri yang curiga melihat perubahan sikap kakaknya, sebelum ketiganya terjebak krisis tak terduga saat siaran berlangsung."
  },
  {
    id: 595, title: "Slam Dunk Vol. 2", author: "Takehiko Inoue",
    category: "Komik & Manga", subcategory: "Shonen",
    publisher: "Elex Media Komputindo", year: 2024, isbn: "978-623-90595-35-5", pages: 200,
    price: 52000, discountPrice: null, stock: 25, soldCount: 2440, addedDate: "2026-12-07",
    image: "assets/books-5/Slam-Dunk-Vol-2.jpg", isFeatured: false, isRecommended: true, isBestSeller: true, isNewArrival: false, isPromo: false, isPreOrder: false,
    description: "Bab 10–18: Di tengah latihan dasar yang keras di tim basket Shohoku, kapten tim judo Tatsuhiko Aota mencoba merekrut Sakuragi dengan foto masa kecil Haruko—memicu deklarasi ikonik Sakuragi sebagai pemain basket sejati."
  },
  {
    id: 596, title: "Slam Dunk Vol. 3", author: "Takehiko Inoue",
    category: "Komik & Manga", subcategory: "Shonen",
    publisher: "Elex Media Komputindo", year: 2024, isbn: "978-623-90596-42-6", pages: 200,
    price: 52000, discountPrice: null, stock: 25, soldCount: 2400, addedDate: "2026-12-07",
    image: "assets/books-5/Slam-Dunk-Vol-3.jpg", isFeatured: false, isRecommended: true, isBestSeller: true, isNewArrival: false, isPromo: false, isPreOrder: false,
    description: "Bab 19–26: Sakuragi menantang Kaede Rukawa yang berbakat namun dingin sekaligus bersiap menghadapi laga uji coba perdana melawan Ryonan, salah satu tim terkuat di Prefektur Kanagawa."
  },
  {
    id: 597, title: "Slam Dunk Vol. 4", author: "Takehiko Inoue",
    category: "Komik & Manga", subcategory: "Shonen",
    publisher: "Elex Media Komputindo", year: 2024, isbn: "978-623-90597-49-7", pages: 200,
    price: 52000, discountPrice: null, stock: 25, soldCount: 2360, addedDate: "2026-12-07",
    image: "assets/books-5/Slam-Dunk-Vol-4.jpg", isFeatured: false, isRecommended: true, isBestSeller: true, isNewArrival: false, isPromo: false, isPreOrder: false,
    description: "Bab 27–35: Pertandingan persahabatan Shohoku melawan Ryonan dimulai. Berkat arahan Pelatih Anzai serta duel sengit Kapten Akagi dan Rukawa menghadapi Akira Sendoh, Shohoku memberi perlawanan mengejutkan."
  },
  {
    id: 598, title: "Slam Dunk Vol. 5", author: "Takehiko Inoue",
    category: "Komik & Manga", subcategory: "Shonen",
    publisher: "Elex Media Komputindo", year: 2024, isbn: "978-623-90598-56-8", pages: 200,
    price: 52000, discountPrice: null, stock: 25, soldCount: 2320, addedDate: "2026-12-07",
    image: "assets/books-5/Slam-Dunk-Vol-5.jpg", isFeatured: false, isRecommended: true, isBestSeller: true, isNewArrival: false, isPromo: false, isPreOrder: false,
    description: "Bab 36–44: Saat Kapten Takenori Akagi mengalami cedera di tengah laga melawan Ryonan, Sakuragi turun sebagai pemain pengganti dan mengejutkan lapangan dengan rebound agresif serta pencurian bola krusial."
  },
  {
    id: 599, title: "Slam Dunk Vol. 6", author: "Takehiko Inoue",
    category: "Komik & Manga", subcategory: "Shonen",
    publisher: "Elex Media Komputindo", year: 2024, isbn: "978-623-90599-63-9", pages: 200,
    price: 52000, discountPrice: null, stock: 25, soldCount: 2280, addedDate: "2026-12-07",
    image: "assets/books-5/Slam-Dunk-Vol-6.jpg", isFeatured: false, isRecommended: true, isBestSeller: true, isNewArrival: false, isPromo: false, isPreOrder: false,
    description: "Bab 45–53: Duel Shohoku vs Ryonan mencapai detik penentuan melawan ace Akira Sendoh. Meski kalah tipis 87–86, Shohoku membuktikan potensinya—disambut kepulangan point guard lincah Ryota Miyagi ke sekolah."
  },
  {
    id: 600, title: "Slam Dunk Vol. 7", author: "Takehiko Inoue",
    category: "Komik & Manga", subcategory: "Shonen",
    publisher: "Elex Media Komputindo", year: 2024, isbn: "978-623-90600-70-0", pages: 200,
    price: 52000, discountPrice: null, stock: 25, soldCount: 2240, addedDate: "2026-12-07",
    image: "assets/books-5/Slam-Dunk-Vol-7.jpg", isFeatured: false, isRecommended: true, isBestSeller: true, isNewArrival: false, isPromo: false, isPreOrder: false,
    description: "Bab 54–62: Ryota Miyagi kembali bergabung dan langsung akrab dengan Sakuragi karena senasib kerap ditolak cinta. Namun ketenangan tim buyar saat Hisashi Mitsui menyerbu gedung olahraga bersama gengnya."
  },
  {
    id: 601, title: "Slam Dunk Vol. 8", author: "Takehiko Inoue",
    category: "Komik & Manga", subcategory: "Shonen",
    publisher: "Elex Media Komputindo", year: 2024, isbn: "978-623-90601-77-1", pages: 200,
    price: 52000, discountPrice: null, stock: 25, soldCount: 2200, addedDate: "2026-12-07",
    image: "assets/books-5/Slam-Dunk-Vol-8.jpg", isFeatured: false, isRecommended: true, isBestSeller: true, isNewArrival: false, isPromo: false, isPreOrder: false,
    description: "Bab 63–71: Perkelahian di gedung olahraga membuka masa lalu Hisashi Mitsui sebagai mantan MVP SMP yang cedera lutut dan patah arang. Kehadiran Pelatih Anzai membuat Mitsui menangis dan kembali ke basket."
  },
  {
    id: 602, title: "Slam Dunk Vol. 9", author: "Takehiko Inoue",
    category: "Komik & Manga", subcategory: "Shonen",
    publisher: "Elex Media Komputindo", year: 2024, isbn: "978-623-90602-84-2", pages: 200,
    price: 52000, discountPrice: null, stock: 25, soldCount: 2160, addedDate: "2026-12-07",
    image: "assets/books-5/Slam-Dunk-Vol-9.jpg", isFeatured: false, isRecommended: true, isBestSeller: false, isNewArrival: false, isPromo: false, isPreOrder: false,
    description: "Bab 72–80: Dengan kembalinya Miyagi dan Mitsui sebagai penembak tiga angka, susunan inti Shohoku lengkap! Mereka terjun ke babak kualifikasi Inter-High Kanagawa menghadapi lawan-lawan tangguh hingga delapan besar."
  },
  {
    id: 603, title: "Slam Dunk Vol. 10", author: "Takehiko Inoue",
    category: "Komik & Manga", subcategory: "Shonen",
    publisher: "Elex Media Komputindo", year: 2024, isbn: "978-623-90603-91-3", pages: 200,
    price: 52000, discountPrice: null, stock: 25, soldCount: 2120, addedDate: "2026-12-07",
    image: "assets/books-5/Slam-Dunk-Vol-10.jpg", isFeatured: false, isRecommended: true, isBestSeller: false, isNewArrival: false, isPromo: false, isPreOrder: false,
    description: "Bab 81–89: Shohoku berhadapan dengan unggulan kuat SMA Shoyo yang dipimpin pemain sekaligus pelatih Kenji Fujima, menguji ketangguhan pertahanan bawah ring Sakuragi dan strategi tim di fase gugur."
  },
  {
    id: 604, title: "Slam Dunk Vol. 11", author: "Takehiko Inoue",
    category: "Komik & Manga", subcategory: "Shonen",
    publisher: "Elex Media Komputindo", year: 2024, isbn: "978-623-90604-98-4", pages: 200,
    price: 52000, discountPrice: null, stock: 25, soldCount: 2080, addedDate: "2026-12-07",
    image: "assets/books-5/Slam-Dunk-Vol-11.jpg", isFeatured: false, isRecommended: true, isBestSeller: false, isNewArrival: false, isPromo: false, isPreOrder: false,
    description: "Bab 90–98: Dalam laga hidup-mati melawan Shoyo, Sakuragi menunjukkan insting rebound luar biasa sementara Mitsui meledak lewat tembakan tiga angka beruntun meski dilanda kelelahan fisik ekstrem."
  },
  {
    id: 605, title: "Slam Dunk Vol. 12", author: "Takehiko Inoue",
    category: "Komik & Manga", subcategory: "Shonen",
    publisher: "Elex Media Komputindo", year: 2024, isbn: "978-623-90605-15-5", pages: 200,
    price: 52000, discountPrice: null, stock: 25, soldCount: 2040, addedDate: "2026-12-07",
    image: "assets/books-5/Slam-Dunk-Vol-12.jpg", isFeatured: false, isRecommended: true, isBestSeller: false, isNewArrival: false, isPromo: false, isPreOrder: false,
    description: "Bab 99–107: Shohoku menaklukkan Shoyo 62–60 dan lolos ke liga final Kanagawa, langsung berhadapan dengan sang juara bertahan 16 kali beruntun, Kainan University High, yang dipimpin MVP Shinichi Maki."
  },
  {
    id: 606, title: "Slam Dunk Vol. 13", author: "Takehiko Inoue",
    category: "Komik & Manga", subcategory: "Shonen",
    publisher: "Elex Media Komputindo", year: 2024, isbn: "978-623-90606-22-6", pages: 200,
    price: 52000, discountPrice: null, stock: 25, soldCount: 2000, addedDate: "2026-12-07",
    image: "assets/books-5/Slam-Dunk-Vol-13.jpg", isFeatured: false, isRecommended: true, isBestSeller: false, isNewArrival: false, isPromo: false, isPreOrder: false,
    description: "Bab 108–116: Pertarungan panas Shohoku vs Kainan berlanjut ketika cedera Kapten Akagi memaksa Rukawa mengambil alih serangan demi menahan gempuran Maki, Jin, dan Kyota Nobunaga."
  },
  {
    id: 607, title: "Slam Dunk Vol. 14", author: "Takehiko Inoue",
    category: "Komik & Manga", subcategory: "Shonen",
    publisher: "Elex Media Komputindo", year: 2024, isbn: "978-623-90607-29-7", pages: 200,
    price: 52000, discountPrice: null, stock: 25, soldCount: 1960, addedDate: "2026-12-07",
    image: "assets/books-5/Slam-Dunk-Vol-14.jpg", isFeatured: false, isRecommended: true, isBestSeller: false, isNewArrival: false, isPromo: false, isPreOrder: false,
    description: "Bab 117–125: Akagi kembali bermain menahan nyeri sementara Sakuragi menunjukkan perkembangan mencengangkan sebagai pencetak rebound utama demi membendung strategi Box-and-One milik Kainan."
  },
  {
    id: 608, title: "Slam Dunk Vol. 15", author: "Takehiko Inoue",
    category: "Komik & Manga", subcategory: "Shonen",
    publisher: "Elex Media Komputindo", year: 2024, isbn: "978-623-90608-36-8", pages: 200,
    price: 52000, discountPrice: null, stock: 25, soldCount: 1920, addedDate: "2026-12-07",
    image: "assets/books-5/Slam-Dunk-Vol-15.jpg", isFeatured: false, isRecommended: true, isBestSeller: false, isNewArrival: false, isPromo: false, isPreOrder: false,
    description: "Bab 126–134: Detik akhir krusial kontra Kainan berakhir dengan kekalahan menyakitkan 90–88 akibat kesalahan umpan Sakuragi—momen emosional yang mendorongnya mencukur kepala sebagai tekad bangkit."
  },
  {
    id: 609, title: "Slam Dunk Vol. 16", author: "Takehiko Inoue",
    category: "Komik & Manga", subcategory: "Shonen",
    publisher: "Elex Media Komputindo", year: 2024, isbn: "978-623-90609-43-9", pages: 200,
    price: 52000, discountPrice: null, stock: 25, soldCount: 1880, addedDate: "2026-12-07",
    image: "assets/books-5/Slam-Dunk-Vol-16.jpg", isFeatured: false, isRecommended: true, isBestSeller: false, isNewArrival: false, isPromo: false, isPreOrder: false,
    description: "Bab 135–143: Menebus kesalahannya, Sakuragi berlatih keras teknik jump shot bersama Akagi sementara anggota Shohoku menyaksikan duel sengit dua rival abadi mereka: Kainan melawan Ryonan."
  },
  {
    id: 610, title: "Slam Dunk Vol. 17", author: "Takehiko Inoue",
    category: "Komik & Manga", subcategory: "Shonen",
    publisher: "Elex Media Komputindo", year: 2024, isbn: "978-623-90610-50-0", pages: 200,
    price: 52000, discountPrice: null, stock: 25, soldCount: 1840, addedDate: "2026-12-07",
    image: "assets/books-5/Slam-Dunk-Vol-17.jpg", isFeatured: false, isRecommended: true, isBestSeller: false, isNewArrival: false, isPromo: false, isPreOrder: false,
    description: "Bab 144–152: Laga panas Kainan vs Ryonan berakhir dramatis setelah Sendoh tampil habis-habisan menandingi Maki, diiringi kabar mengejutkan bahwa Pelatih Anzai mendadak kolaps dan harus dilarikan ke rumah sakit."
  },
  {
    id: 611, title: "Slam Dunk Vol. 18", author: "Takehiko Inoue",
    category: "Komik & Manga", subcategory: "Shonen",
    publisher: "Elex Media Komputindo", year: 2024, isbn: "978-623-90611-57-1", pages: 200,
    price: 52000, discountPrice: null, stock: 25, soldCount: 1800, addedDate: "2026-12-07",
    image: "assets/books-5/Slam-Dunk-Vol-18.jpg", isFeatured: false, isRecommended: true, isBestSeller: false, isNewArrival: true, isPromo: false, isPreOrder: false,
    description: "Bab 153–161: Pelatih Anzai menjalani pemulihan pascaoperasi sementara Shohoku menyatukan tekad menaklukkan Takezato High untuk menjaga asa tiket terakhir menuju Kejuaraan Nasional Inter-High."
  },
  {
    id: 612, title: "Slam Dunk Vol. 19", author: "Takehiko Inoue",
    category: "Komik & Manga", subcategory: "Shonen",
    publisher: "Elex Media Komputindo", year: 2024, isbn: "978-623-90612-64-2", pages: 200,
    price: 52000, discountPrice: null, stock: 25, soldCount: 1760, addedDate: "2026-12-07",
    image: "assets/books-5/Slam-Dunk-Vol-19.jpg", isFeatured: false, isRecommended: true, isBestSeller: true, isNewArrival: true, isPromo: false, isPreOrder: false,
    description: "Bab 162–170: Pertandingan penentuan tiket terakhir Nasional antara Shohoku dan Ryonan resmi dimulai! Ryonan berupaya mengunci Rukawa sementara Sakuragi membuktikan pertumbuhannya di bawah ring."
  },
  {
    id: 613, title: "Slam Dunk Vol. 20", author: "Takehiko Inoue",
    category: "Komik & Manga", subcategory: "Shonen",
    publisher: "Elex Media Komputindo", year: 2024, isbn: "978-623-90613-71-3", pages: 200,
    price: 52000, discountPrice: null, stock: 25, soldCount: 1720, addedDate: "2026-12-07",
    image: "assets/books-5/Slam-Dunk-Vol-20.jpg", isFeatured: false, isRecommended: true, isBestSeller: true, isNewArrival: true, isPromo: false, isPreOrder: false,
    description: "Bab 171–179: Pelatih Taoka dari Ryonan membidik minimnya pengalaman Sakuragi, tetapi insting atletisnya justru membalikkan momentum di tengah duel skor berkelas antara Rukawa dan Akira Sendoh."
  },
  {
    id: 614, title: "Slam Dunk Vol. 21", author: "Takehiko Inoue",
    category: "Komik & Manga", subcategory: "Shonen",
    publisher: "Elex Media Komputindo", year: 2024, isbn: "978-623-90614-78-4", pages: 200,
    price: 52000, discountPrice: null, stock: 25, soldCount: 1680, addedDate: "2026-12-07",
    image: "assets/books-5/Slam-Dunk-Vol-21.jpg", isFeatured: false, isRecommended: true, isBestSeller: true, isNewArrival: true, isPromo: false, isPreOrder: false,
    description: "Bab 180–188: Kelelahan berat menghantam Shohoku di babak kedua hingga Mitsui harus ditarik keluar setelah mencetak poin krusial, memberi celah bagi Sendoh dan Uozumi memimpin kebangkitan Ryonan."
  },
  {
    id: 615, title: "Slam Dunk Vol. 22", author: "Takehiko Inoue",
    category: "Komik & Manga", subcategory: "Shonen",
    publisher: "Elex Media Komputindo", year: 2024, isbn: "978-623-90615-85-5", pages: 200,
    price: 52000, discountPrice: null, stock: 25, soldCount: 1640, addedDate: "2026-12-07",
    image: "assets/books-5/Slam-Dunk-Vol-22.jpg", isFeatured: false, isRecommended: true, isBestSeller: true, isNewArrival: true, isPromo: false, isPreOrder: false,
    description: "Bab 189–197: Klimaks mendebarkan Shohoku vs Ryonan di bawah tatapan Pelatih Anzai yang kembali hadir—Sakuragi dan Kogure melakukan aksi penentuan nasib menuju panggung nasional dan mengawali latihan 20.000 tembakan."
  },
  {
    id: 616, title: "New Eccedentesiast (Edisi Hard Cover Pre-Order)", author: "ItaKrn",
    category: "Novel", subcategory: "Adaptasi Alternative Universe (AU)",
    publisher: "Akad", year: 2026, isbn: "978-623-984-501-8", pages: 348,
    price: 149000, discountPrice: 129630, stock: 0, soldCount: 420, addedDate: "2026-12-07",
    image: "assets/books-preorder/cover-depan-eccedentesiast.jpg", poGalleryImage: "assets/books-preorder/tata-cara-preorder.jpg", poGalleryCaption: "Tata Cara & Benefit Booking Seat — New Eccedentesiast", isFeatured: true, isRecommended: true, isBestSeller: false, isNewArrival: true, isPromo: true, isPreOrder: true,
    poEstimate: "Booking Seat: 9 Des 2026 • Flash Sale: 10 Des 2026",
    poBonus: "Tanda Tangan Penulis, Bookmark, Skiblat & Subsidi Ongkir TBO",
    poQuota: 100,
    poPackages: [
          {
                "id": "ubi-perunggu",
                "name": "Paket Ubi Perunggu (Tanpa Edges)",
                "price": 129630,
                "regularPrice": 149000,
                "image": "assets/books-preorder/eccedentesiast-paket-ubi-perunggu.jpg",
                "desc": "Novel Hard Cover (Bookpaper Illustration BW) + Skiblat menempel dalam buku + Art Print FC (1 lembar random) + Sticker Pack + TTD Penulis & Bookmark"
          },
          {
                "id": "ubi-silver",
                "name": "Paket Ubi Silver (Edges 1 Sisi)",
                "price": 164430,
                "regularPrice": 189000,
                "image": "assets/books-preorder/eccedentesiast-paket-ubi-silver.jpg",
                "desc": "Novel Hard Cover Edges 1 Sisi (Bookpaper Illustration BW) + Skiblat + Art Print FC (1 lembar random) + Sticker Pack + TTD Penulis & Bookmark"
          },
          {
                "id": "ubi-gold",
                "name": "Paket Ubi Gold (Tanpa Edges)",
                "price": 279100,
                "regularPrice": 294000,
                "image": "assets/books-preorder/eccedentesiast-paket-ubi-gold.jpg",
                "desc": "Novel Hard Cover + Skiblat + 3 Art Print FC + Standee Chibi (1 pcs random) + Photocard Transparent (1 pcs random) + Pouch Keychain + Crochet (1 pcs random) + Sticker Pack + TTD & Bookmark"
          },
          {
                "id": "ubi-platinum",
                "name": "Paket Ubi Platinum (Edges 1 Sisi)",
                "price": 315100,
                "regularPrice": 334000,
                "image": "assets/books-preorder/eccedentesiast-paket-ubi-platinum.jpg",
                "desc": "Novel Hard Cover Edges 1 Sisi + Skiblat + 3 Art Print FC + Standee Chibi (1 pcs random) + Photocard Transparent (1 pcs random) + Pouch Keychain + Crochet (1 pcs random) + Sticker Pack + TTD & Bookmark"
          },
          {
                "id": "paket-aily",
                "name": "Paket Aily (Hanya Merchandise)",
                "price": 138600,
                "regularPrice": 154000,
                "image": "assets/books-preorder/eccedentesiast-paket-ubi-aily.jpg",
                "desc": "Hanya Merchandise (tanpa novel): Crochet Doll Keychain Canva/Aily + Sticker Pack + Pouch Keychain + Photocard Transparent + Standee Chibi + Kesempatan Undian Payung Canva"
          }
    ],
    description: "Edisi cetak ulang spesial Hard Cover kisah Canva Narendra yang berjuang meraih kasih sayang keluarga sambil menyembunyikan penyakitnya ditemani Aily, hadir dengan ilustrasi baru, skiblat, dan beragam paket merchandise kolektor."
  },
  {
    id: 617, title: "Hilmy Milan (Edisi 5th Anniversary)", author: "Nadia Ristivani",
    category: "Novel", subcategory: "Adaptasi Alternative Universe (AU)",
    publisher: "Bukune", year: 2026, isbn: "978-602-220-555-5", pages: 328,
    price: 119000, discountPrice: null, stock: 0, soldCount: 385, addedDate: "2026-12-07",
    image: "assets/books-preorder/cover-depan-hilmy-milan-edisi-5th.jpg", poGalleryImage: "assets/books-preorder/hilmy-milan-edisi-5th.jpg", isFeatured: true, isRecommended: true, isBestSeller: false, isNewArrival: true, isPromo: false, isPreOrder: true,
    poEstimate: "Pre-Order Dibuka: 26 November 2026",
    poBonus: "Cover Cilukba (Double Cover), New Chapter, 2 Ilustrasi Baru & TTD Penulis",
    poQuota: 80,
    poPackages: [
          {
                "id": "green-soft",
                "name": "Green Package (Soft Cover)",
                "price": 119000,
                "regularPrice": 119000,
                "image": "assets/books-preorder/hilmy-milan-edisi-5th-paket-green-package-soft-cover.jpg",
                "desc": "Novel Soft Cover Cover Cilukba (Double Cover), New Chapter, 2 Ilustrasi Baru, TTD Penulis & Bookmark edisi ulang tahun ke-5"
          },
          {
                "id": "green-hard",
                "name": "Green Package (Hard Cover)",
                "price": 159000,
                "regularPrice": 159000,
                "image": "assets/books-preorder/hilmy-milan-edisi-5th-paket-green-package-hard-cover.jpg",
                "desc": "Novel Hard Cover Skiblat Depan-Belakang, Cover Cilukba, New Chapter, 2 Ilustrasi Baru, TTD Penulis & Bookmark"
          },
          {
                "id": "purple-soft",
                "name": "Purple Package (Soft Cover)",
                "price": 151000,
                "regularPrice": 151000,
                "image": "assets/books-preorder/hilmy-milan-edisi-5th-paket-purple-package-soft-cover.jpg",
                "desc": "Novel Soft Cover (Double Cover, New Chapter, 2 Ilustrasi Baru, TTD) + Bookmark + Lanyard + Pas Foto Hilmy & Milan + 2 Stiker Glitter"
          },
          {
                "id": "purple-hard",
                "name": "Purple Package (Hard Cover)",
                "price": 191000,
                "regularPrice": 191000,
                "image": "assets/books-preorder/hilmy-milan-edisi-5th-paket-purple-package-hard-cover.jpg",
                "desc": "Novel Hard Cover Skiblat Depan-Belakang (Double Cover, New Chapter, 2 Ilustrasi Baru, TTD) + Bookmark + Lanyard + Pas Foto Hilmy & Milan + 2 Stiker Glitter"
          }
    ],
    description: "Edisi peringatan 5 tahun novel populer karya Nadia Ristivani tentang perjuangan Hilmy Ram Fahreza meluluhkan hati Milan Alessandra Camarro—kini tampil dengan Cover Cilukba (Double Cover), bab tambahan, skiblat ikan badut, dan ilustrasi baru."
  },
  {
    id: 618, title: "Kedai Kopi Nona Sakhi", author: "Grizz (@garfilix)",
    category: "Novel", subcategory: "Romansa & Kehidupan",
    publisher: "Loveable x Pragya Loka", year: 2026, isbn: "978-623-310-412-9", pages: 304,
    price: 191660, discountPrice: 136900, stock: 0, soldCount: 290, addedDate: "2026-12-07",
    image: "assets/books-preorder/cover-depan-kedai-kopi.jpg", isFeatured: true, isRecommended: true, isBestSeller: false, isNewArrival: true, isPromo: true, isPreOrder: true,
    poEstimate: "Resmi Dibuka: 3 Desember 2026 • 17.00 WIB",
    poBonus: "TTD Penulis, Character Card Shakira & Hachi, Bonus Digital + Extra Chapter",
    poQuota: 75,
    poPackages: [
          {
                "id": "reverie-boys",
                "name": "Paket Reverie Boys",
                "price": 136900,
                "regularPrice": 191660,
                "image": "assets/books-preorder/kedai-kopi-reverie-boys.jpg",
                "desc": "Novel \"Kedai Kopi Nona Sakhi\" + TTD Penulis + Bookmark Gitar + Keychain Kopi + Character Card (Shakira & Hachi) + Subsidi Ongkir & Voucher Diskon + Bonus Digital Wallpaper & Extra Chapter"
          },
          {
                "id": "komu-latte",
                "name": "Paket Komu Latte",
                "price": 159900,
                "regularPrice": 223860,
                "image": "assets/books-preorder/kedai-kopi-komu-latte.jpg",
                "desc": "Seluruh isi Paket Reverie Boys (Novel + TTD + Bookmark Gitar + Keychain + Character Card Shakira & Hachi + Subsidi Ongkir + Bonus Digital & Extra Chapter) + Pouch Serut Kanvas Eksklusif"
          }
    ],
    description: "Novel romansa hangat berlatar kafe malam yang mempertemukan Shakira dan Hachi di sudut Kedai Kopi Nona Sakhi—hadir dalam paket Pre-Order resmi Loveable x Pragya Loka dengan bonus kartu karakter, gantungan kunci kopi, dan bab tambahan digital."
  },
  {
    id: 619, title: "Kevan & Starlo: Titik Temu Dua Semesta", author: "Pia Aksara",
    category: "Novel", subcategory: "Adaptasi Alternative Universe (AU)",
    publisher: "Akad", year: 2026, isbn: "978-623-984-518-6", pages: 300,
    price: 109000, discountPrice: 90470, stock: 0, soldCount: 340, addedDate: "2026-12-07",
    image: "assets/books-preorder/cover-depan-kevan-&-starlo.jpg", isFeatured: true, isRecommended: true, isBestSeller: false, isNewArrival: true, isPromo: true, isPreOrder: true,
    poEstimate: "Pre-Order Flash Sale & Regular Sale Desember 2026",
    poBonus: "TTD Penulis, Bookmark, Photocard & Bonus Akses Digital Flash Sale",
    poQuota: 90,
    poPackages: [
          {
                "id": "paket-starlo",
                "name": "Paket Starlo (Soft Cover)",
                "price": 90470,
                "regularPrice": 109000,
                "image": "assets/books-preorder/kevan-&-starlo-paket-starlo.jpg",
                "desc": "Novel Soft Cover (±300 hlm) + Bookmark dalam buku + TTD Penulis + Photocard (1 pcs random) + Bonus Flash Sale Wallpaper & Extra Chapter"
          },
          {
                "id": "paket-kevan",
                "name": "Paket Kevan (Soft Cover)",
                "price": 145600,
                "regularPrice": 156500,
                "image": "assets/books-preorder/kevan-&-starlo-paket-kevan.jpg",
                "desc": "Novel Soft Cover + Bookmark + TTD Penulis + Standee Chibi (1 pcs random) + Art Print + Photocard (1 pcs random) + Bonus Flash Sale"
          },
          {
                "id": "paket-bundling",
                "name": "Paket Bundling 2 Novel",
                "price": 174400,
                "regularPrice": 218000,
                "image": "assets/books-preorder/kevan-&-starlo-paket-bundling.jpg",
                "desc": "Novel Kevan & Starlo Soft Cover + Bookmark + TTD + Photocard (1 pcs random) + 1 Novel Soft Cover Pilihan (Oh my Sorai / The Six Who Moved / 5 Langkah / Untuk Saat Ini / Memory Made Yours / Make A Wish)"
          },
          {
                "id": "paket-bestie",
                "name": "Paket Bestie (Full Set)",
                "price": 217100,
                "regularPrice": 228000,
                "image": "assets/books-preorder/kevan-&-starlo-paket-bestie.jpg",
                "desc": "Novel Soft Cover + Diary Sahabat (Surat Kevan & Starlo) + Set Photocard + Kalender Mini 2027 + Standee Chibi (1 pcs random) + Keychain Bestie + Art Print + TTD & Bookmark"
          }
    ],
    description: "Kisah persahabatan hangat Kevan dan Starlo penuh kenangan musik, basket, kamera, dan surat catatan hati dalam Titik Temu Dua Semesta karya Pia Aksara terbitan Akad."
  },
  {
    id: 620, title: "Mada & Mahajana (Edisi 6 Tahun)", author: "Gigrey",
    category: "Novel", subcategory: "Fiksi Sejarah & Romansa",
    publisher: "Akad", year: 2026, isbn: "978-623-984-530-8", pages: 416,
    price: 199000, discountPrice: 179100, stock: 0, soldCount: 415, addedDate: "2026-12-07",
    image: "assets/books-preorder/cover-depan-mada-mahajana.jpg", isFeatured: true, isRecommended: true, isBestSeller: true, isNewArrival: true, isPromo: true, isPreOrder: true,
    poEstimate: "Limited 300 Package • Edisi 6 Tahun Gigrey Berkarya",
    poBonus: "Hard Cover Edges 3 Sisi, Skiblat Depan-Belakang & TTD Penulis",
    poQuota: 300,
    poPackages: [
          {
                "id": "paket-ksatria",
                "name": "Paket Ksatria (1 Novel Hard Cover Edges 3 Sisi)",
                "price": 179100,
                "regularPrice": 199000,
                "image": "assets/books-preorder/mada-mahajana-hard-cover-ksatria.jpg",
                "desc": "Pilih salah satu Novel Hard Cover Edges 3 Sisi (Mada Ilustrasi Full Color atau Mahajana Ilustrasi BW) + Skiblat Depan-Belakang + Isi Surat + TTD & Bookmark"
          },
          {
                "id": "paket-brahmana",
                "name": "Paket Brahmana (1 Novel HC + Merch Lengkap)",
                "price": 295600,
                "regularPrice": 315500,
                "image": "assets/books-preorder/mada-mahajana-hard-cover-brahmana.jpg",
                "desc": "Pilih Mada/Mahajana Hard Cover Edges 3 Sisi + Skiblat + Standee Chibi + Crochet + Bookmark Eksklusif + Amplop & Isi Surat + TTD & Bookmark"
          },
          {
                "id": "paket-dwiksatria",
                "name": "Paket Dwi-Ksatria (Bundling 2 Buku HC)",
                "price": 358200,
                "regularPrice": 398000,
                "image": "assets/books-preorder/mada-mahajana-hard-cover-bundling.jpg",
                "desc": "Bundling 2 Buku sekaligus: Mada Edges 3 Sisi HC (Ilustrasi FC) + Mahajana Edges 3 Sisi HC (Ilustrasi BW) + Skiblat Depan-Belakang + Isi Surat + TTD & Bookmark"
          },
          {
                "id": "paket-wansa",
                "name": "Paket Wansa (Only Merch)",
                "price": 111600,
                "regularPrice": 124000,
                "image": "assets/books-preorder/mada-mahajana-only-merch.jpg",
                "desc": "Hanya Merchandise (tanpa novel): Amplop & Isi Surat Mada/Mahajana + Standee Chibi (1 pcs) + Crochet (1 pcs) + Bookmark Eksklusif (1 pcs)"
          }
    ],
    description: "Edisi khusus 6 tahun Gigrey Berkarya dalam kemasan Hard Cover Edges 3 Sisi: mengisahkan Gendhis yang terlempar ke era Majapahit bersama Mahapatih Gajah Mada dalam Mada serta kisah spin-off berlatar toko roti dalam Mahajana."
  },
  {
    id: 621, title: "Dendam", author: "Pramoedya Ananta Toer",
    category: "Fiksi & Sastra", subcategory: "Kumpulan Cerpen",
    publisher: "Lentera Dipantara", year: 2021, isbn: "978-979-97312-9-6", pages: 136,
    price: 72000, discountPrice: null, stock: 22, soldCount: 1680, addedDate: "2026-12-07",
    image: "assets/books-2/dendam.jpg", isFeatured: false, isRecommended: true, isBestSeller: false, isNewArrival: true, isPromo: false, isPreOrder: false,
    description: "Karya realis Pramoedya Ananta Toer berlatar revolusi November 1945 tentang pergulatan batin seorang prajurit muda di garis depan serta sisi getir kekejaman perang dan kemanusiaan."
  },
  {
    id: 622, title: "Gadis Pantai", author: "Pramoedya Ananta Toer",
    category: "Fiksi & Sastra", subcategory: "Klasik Nusantara",
    publisher: "Lentera Dipantara", year: 2022, isbn: "978-979-97312-2-7", pages: 274,
    price: 98000, discountPrice: 83300, stock: 30, soldCount: 4120, addedDate: "2026-12-07",
    image: "assets/books-2/gadis-pantai.jpg", isFeatured: true, isRecommended: true, isBestSeller: true, isNewArrival: false, isPromo: true, isPreOrder: false,
    description: "Roman klasik tentang seorang gadis kampung nelayan pesisir Rembang yang dipersunting menjadi Mas Nganten oleh seorang bangsawan priayi—mengungkap getirnya kungkungan feodalisme dan ketimpangan kelas sosial."
  },
  {
    id: 623, title: "Ekonomi & Kesejahteraan Sosial", author: "Bonaraja Purba, Yusron Abda'u Ansya, Sri Wahyuni, dkk.",
    category: "Politik & Sosial", subcategory: "Ekonomi Politik",
    publisher: "Yayasan Kita Menulis", year: 2023, isbn: "978-623-342-814-9", pages: 212,
    price: 92000, discountPrice: null, stock: 19, soldCount: 840, addedDate: "2026-12-07",
    image: "assets/books-5/ekonomi-dan-kesejahteraan-sosial.jpg", isFeatured: false, isRecommended: false, isBestSeller: false, isNewArrival: true, isPromo: false, isPreOrder: false,
    description: "Buku ajar akademik yang membahas keterkaitan pertumbuhan ekonomi dan kesejahteraan sosial: teori utilitas, pengukuran kemiskinan dan ketimpangan, pengupahan, investasi sosial, serta pembangunan berkelanjutan."
  },
  {
    id: 624, title: "A Season Called Us", author: "Seladabulan",
    category: "Novel", subcategory: "Adaptasi Wattpad & Fiksi Populer",
    publisher: "Rici Books", year: 2026, isbn: "978-623-895-210-6", pages: 336,
    price: 135000, discountPrice: 115000, stock: 0, soldCount: 280, addedDate: "2026-12-07",
    image: "assets/books-preorder/cover-depan-a-season-called-us.jpg", poGalleryImage: "assets/books-preorder/a-season-called-us-catatan-penting.jpg", poGalleryCaption: "Catatan Penting Pemilihan Cover (Elisia / Kenjiro) & Bookmark", isFeatured: true, isRecommended: true, isBestSeller: false, isNewArrival: true, isPromo: true, isPreOrder: true,
    poEstimate: "1st Pre-Order: 02 Desember 2026",
    poBonus: "Bookmark Pink (Elisia) / Biru (Kenjiro) + Hidden Freebies Lucky Buyer",
    poQuota: 120,
    poPackages: [
          {
                "id": "iyen-1",
                "name": "Paket Iyen 1 (Cover Elisia)",
                "price": 115000,
                "regularPrice": 135000,
                "image": "assets/books-preorder/a-season-called-us-paket-iyen-1.jpg",
                "desc": "Cover Elisia & Bookmark Pink — Gform SC Rp115.000 / HC Rp135.000 (Shopee SC Rp135.000 / HC Rp165.000): Book + Bookmark + Hidden Freebies"
          },
          {
                "id": "iyen-2",
                "name": "Paket Iyen 2 (Cover Kenjiro)",
                "price": 115000,
                "regularPrice": 135000,
                "image": "assets/books-preorder/a-season-called-us-paket-iyen-2.jpg",
                "desc": "Cover Kenjiro & Bookmark Biru — Gform SC Rp115.000 / HC Rp135.000 (Shopee SC Rp135.000 / HC Rp165.000): Book + Bookmark + Hidden Freebies"
          },
          {
                "id": "janitra-1",
                "name": "Paket Janitra 1 (Cover Elisia)",
                "price": 125000,
                "regularPrice": 150000,
                "image": "assets/books-preorder/a-season-called-us-paket-janitra-1.jpg",
                "desc": "Cover Elisia & Bookmark Pink — Gform SC Rp125.000 / HC Rp145.000 (Shopee SC Rp150.000 / HC Rp175.000): Book + Bookmark + Sticker Set + 2 Photocard Glitter + Photoprint"
          },
          {
                "id": "janitra-2",
                "name": "Paket Janitra 2 (Cover Kenjiro)",
                "price": 125000,
                "regularPrice": 150000,
                "image": "assets/books-preorder/a-season-called-us-paket-janitra-2.jpg",
                "desc": "Cover Kenjiro & Bookmark Biru — Gform SC Rp125.000 / HC Rp145.000 (Shopee SC Rp150.000 / HC Rp175.000): Book + Bookmark + Sticker Set + 2 Photocard Glitter + Photoprint"
          },
          {
                "id": "kenjiro-1",
                "name": "Paket Kenjiro 1 (Cover Elisia)",
                "price": 145000,
                "regularPrice": 175000,
                "image": "assets/books-preorder/a-season-called-us-paket-kenjiro-1.jpg",
                "desc": "Cover Elisia & Bookmark Pink — Gform SC Rp145.000 / HC Rp165.000 (Shopee SC Rp175.000 / HC Rp200.000): Book + Bookmark + 2 Keyring Acrylic + Sticker Set + 2 Photocard Glitter + Photoprint"
          },
          {
                "id": "kenjiro-2",
                "name": "Paket Kenjiro 2 (Cover Kenjiro)",
                "price": 145000,
                "regularPrice": 175000,
                "image": "assets/books-preorder/a-season-called-us-paket-kenjiro-2.jpg",
                "desc": "Cover Kenjiro & Bookmark Biru — Gform SC Rp145.000 / HC Rp165.000 (Shopee SC Rp175.000 / HC Rp200.000): Book + Bookmark + 2 Keyring Acrylic + Sticker Set + 2 Photocard Glitter + Photoprint"
          },
          {
                "id": "elisia-1",
                "name": "Paket Elisia 1 (Cover Elisia)",
                "price": 165000,
                "regularPrice": 200000,
                "image": "assets/books-preorder/a-season-called-us-paket-elisia-1.jpg",
                "desc": "Cover Elisia & Bookmark Pink — Gform SC Rp165.000 / HC Rp185.000 (Shopee SC Rp200.000 / HC Rp225.000): Book + Bookmark + 2 Keyring Acrylic + Sticker Set + 2 Photocard Glitter + Photoprint + Embroidery Bracelet"
          },
          {
                "id": "elisia-2",
                "name": "Paket Elisia 2 (Cover Kenjiro)",
                "price": 165000,
                "regularPrice": 200000,
                "image": "assets/books-preorder/a-season-called-us-paket-elisia-2.jpg",
                "desc": "Cover Kenjiro & Bookmark Biru — Gform SC Rp165.000 / HC Rp185.000 (Shopee SC Rp200.000 / HC Rp225.000): Book + Bookmark + 2 Keyring Acrylic + Sticker Set + 2 Photocard Glitter + Photoprint + Embroidery Bracelet"
          },
          {
                "id": "kenitra-1",
                "name": "Paket Kenitra 1 (Cover Elisia)",
                "price": 180000,
                "regularPrice": 225000,
                "image": "assets/books-preorder/a-season-called-us-paket-kenitra-1.jpg",
                "desc": "Cover Elisia & Bookmark Pink — Gform SC Rp180.000 / HC Rp200.000 (Shopee SC Rp225.000 / HC Rp250.000): Book + Bookmark + 2 Keyring Acrylic + Sticker Set + 2 Photocard Glitter + Photoprint + Hairband + Embroidery Bracelet"
          },
          {
                "id": "kenitra-2",
                "name": "Paket Kenitra 2 (Cover Kenjiro)",
                "price": 180000,
                "regularPrice": 225000,
                "image": "assets/books-preorder/a-season-called-us-paket-kenitra-2.jpg",
                "desc": "Cover Kenjiro & Bookmark Biru — Gform SC Rp180.000 / HC Rp200.000 (Shopee SC Rp225.000 / HC Rp250.000): Book + Bookmark + 2 Keyring Acrylic + Sticker Set + 2 Photocard Glitter + Photoprint + Hairband + Embroidery Bracelet"
          }
    ],
    description: "Novel romansa karya Seladabulan terbitan Rici Books yang menampilkan kisah Kenjiro dan Elisia, hadir dalam dua desain sampul eksklusif (Cover Elisia & Cover Kenjiro) beserta pilihan paket merchandise lengkap."
  },
  {
    id: 625, title: "For Your Attention", author: "Naila Rahmadina (Kakaksoera)",
    category: "Novel", subcategory: "Romansa & Kehidupan",
    publisher: "Tekad", year: 2026, isbn: "978-623-896-114-6", pages: 320,
    price: 141700, discountPrice: 109000, stock: 0, soldCount: 310, addedDate: "2026-12-07",
    image: "assets/books-preorder/cover-depan-for-your-attention.jpg", isFeatured: true, isRecommended: true, isBestSeller: false, isNewArrival: true, isPromo: true, isPreOrder: true,
    poEstimate: "Pre-Order: 02 Desember 2026",
    poBonus: "Gratis Ongkir, Bookmark, Extra Chapter Digital & TTD Penulis",
    poQuota: 95,
    poPackages: [
          {
                "id": "paket-enthed",
                "name": "Paket Enthed (Softcover)",
                "price": 109000,
                "regularPrice": 141700,
                "image": "assets/books-preorder/for-your-attention-paket-enthed.jpg",
                "desc": "Novel Softcover + Bookmark + Photostrip + Sticker Kisscut + Extra Chapter (Digital) + Kipas Tangan Lily + Gratis Ongkir & TTD Penulis"
          },
          {
                "id": "paket-lily",
                "name": "Paket Lily (Softcover)",
                "price": 140500,
                "regularPrice": 182650,
                "image": "assets/books-preorder/for-your-attention-paket-lily.jpg",
                "desc": "Novel Softcover + Bookmark + Photostrip + Sticker Kisscut + Extra Chapter (Digital) + Kipas Tangan Lily + Keychain Chibi (Random 1/2) + Jepitan Bintang + Gratis Ongkir & TTD"
          },
          {
                "id": "paket-attention",
                "name": "Paket Attention (Khusus TekadStore)",
                "price": 198700,
                "regularPrice": 258310,
                "image": "assets/books-preorder/for-your-attention-paket-attention.jpg",
                "desc": "Novel Softcover + Bookmark + Photostrip + Sticker Kisscut + Extra Chapter (Digital) + Kipas Tangan Lily + Keychain Chibi + Jepitan Bintang + T-Shirt Lily + Gratis Ongkir & TTD"
          }
    ],
    description: "Setelah hubungan empat tahunnya bersama Gaharvian berakhir, Sherena berusaha menata ulang hidupnya bersama Alfakar yang selalu menemani—sebelum kembalinya Gaharvian memaksanya memilih antara masa lalu atau lembaran baru."
  },
  {
    id: 626, title: "From Heir to Juki", author: "Azni Nurhapipa",
    category: "Novel", subcategory: "Adaptasi Wattpad & Fiksi Populer",
    publisher: "Tekad", year: 2026, isbn: "978-623-896-142-9", pages: 316,
    price: 141700, discountPrice: 109000, stock: 0, soldCount: 295, addedDate: "2026-12-07",
    image: "assets/books-preorder/cover-depan-juki.jpg", isFeatured: true, isRecommended: true, isBestSeller: false, isNewArrival: true, isPromo: true, isPreOrder: true,
    poEstimate: "Pre-Order: 10 Desember 2026",
    poBonus: "SC Doublecover, Bookmark Jasa Juki, Xtra Chapter Digital & TTD Penulis",
    poQuota: 90,
    poPackages: [
          {
                "id": "paket-jukik",
                "name": "Paket Jukik (SC Doublecover)",
                "price": 109000,
                "regularPrice": 141700,
                "image": "assets/books-preorder/juki-paket-jukik.jpg",
                "desc": "Novel SC Doublecover + Bookmark Jasa Juki + Sticker FesnuQ + (Permen) aYpon kupi + Xtra Chapter Digital + Gratis Ongkir & TTD Penulis"
          },
          {
                "id": "paket-amara",
                "name": "Paket Amara (SC Doublecover)",
                "price": 139000,
                "regularPrice": 180700,
                "image": "assets/books-preorder/juki-paket-amara.jpg",
                "desc": "Novel SC Doublecover + Bookmark Jasa Juki + Keychain aYpon kupi + (Permen) aYpon kupi + Sticker FesnuQ + Perfyum anti Kecut + Xtra Chapter Digital + Gratis Ongkir & TTD"
          },
          {
                "id": "paket-financial-freedom",
                "name": "Paket Financial Freedom (TekadStore)",
                "price": 199000,
                "regularPrice": 258700,
                "image": "assets/books-preorder/juki-paket-financial-freedom.jpg",
                "desc": "Novel SC Doublecover + Bookmark + Keychain aYpon kupi + (Permen) aYpon kupi + Sticker FesnuQ + Perfyum anti Kecut + Pouch Kopling + Topi Kuproy + Xtra Chapter Digital + Gratis Ongkir & TTD"
          }
    ],
    description: "Novel komedi romantis karya Azni Nurhapipa terbitan Tekad berformat Soft Cover Doublecover tentang kehidupan seorang pewaris yang beririsan dengan lika-liku jasa Juki, hadir bersama merchandise jenaka khas seri Juki."
  },
  {
    id: 627, title: "Kneel or Woo Me?", author: "Faradita",
    category: "Novel", subcategory: "Romansa & Kehidupan",
    publisher: "Penerbit Lovrinz", year: 2026, isbn: "978-623-892-318-1", pages: 380,
    price: 249000, discountPrice: null, stock: 0, soldCount: 330, addedDate: "2026-12-07",
    image: "assets/books-preorder/cover-depan-kneel-or-woo-me.jpg", isFeatured: true, isRecommended: true, isBestSeller: false, isNewArrival: true, isPromo: false, isPreOrder: true,
    poEstimate: "Open Pre-Order: 5 – 12 Desember 2026",
    poBonus: "Tersedia Pilihan Soft Cover & Special Edition Printed Edges",
    poQuota: 100,
    poPackages: [
          {
                "id": "paket-soft-cover",
                "name": "Paket Soft Cover",
                "price": 249000,
                "regularPrice": 249000,
                "image": "assets/books-preorder/cover-depan-kneel-or-woo-me-soft-cover.jpg",
                "desc": "Novel Soft Cover + Bookmark resmi (mendukung Split Pay: DP Rp199.000 + Pelunasan Rp50.000)"
          },
          {
                "id": "paket-special-edition",
                "name": "Paket Special Edition (Hardcover)",
                "price": 349000,
                "regularPrice": 349000,
                "image": "assets/books-preorder/kneel-or-woo-me-special-edition.jpg",
                "desc": "Hardcover + Skiblat Depan & Belakang + Printed Edges + 7 Ilustrasi Berwarna + Bookmark + 2 Photocard Chara + Stone Bracelet + Sticker Pack (Split Pay: DP Rp299.000 + Pelunasan Rp50.000)"
          }
    ],
    description: "Serranina Serayu dari keluarga Artamaja mendadak diteror pembunuh berantai hingga harus dijaga pengawal baru bernama Adam yang keras kepala—memicu perebutan kendali penuh ketegangan antara nyawa dan perasaan."
  },
  {
    id: 628, title: "All The Things I Love About You", author: "Visya Nabila (@sacacicublooms)",
    category: "Novel", subcategory: "Romansa & Musik",
    publisher: "Romancious", year: 2026, isbn: "978-623-310-440-2", pages: 308,
    price: 143500, discountPrice: 102500, stock: 0, soldCount: 305, addedDate: "2026-12-07",
    image: "assets/books-preorder/cover-depan-the-things-i-love-about-you.jpg", poGalleryImage: "assets/books-preorder/cover-paling-belakang.jpg", poGalleryCaption: "Sampul Belakang & Blurb Sinopsis Resmi", isFeatured: true, isRecommended: true, isBestSeller: false, isNewArrival: true, isPromo: true, isPreOrder: true,
    poEstimate: "Pre-Order: 8 Desember 2026 • 17.00 WIB",
    poBonus: "TTD Penulis, Postcard, Rekaman Suara Kevin & Surat Rahasia Digital",
    poQuota: 85,
    poPackages: [
          {
                "id": "paket-green-flag",
                "name": "Paket Green Flag",
                "price": 102500,
                "regularPrice": 143500,
                "image": "assets/books-preorder/the-things-i-love-about-you-paket-green-flag.jpg",
                "desc": "Novel \"All The Things I Love About You\" + TTD Penulis + Bookmark + Postcard + Wallpaper HP (Digital) + Surat Rahasia (Digital) + Rekaman Suara Kevin (Digital) + Voucher Discount & Subsidi Ongkir"
          },
          {
                "id": "paket-london",
                "name": "Paket London",
                "price": 147500,
                "regularPrice": 206500,
                "image": "assets/books-preorder/the-things-i-love-about-you-paket-london.jpg",
                "desc": "Novel \"All The Things I Love About You\" + TTD Penulis + Bookmark + Postcard + Pick Gitar + Keychain + Wallpaper HP, Surat Rahasia & Rekaman Suara Kevin (Digital) + Voucher Discount & Subsidi Ongkir"
          }
    ],
    description: "Saat kembali ke Indonesia, Ivy tak sengaja bertemu lagi dengan Kevin—mantan terindah yang dulu mewarnai masa SMA-nya namun terpaksa ia putuskan di malam prom night—menguak kembali kenangan musik dan rahasia di antara keduanya."
  },
  {
    id: 629, title: "Ekonomi Pembangunan", author: "Khairina Tambunan, S.E., M.E.I",
    category: "Bisnis & Ekonomi", subcategory: "Ekonomi Politik",
    publisher: "FEBI UINSU Press", year: 2022, isbn: "978-623-6958-14-8", pages: 230,
    price: 92000, discountPrice: null, stock: 20, soldCount: 860, addedDate: "2026-12-07",
    image: "assets/books-5/ekonomi-pembangunan.jpg", isFeatured: false, isRecommended: true, isBestSeller: false, isNewArrival: true, isPromo: false, isPreOrder: false,
    description: "Buku ajar karya Khairina Tambunan terbitan FEBI UINSU Press yang mengulas teori pertumbuhan ekonomi, strategi pembangunan daerah, investasi, dan pemerataan kesejahteraan."
  },
  {
    id: 630, title: "Buku Ajar Hukum Diplomatik", author: "R. Karlina Lubis",
    category: "Politik & Sosial", subcategory: "Refleksi Kebangsaan",
    publisher: "Penerbit Mandiri", year: 2023, isbn: "978-623-891-502-6", pages: 210,
    price: 88000, discountPrice: null, stock: 18, soldCount: 740, addedDate: "2026-12-07",
    image: "assets/books-5/hukum-diplomatik.jpg", isFeatured: false, isRecommended: true, isBestSeller: false, isNewArrival: true, isPromo: false, isPreOrder: false,
    description: "Buku ajar hukum internasional yang menguraikan asas hukum diplomatik, fungsi perwakilan negara, hak kekebalan serta keistimewaan diplomatik, dan tata hubungan antarnegara."
  },
  {
    id: 631, title: "Islam, Politik dan Perubahan Sosial", author: "Khoirul Faizin",
    category: "Politik & Sosial", subcategory: "Filsafat Sosial",
    publisher: "PT Penerbit Qriset Indonesia", year: 2023, isbn: "978-623-892-118-8", pages: 248,
    price: 95000, discountPrice: null, stock: 19, soldCount: 910, addedDate: "2026-12-07",
    image: "assets/books-5/islam-politik-dan-perubahan-sosial.jpg", isFeatured: false, isRecommended: true, isBestSeller: false, isNewArrival: true, isPromo: false, isPreOrder: false,
    description: "Kajian karya Khoirul Faizin mengenai relasi nilai keislaman, dinamika politik modern, serta peran pemikiran keagamaan dalam mendorong transformasi sosial masyarakat."
  },
  {
    id: 632, title: "Kekuasaan Politik: Perkembangan Konsep, Analisis dan Kritik", author: "Efriza",
    category: "Politik & Sosial", subcategory: "Filsafat Sosial",
    publisher: "Pustaka Pelajar", year: 2021, isbn: "978-602-229-914-1", pages: 340,
    price: 112000, discountPrice: null, stock: 22, soldCount: 1190, addedDate: "2026-12-07",
    image: "assets/books-5/kekuasaan-politik.jpg", isFeatured: false, isRecommended: true, isBestSeller: false, isNewArrival: true, isPromo: false, isPreOrder: false,
    description: "Analisis komprehensif karya Efriza mengenai perkembangan konsep kekuasaan politik, struktur kewenangan, dinamika demokrasi, serta kritik atas praktik kekuasaan."
  },
  {
    id: 633, title: "Kesejahteraan Sosial dan Pembangunan", author: "Suprapto Estede, Nurlaila Hanum, Apriyanto, dkk.",
    category: "Politik & Sosial", subcategory: "Ekonomi Politik",
    publisher: "Pustaka Inspirasi Minang", year: 2023, isbn: "978-623-890-412-9", pages: 224,
    price: 90000, discountPrice: null, stock: 17, soldCount: 780, addedDate: "2026-12-07",
    image: "assets/books-5/kesejahteraan-sosial-dan-pembangunan.jpg", isFeatured: false, isRecommended: true, isBestSeller: false, isNewArrival: true, isPromo: false, isPreOrder: false,
    description: "Kumpulan tulisan akademisi mengenai konsep pembangunan sosial, pemberdayaan masyarakat, kebijakan perlindungan sosial, serta strategi peningkatan taraf hidup."
  },
  {
    id: 634, title: "Pengantar Ekonomi Pembangunan: Masalah, Strategi, dan Kebijakan", author: "Prof. Dr. Drs. Zulgani, M.P",
    category: "Bisnis & Ekonomi", subcategory: "Ekonomi Politik",
    publisher: "Bintang Semesta Media", year: 2023, isbn: "978-623-190-241-5", pages: 268,
    price: 98000, discountPrice: null, stock: 21, soldCount: 950, addedDate: "2026-12-07",
    image: "assets/books-5/pengantar-ekonomi-pembangunan.jpg", isFeatured: false, isRecommended: true, isBestSeller: false, isNewArrival: true, isPromo: false, isPreOrder: false,
    description: "Referensi kuliah ekonomi pembangunan karya Prof. Zulgani yang membahas persoalan kemiskinan, pengangguran, perencanaan investasi, dan kebijakan ekonomi makro negara berkembang."
  },
  {
    id: 635, title: "Peta Jalan Indonesia Emas 2045: Membangun Masa Depan Indonesia, Mulai Hari Ini", author: "KADIN Indonesia",
    category: "Politik & Sosial", subcategory: "Refleksi Kebangsaan",
    publisher: "KADIN Indonesia", year: 2023, isbn: "978-623-998-401-4", pages: 296,
    price: 125000, discountPrice: null, stock: 24, soldCount: 1520, addedDate: "2026-12-07",
    image: "assets/books-5/peta-jalan-indonesia-emas-2045.jpg", isFeatured: false, isRecommended: true, isBestSeller: false, isNewArrival: true, isPromo: false, isPreOrder: false,
    description: "Dokumen visi strategis KADIN Indonesia menuju 2045 melalui empat pilar utama: resiliensi, kemakmuran, inklusivitas, dan keberlanjutan guna membawa Indonesia keluar dari middle-income trap."
  },
  {
    id: 636, title: "Politik dan Kebijakan Publik", author: "Dr. Amir Muhiddin, M.Si., Rudi Hardi, S.Sos., M.Si. & Dr. Syamsidah, M.Pd.",
    category: "Politik & Sosial", subcategory: "Refleksi Kebangsaan",
    publisher: "Deepublish", year: 2022, isbn: "978-623-02-5418-5", pages: 218,
    price: 89000, discountPrice: null, stock: 20, soldCount: 890, addedDate: "2026-12-07",
    image: "assets/books-5/politik-dan-kebijakan-publik.jpg", isFeatured: false, isRecommended: true, isBestSeller: false, isNewArrival: true, isPromo: false, isPreOrder: false,
    description: "Buku referensi ilmu sosial dan pemerintahan yang menelaah interaksi aktor politik dalam proses perumusan, implementasi, serta evaluasi kebijakan publik di Indonesia."
  },
  {
    id: 637, title: "Politik Hijau: Kritik terhadap Politik Kekuasaan menuju Politik Berwawasan Lingkungan dan Keadilan", author: "Nicholas Low & Brendan Gleeson",
    category: "Politik & Sosial", subcategory: "Filsafat Sosial",
    publisher: "Nusa Media", year: 2021, isbn: "978-602-8812-34-4", pages: 360,
    price: 118000, discountPrice: 100300, stock: 18, soldCount: 1240, addedDate: "2026-12-07",
    image: "assets/books-5/politik-hijau.jpg", isFeatured: false, isRecommended: true, isBestSeller: false, isNewArrival: true, isPromo: true, isPreOrder: false,
    description: "Kritik tajam terhadap sistem politik konvensional dan kapitalisme, menawarkan manifesto keadilan sosial, kelestarian ekologi, dan tata kelola bumi yang berkelanjutan."
  },
  {
    id: 638, title: "Politik Identitas: Kesaktian dan Kekuasaan", author: "Otto Sukatno CR.",
    category: "Politik & Sosial", subcategory: "Filsafat Sosial",
    publisher: "Pustaka Pelajar", year: 2021, isbn: "978-602-229-785-7", pages: 320,
    price: 105000, discountPrice: null, stock: 16, soldCount: 870, addedDate: "2026-12-07",
    image: "assets/books-5/politik-identitas-kesaktian-dan-kekuasaan.jpg", isFeatured: false, isRecommended: true, isBestSeller: false, isNewArrival: true, isPromo: false, isPreOrder: false,
    description: "Menelisik fenomena saktisme, rumbai-rumbai kekuasaan, benda ritual, serta pusaka kesaktian dalam konstruksi kepemimpinan dan otoritas tradisional Nusantara."
  },
  {
    id: 639, title: "Politik Kebijakan Sosial", author: "Dr. M. Iqbal Latief, M.Si.",
    category: "Politik & Sosial", subcategory: "Ekonomi Politik",
    publisher: "Diva Pustaka", year: 2023, isbn: "978-623-891-812-6", pages: 236,
    price: 94000, discountPrice: null, stock: 19, soldCount: 810, addedDate: "2026-12-07",
    image: "assets/books-5/politik-kebijakan-sosial.jpg", isFeatured: false, isRecommended: true, isBestSeller: false, isNewArrival: true, isPromo: false, isPreOrder: false,
    description: "Kajian sosiologi-politik mengenai pertautan keputusan politik negara dengan perumusan kebijakan jaminan sosial, penanggulangan ketimpangan, dan keadilan warga."
  },
  {
    id: 640, title: "Politik, Partai Politik, & Perempuan: Frontstage and Backstage Sebuah Catatan", author: "Imron Wasi, S.Sos.",
    category: "Politik & Sosial", subcategory: "Refleksi Kebangsaan",
    publisher: "Penerbit Mandiri", year: 2023, isbn: "978-623-892-215-4", pages: 212,
    price: 87000, discountPrice: null, stock: 18, soldCount: 790, addedDate: "2026-12-07",
    image: "assets/books-5/politik-partai-politik-&-perempuan.jpg", isFeatured: false, isRecommended: true, isBestSeller: false, isNewArrival: true, isPromo: false, isPreOrder: false,
    description: "Catatan reflektif mengenai dinamika kelembagaan partai politik di panggung depan maupun belakang layar serta peran dan keterwakilan perempuan dalam demokrasi."
  },
  {
    id: 641, title: "Transformasi Sosial-Politik Ala Gen Z", author: "Muhammad Nafis, S.H., M.H.",
    category: "Politik & Sosial", subcategory: "Refleksi Kebangsaan",
    publisher: "Deepublish", year: 2024, isbn: "978-623-02-7941-6", pages: 220,
    price: 92000, discountPrice: null, stock: 25, soldCount: 1380, addedDate: "2026-12-07",
    image: "assets/books-5/transformasi-sosial-politik-ala-gen-z.jpg", isFeatured: false, isRecommended: true, isBestSeller: false, isNewArrival: true, isPromo: false, isPreOrder: false,
    description: "Mengulas peran strategis, kesadaran kritis, serta tantangan Generasi Z dalam mendorong perubahan sosial-politik di tengah arus digitalisasi dan ruang publik modern."
  },
  {
    id: 642, title: "Civil Religion: Dimensi Sosial Politik Islam", author: "Jeffrie Geovanie",
    category: "Politik & Sosial", subcategory: "Filsafat Sosial",
    publisher: "Gramedia Pustaka Utama", year: 2013, isbn: "978-979-22-9412-5", pages: 344,
    price: 110000, discountPrice: null, stock: 18, soldCount: 1120, addedDate: "2026-12-07",
    image: "assets/books-5/civil-religion.jpg", isFeatured: false, isRecommended: true, isBestSeller: false, isNewArrival: true, isPromo: false, isPreOrder: false,
    description: "Membahas diskursus agama sipil (civil religion) dalam kerangka sosiologis dan politik Islam serta kontribusinya bagi kehidupan berbangsa yang majemuk."
  },
  {
    id: 643, title: "Dasar-Dasar Fotografi", author: "Feri Ferdinan Alamsyah",
    category: "Seni & Kreativitas", subcategory: "Fotografi",
    publisher: "Universitas Pakuan Press", year: 2024, isbn: "978-623-851-104-2", pages: 210,
    price: 92000, discountPrice: null, stock: 22, soldCount: 980, addedDate: "2026-12-07",
    image: "assets/books-5/dasar-dasar-fotografi.jpg", isFeatured: false, isRecommended: true, isBestSeller: false, isNewArrival: true, isPromo: false, isPreOrder: false,
    description: "Mengupas konsep fundamental fotografi mulai dari sejarah, anatomi kamera, segitiga eksposur, komposisi visual, hingga teknik pencahayaan."
  },
  {
    id: 644, title: "Etika Politik", author: "Ahirul Habib Padilah, Dr. Erdi & H. Dadi Sunarya Usfa Yursa",
    category: "Politik & Sosial", subcategory: "Filsafat Sosial",
    publisher: "Deepublish", year: 2023, isbn: "978-623-02-6482-5", pages: 204,
    price: 89000, discountPrice: null, stock: 20, soldCount: 840, addedDate: "2026-12-07",
    image: "assets/books-5/etika-politik.jpg", isFeatured: false, isRecommended: true, isBestSeller: false, isNewArrival: true, isPromo: false, isPreOrder: false,
    description: "Kajian akademis tentang nilai moral, prinsip etis, tanggung jawab kekuasaan, serta integritas dalam penyelenggaraan pemerintahan negara."
  },
  {
    id: 645, title: "Film Lighting: The Ultimate Guide for Filmmakers", author: "StudioBinder",
    category: "Seni & Kreativitas", subcategory: "Fotografi",
    publisher: "StudioBinder Press", year: 2023, isbn: "978-1-95821-014-7", pages: 240,
    price: 175000, discountPrice: null, stock: 15, soldCount: 790, addedDate: "2026-12-07",
    image: "assets/books-5/film-lighting.jpg", isFeatured: false, isRecommended: true, isBestSeller: false, isNewArrival: true, isPromo: false, isPreOrder: false,
    description: "Panduan lengkap tata cahaya sinematografi bagi pembuat film: rasio pencahayaan, karakter lampu, skema tiga titik cahaya, dan mood visual adegan."
  },
  {
    id: 646, title: "Gerakan Sosial dan Politik: Prospek Demokrasi dalam Kontemporer Global", author: "Nuke Faridha Wardhani, Airlangga Pribadi Kusman, dkk.",
    category: "Politik & Sosial", subcategory: "Refleksi Kebangsaan",
    publisher: "Airlangga University Press", year: 2026, isbn: "978-602-473-991-2", pages: 264,
    price: 108000, discountPrice: null, stock: 18, soldCount: 640, addedDate: "2026-12-07",
    image: "assets/books-5/gerakan-sosial-dan-politik.jpg", isFeatured: false, isRecommended: true, isBestSeller: false, isNewArrival: true, isPromo: false, isPreOrder: false,
    description: "Menyoroti dinamika gerakan sosial sipil, mobilisasi warga di era digital, serta dampaknya terhadap prospek demokrasi kontemporer global."
  },
  {
    id: 647, title: "Mengenal Sistem Politik Indonesia: Suatu Pengantar Teori dan Praktik", author: "Alfath Bagus Panuntun El Nur Indonesia, A. Sudiana Sasmita & Haryanto",
    category: "Politik & Sosial", subcategory: "Refleksi Kebangsaan",
    publisher: "Gadjah Mada University Press", year: 2025, isbn: "978-623-359-412-6", pages: 276,
    price: 105000, discountPrice: null, stock: 23, soldCount: 930, addedDate: "2026-12-07",
    image: "assets/books-5/mengenal-sistem-politik-indonesia.jpg", isFeatured: false, isRecommended: true, isBestSeller: false, isNewArrival: true, isPromo: false, isPreOrder: false,
    description: "Pengantar komprehensif mengenai struktur kelembagaan negara, proses politik, pemilu, serta dinamika praktik demokrasi di Indonesia dari masa ke masa."
  },
  {
    id: 648, title: "Partai Politik: Dinamika dan Problematik Pelembagaan di Indonesia", author: "Prof. Dr. Lili Romli, M.Si.",
    category: "Politik & Sosial", subcategory: "Refleksi Kebangsaan",
    publisher: "Intrans Publishing", year: 2022, isbn: "978-623-6709-41-2", pages: 290,
    price: 102000, discountPrice: null, stock: 19, soldCount: 870, addedDate: "2026-12-07",
    image: "assets/books-5/partai-politik.jpg", isFeatured: false, isRecommended: true, isBestSeller: false, isNewArrival: true, isPromo: false, isPreOrder: false,
    description: "Mengupas problematika pelembagaan partai politik di Indonesia era reformasi, mulai dari ideologi, kaderisasi kepemimpinan, hingga konflik internal."
  },
  {
    id: 649, title: "Pengantar Sinematografi", author: "Mei Prabowo, M.Kom.",
    category: "Seni & Kreativitas", subcategory: "Kreativitas Berkarya",
    publisher: "The Mahfud Ridwan Institute", year: 2022, isbn: "978-623-982-119-4", pages: 196,
    price: 88000, discountPrice: null, stock: 20, soldCount: 810, addedDate: "2026-12-07",
    image: "assets/books-5/pengantar-sinematografi.jpg", isFeatured: false, isRecommended: true, isBestSeller: false, isNewArrival: true, isPromo: false, isPreOrder: false,
    description: "Referensi dasar produksi film yang membahas bahasa kamera, komposisi framing, pergerakan lensa, kontinuitas adegan, dan tata gambar sinematik."
  },
  {
    id: 650, title: "Pengantar Sosiologi Politik (Edisi Revisi)", author: "Prof. Dr. Damsar",
    category: "Politik & Sosial", subcategory: "Filsafat Sosial",
    publisher: "Kencana", year: 2021, isbn: "978-602-7985-98-8", pages: 312,
    price: 109000, discountPrice: null, stock: 24, soldCount: 1450, addedDate: "2026-12-07",
    image: "assets/books-5/pengantar-sosiologi-politik.jpg", isFeatured: false, isRecommended: true, isBestSeller: false, isNewArrival: true, isPromo: false, isPreOrder: false,
    description: "Buku teks sosiologi politik karya Prof. Damsar yang mengulas konsep kekuasaan, sosialisasi politik, partisipasi warga, stratifikasi sosial, hingga komunikasi politik."
  },
  {
    id: 651, title: "Pilih untuk Pulih", author: "Sepiahara",
    category: "Pengembangan Diri", subcategory: "Refleksi & Spiritualitas",
    publisher: "Penerbit Mandiri", year: 2024, isbn: "978-623-894-110-4", pages: 228,
    price: 89000, discountPrice: null, stock: 26, soldCount: 1620, addedDate: "2026-12-07",
    image: "assets/books-5/pilih-untuk-pulih.jpg", isFeatured: false, isRecommended: true, isBestSeller: false, isNewArrival: true, isPromo: false, isPreOrder: false,
    description: "Memoar reflektif tentang menghadapi ujian berat kehidupan—mulai dari badai rumah tangga hingga hidup di perantauan—dan memilih keberanian untuk pulih serta bangkit kembali."
  },
  {
    id: 652, title: "Politik, Ekonomi, Sosial, Budaya", author: "Dr. Salman Nasution, S.E.I., M.A. & Dr. Datuk Imam Marzuki, M.A.",
    category: "Politik & Sosial", subcategory: "Ekonomi Politik",
    publisher: "UMSU Press", year: 2022, isbn: "978-623-6888-71-1", pages: 240,
    price: 94000, discountPrice: null, stock: 17, soldCount: 720, addedDate: "2026-12-07",
    image: "assets/books-5/politik-ekonomi-sosial-budaya.jpg", isFeatured: false, isRecommended: true, isBestSeller: false, isNewArrival: true, isPromo: false, isPreOrder: false,
    description: "Kumpulan esai kritis terbitan UMSU Press yang membedah persinggungan antara kebijakan politik, ekonomi syariah, dinamika sosial, dan budaya di Indonesia."
  },
  {
    id: 653, title: "Politik Sistem Jaminan Sosial: Menciptakan Rasa Aman dalam Ekonomi Pasar", author: "Dinna Wisnu, Ph.D.",
    category: "Politik & Sosial", subcategory: "Ekonomi Politik",
    publisher: "Gramedia Pustaka Utama", year: 2012, isbn: "978-979-22-8671-7", pages: 336,
    price: 115000, discountPrice: null, stock: 16, soldCount: 1080, addedDate: "2026-12-07",
    image: "assets/books-5/politik-sistem-jaminan-sosial.jpg", isFeatured: false, isRecommended: true, isBestSeller: false, isNewArrival: true, isPromo: false, isPreOrder: false,
    description: "Kajian mendalam proses politik di balik reformasi sistem jaminan sosial Indonesia serta tarik-menarik kepentingan negara, pekerja, dan ekonomi pasar."
  },
  {
    id: 654, title: "Prinsip Dasar Desain dan Komunikasi (Desain Komunikasi Visual)", author: "Tim Penulis Liniswara",
    category: "Seni & Kreativitas", subcategory: "Desain Grafis",
    publisher: "Liniswara", year: 2023, isbn: "978-623-891-904-8", pages: 252,
    price: 96000, discountPrice: null, stock: 25, soldCount: 1140, addedDate: "2026-12-07",
    image: "assets/books-5/prinsip-dasar-desain-dan-komunikasi.jpg", isFeatured: false, isRecommended: true, isBestSeller: false, isNewArrival: true, isPromo: false, isPreOrder: false,
    description: "Referensi Desain Komunikasi Visual Kurikulum Merdeka mengenai elemen grafis, warna, tata letak, tipografi, dan strategi komunikasi visual yang efektif."
  },
  {
    id: 655, title: "Percakapan Huruf: Prinsip Tipografi Desain", author: "Koskow",
    category: "Seni & Kreativitas", subcategory: "Desain Grafis",
    publisher: "Gramedia Pustaka Utama", year: 2020, isbn: "978-602-06-4120-1", pages: 224,
    price: 112000, discountPrice: 95200, stock: 21, soldCount: 1590, addedDate: "2026-12-07",
    image: "assets/books-5/prinsip-tipografi-desain.jpg", isFeatured: false, isRecommended: true, isBestSeller: false, isNewArrival: true, isPromo: true, isPreOrder: false,
    description: "Membahas tipografi dan anatomi huruf dari sudut pandang praktis sekaligus reflektif: bagaimana huruf berperan membangun hierarki tata letak dan rasa desain."
  },
  {
    id: 656, title: "Algoritma & Struktur Data", author: "Setiawansyah, Damayanti, Agus Wantoro, Saniati & Yuri Rahmanto",
    category: "Sains & Teknologi", subcategory: "Pemrograman & AI",
    publisher: "Universitas Teknokrat Indonesia Press", year: 2023, isbn: "978-623-990-140-0", pages: 212,
    price: 94000, discountPrice: null, stock: 22, soldCount: 890, addedDate: "2026-12-07",
    image: "assets/books-5/algoritma-&-strukstur-data.jpg", isFeatured: false, isRecommended: true, isBestSeller: false, isNewArrival: true, isPromo: false, isPreOrder: false,
    description: "Buku ajar ilmu komputer terbitan Universitas Teknokrat Indonesia Press yang membahas perancangan algoritma, array, linked list, stack, queue, tree, dan pengorganisasian data secara efisien."
  },
  {
    id: 657, title: "Biologi Sel & Molekuler", author: "Hebert Adrianto",
    category: "Sains & Teknologi", subcategory: "Sains Populer",
    publisher: "Deepublish", year: 2022, isbn: "978-623-02-4812-2", pages: 268,
    price: 105000, discountPrice: null, stock: 19, soldCount: 760, addedDate: "2026-12-07",
    image: "assets/books-5/Biologi-Sel-&-Molekuler-Dasar.jpg", isFeatured: false, isRecommended: true, isBestSeller: false, isNewArrival: true, isPromo: false, isPreOrder: false,
    description: "Buku ajar biologi dan kedokteran karya Hebert Adrianto mengenai organisasi kehidupan, struktur sel, membran plasma, pembelahan sel, replikasi DNA, sintesis protein, hingga teknologi biomolekul."
  },
  {
    id: 658, title: "Di Buku Ini Ada Ceritaku yang Berharga", author: "Vanga Creative",
    category: "Pengembangan Diri", subcategory: "Refleksi & Kutipan",
    publisher: "Penerbit Mandiri", year: 2024, isbn: "978-623-894-212-5", pages: 192,
    price: 84000, discountPrice: null, stock: 24, soldCount: 920, addedDate: "2026-12-07",
    image: "assets/books-5/di-buku-ini-ada-ceritaku-yang-berharga.jpg", isFeatured: false, isRecommended: true, isBestSeller: false, isNewArrival: true, isPromo: false, isPreOrder: false,
    description: "Buku catatan reflektif dan prosa singkat bertema merawat kenangan, merayakan perjalanan diri yang bertumbuh, serta menemukan arti berharga di setiap halaman hidup."
  },
  {
    id: 659, title: "Fisika Kuantum: Sejarah dan Kisah Inspiratif Para Tokohnya", author: "Okky Fajar Tri Maryana & Yuant Tiandho",
    category: "Sains & Teknologi", subcategory: "Astronomi & Fisika",
    publisher: "Yrama Widya", year: 2021, isbn: "978-623-205-512-4", pages: 236,
    price: 96000, discountPrice: null, stock: 20, soldCount: 1120, addedDate: "2026-12-07",
    image: "assets/books-5/fisika-kuantum.jpg", isFeatured: false, isRecommended: true, isBestSeller: false, isNewArrival: true, isPromo: false, isPreOrder: false,
    description: "Menuturkan sejarah lahirnya mekanika kuantum beserta kisah penemuan Planck, Einstein, Bohr, Heisenberg, dan Schrodinger dengan pendekatan populer yang mudah dipahami."
  },
  {
    id: 660, title: "Keamanan Informasi dan Jaringan", author: "Susanto, M. Agus Syamsul Arifin & Deris Setiawan",
    category: "Sains & Teknologi", subcategory: "Pemrograman & AI",
    publisher: "Literasi Nusantara", year: 2023, isbn: "978-623-835-102-2", pages: 224,
    price: 98000, discountPrice: null, stock: 18, soldCount: 830, addedDate: "2026-12-07",
    image: "assets/books-5/keamanan-informasi-dan-jaringan.jpg", isFeatured: false, isRecommended: true, isBestSeller: false, isNewArrival: true, isPromo: false, isPreOrder: false,
    description: "Membahas konsep fundamental pengamanan informasi digital, kriptografi, keamanan infrastruktur jaringan komputer, serta pengendalian ancaman siber modern."
  },
  {
    id: 661, title: "Keamanan Siber: Melindungi Data di Dunia Digital", author: "Vina Lusiana (Ed.), Widia Febriyani, Mira Wulandari, dkk.",
    category: "Sains & Teknologi", subcategory: "Pemrograman & AI",
    publisher: "Persemata Media", year: 2024, isbn: "978-623-890-914-8", pages: 248,
    price: 102000, discountPrice: null, stock: 21, soldCount: 950, addedDate: "2026-12-07",
    image: "assets/books-5/keamanan-siber.jpg", isFeatured: false, isRecommended: true, isBestSeller: false, isNewArrival: true, isPromo: false, isPreOrder: false,
    description: "Kolaborasi akademisi bidang informatika yang mengulas manajemen risiko digital, proteksi privasi data, pertahanan sistem informasi, dan mitigasi serangan siber."
  },
  {
    id: 662, title: "Sentuhan Kreatif: Ide dan Teknik Kerajinan Tangan", author: "Sri S.",
    category: "Seni & Kreativitas", subcategory: "Kreativitas Berkarya",
    publisher: "AgroMedia", year: 2023, isbn: "978-602-052-814-4", pages: 176,
    price: 85000, discountPrice: null, stock: 25, soldCount: 1040, addedDate: "2026-12-07",
    image: "assets/books-5/sentuhan-kreatif.jpg", isFeatured: false, isRecommended: true, isBestSeller: false, isNewArrival: true, isPromo: false, isPreOrder: false,
    description: "Panduan praktis ragam ide dan teknik kerajinan tangan mulai dari merajut, menyulam, keramik, hingga karya kertas kreatif lengkap dengan langkah pembuatan."
  },
  {
    id: 663, title: "Outliers: The Story of Success", author: "Malcolm Gladwell",
    category: "Pengembangan Diri", subcategory: "Kebiasaan & Produktivitas",
    publisher: "Gramedia Pustaka Utama", year: 2023, isbn: "978-602-03-8814-4", pages: 336,
    price: 118000, discountPrice: 100300, stock: 28, soldCount: 3890, addedDate: "2026-12-07",
    image: "assets/books-5/outliers.jpg", isFeatured: true, isRecommended: true, isBestSeller: true, isNewArrival: false, isPromo: true, isPreOrder: false,
    description: "Mengungkap faktor-faktor tersembunyi di balik kesuksesan luar biasa—mulai dari latar belakang budaya, momentum kesempatan, Efek Matius, hingga aturan latihan 10.000 jam."
  },
  {
    id: 664, title: "Sains dan Teknologi Dasar", author: "Dr. Susilo Sudarman, M.Pd",
    category: "Sains & Teknologi", subcategory: "Sains Populer",
    publisher: "Pustaka Pratama Edukasia", year: 2023, isbn: "978-623-890-712-0", pages: 216,
    price: 92000, discountPrice: null, stock: 21, soldCount: 870, addedDate: "2026-12-07",
    image: "assets/books-5/sains-dan-teknologi-dasar.jpg", isFeatured: false, isRecommended: true, isBestSeller: false, isNewArrival: true, isPromo: false, isPreOrder: false,
    description: "Buku referensi akademik karya Dr. Susilo Sudarman terbitan Pustaka Pratama Edukasia yang membahas konsep fundamental ilmu kealaman, metode ilmiah, serta perkembangan teknologi modern."
  },
  {
    id: 665, title: "All The Days Ahead", author: "Kalea (@makhinyong)",
    category: "Novel", subcategory: "Romansa & Kehidupan",
    publisher: "Pragya Loka", year: 2026, isbn: "978-623-895-301-1", pages: 312,
    price: 122625, discountPrice: 98100, stock: 0, soldCount: 245, addedDate: "2026-12-10",
    image: "assets/books-preorder/cover-depan-all-the-days-ahead.jpg", isFeatured: true, isRecommended: true, isBestSeller: false, isNewArrival: true, isPromo: true, isPreOrder: true,
    poEstimate: "Pre-Order: Jumat, 4 Desember 2026 • TikTok 12.00 WIB & Shopee 17.00 WIB",
    poBonus: "TTD Penulis, Bookmark, Sticker Pack, Subsidi Ongkir & Kesempatan Undian Hadiah",
    poQuota: 100,
    poPackages: [
      {
        "id": "paket-makhi-arumi",
        "name": "Paket Makhi-Arumi",
        "price": 98100,
        "regularPrice": 122625,
        "image": "assets/books-preorder/all-the-days-ahead-paket-makhi-arumi.jpg",
        "desc": "Novel All the Days Ahead (SC) + 1 Bookmark (Random) + Sticker Pack + TTD Penulis + Subsidi Ongkir & Kupon Undian Merchandise"
      },
      {
        "id": "paket-monyong",
        "name": "Paket Monyong",
        "price": 109000,
        "regularPrice": 136250,
        "image": "assets/books-preorder/all-the-days-ahead-paket-monyong.jpg",
        "desc": "Novel All the Days Ahead (SC) + Sticker Pack + 1 Bookmark (Random) + 1 Photocard Glitter (Random Arumi/Makhi) + TTD Penulis + Subsidi Ongkir & Undian"
      },
      {
        "id": "paket-makhi-nyong",
        "name": "Paket Makhi-Nyong",
        "price": 146100,
        "regularPrice": 182625,
        "image": "assets/books-preorder/all-the-days-ahead-paket-makhi-nyong.jpg",
        "desc": "Novel All the Days Ahead (SC) + Sticker Pack + 1 Bookmark (Random) + DIY Cardboard Kit (Cute Mini Villa) + Jepit Bunga + 1 Photocard Glitter (Random Arumi/Makhi) + TTD Penulis"
      },
      {
        "id": "paket-a-love-after-goodbye",
        "name": "Paket Bundling A Love After Goodbye",
        "price": 185300,
        "regularPrice": 231625,
        "image": "assets/books-preorder/all-the-days-ahead-paket-a-love-after-goodbye.jpg",
        "desc": "Bundling Novel All the Days Ahead (SC) + Novel A Love After Goodbye (SC, by Rubuchan) + Sticker Packs + Bookmarks + TTD Penulis + Subsidi Ongkir & Undian"
      },
      {
        "id": "paket-bundling-burning-red",
        "name": "Paket Bundling Burning Red",
        "price": 193800,
        "regularPrice": 242250,
        "image": "assets/books-preorder/all-the-days-ahead-paket-bundling.jpg",
        "desc": "Bundling Novel All the Days Ahead (SC) + Novel Burning Red (SC, by Jue) + Sticker Packs + Bookmarks + TTD Penulis + Subsidi Ongkir & Undian"
      },
      {
        "id": "paket-bundling-when-you-think",
        "name": "Paket Bundling When You Think You're Special",
        "price": 193800,
        "regularPrice": 242250,
        "image": "assets/books-preorder/all-the-days-ahead-paket-bundling-2.jpg",
        "desc": "Bundling Novel All the Days Ahead (SC) + Novel When You Think You're Special (SC, by heyitsbonnie) + Sticker Packs + Bookmarks + TTD Penulis + Subsidi Ongkir & Undian"
      }
    ],
    description: "Kisah Arumi dan Makhi dalam All The Days Ahead karya Kalea—roman hangat terbitan Pragya Loka tentang kesabaran, kehilangan, dan keberanian melangkah bersama menuju hari-hari berikutnya."
  },
  {
    id: 666, title: "Idol Before Be Mine", author: "Asha",
    category: "Novel", subcategory: "Romansa & Musik",
    publisher: "Akad / Jendela Dunia Aksara", year: 2026, isbn: "978-623-895-302-8", pages: 248,
    price: 119190, discountPrice: 90470, stock: 0, soldCount: 290, addedDate: "2026-12-10",
    image: "assets/books-preorder/cover-depan-idol-before-be-mine.jpg", isFeatured: true, isRecommended: true, isBestSeller: false, isNewArrival: true, isPromo: true, isPreOrder: true,
    poEstimate: "Open Pre-Order: 17 November 2026",
    poBonus: "TTD Penulis, Ilustrasi Berwarna (±6 hal), Ticket Konser Exgard & Undian Hadiah",
    poQuota: 100,
    poPackages: [
      {
        "id": "paket-kstars",
        "name": "Paket K'STARS (Soft Cover)",
        "price": 90470,
        "regularPrice": 99190,
        "image": "assets/books-preorder/idol-before-be-mine-paket-kstars.jpg",
        "desc": "Flash Sale Rp90.470 / Reguler Rp99.190 (Normal Rp119.190): Novel Soft Cover (±248 hlm, ±6 ilustrasi berwarna) + Bookmark + 1 Photocard (Random Erzaq/Keisha) + Bonus Flash Sale & TTD Penulis"
      },
      {
        "id": "paket-erzaq",
        "name": "Paket ERZAQ (Soft Cover)",
        "price": 95920,
        "regularPrice": 109000,
        "image": "assets/books-preorder/idol-before-be-mine-paket-erzaq.jpg",
        "desc": "Flash Sale Rp95.920 / Reguler Rp109.000 (Normal Rp129.000): Novel Soft Cover + Bookmark + Sticky Notes (Random) + 1 Photocard (Random Erzaq/Keisha) + Bonus Flash Sale & TTD Penulis"
      },
      {
        "id": "paket-keisha",
        "name": "Paket KEISHA (Soft Cover)",
        "price": 184100,
        "regularPrice": 195000,
        "image": "assets/books-preorder/idol-before-be-mine-paket-keisha.jpg",
        "desc": "Flash Sale Rp184.100 / Reguler Rp195.000 (Normal Rp225.000, hanya 100 paket): Novel Soft Cover + Hand Banner Exgard + Bookmark + Set Photocard 2 Pcs (Erzaq & Keisha) + Pick Exgard + Sticky Notes + Pouch Keychain"
      },
      {
        "id": "paket-exgard",
        "name": "Paket EXGARD (Soft Cover)",
        "price": 348100,
        "regularPrice": 359000,
        "image": "assets/books-preorder/idol-before-be-mine-paket-exgard.jpg",
        "desc": "Flash Sale Rp348.100 / Reguler Rp359.000 (Normal Rp389.000, hanya 100 paket): Novel Soft Cover + T-shirt Band Exgard + Hand Banner + Art Print/Skiblat Lepas + Bookmark + Pouch Keychain + Pick Exgard + Sticky Notes + Set Photocard 2 Pcs"
      },
      {
        "id": "paket-bundling",
        "name": "Paket BUNDLING (When Winter Ends + Idol Before Be Mine)",
        "price": 178760,
        "regularPrice": 198380,
        "image": "assets/books-preorder/idol-before-be-mine-paket-bundling.jpg",
        "desc": "Flash Sale Rp178.760 / Reguler Rp198.380 (Normal Rp218.380): Novel Soft Cover When Winter Ends + Soft Cover Idol Before Be Mine + masing-masing Bookmark & Photocard + Bonus Flash Sale"
      }
    ],
    description: "Novel romansa bertema dunia musik dan idola karya Asha tentang Erzaq dari band Exgard dan Keisha—lengkap dengan ±6 ilustrasi berwarna serta ragam merchandise eksklusif edisi Pre-Order."
  },
  {
    id: 667, title: "When Winter Ends", author: "S. Adelsa",
    category: "Novel", subcategory: "Romansa & Kehidupan",
    publisher: "Akad / Novely Young", year: 2026, isbn: "978-623-895-303-5", pages: 316,
    price: 119190, discountPrice: 93740, stock: 0, soldCount: 310, addedDate: "2026-12-10",
    image: "assets/books-preorder/cover-depan-when-winter-ends.jpg", isFeatured: true, isRecommended: true, isBestSeller: false, isNewArrival: true, isPromo: true, isPreOrder: true,
    poEstimate: "Pre-Order Flash Sale: 11 November 2026",
    poBonus: "TTD Penulis, Ilustrasi Berwarna (±6 hal), Private Invitation The Aurevell Circle & Bonus Flash Sale",
    poQuota: 100,
    poPackages: [
      {
        "id": "paket-runaway",
        "name": "Paket RUNAWAY (Soft Cover)",
        "price": 93740,
        "regularPrice": 99190,
        "image": "assets/books-preorder/when-winter-ends-paket-runaway.jpg",
        "desc": "Flash Sale Rp93.740 / Reguler Rp99.190 (Normal Rp119.190): Novel Soft Cover (±316 hlm, ±6 ilustrasi berwarna) + Bookmark + 1 Photocard (Random Maru/Biwa) + Bonus Flash Sale & TTD Penulis"
      },
      {
        "id": "paket-desainer",
        "name": "Paket DESAINER (Soft Cover)",
        "price": 99190,
        "regularPrice": 109000,
        "image": "assets/books-preorder/when-winter-ends-paket-desainer.jpg",
        "desc": "Flash Sale Rp99.190 / Reguler Rp109.000 (Normal Rp129.000): Novel Soft Cover + Bookmark + 1 Photocard (Random Maru/Biwa) + Private Invitation (The Aurevell Circle) + Bonus Flash Sale Website & TTD Penulis"
      },
      {
        "id": "paket-model",
        "name": "Paket MODEL (Soft Cover)",
        "price": 157550,
        "regularPrice": 163000,
        "image": "assets/books-preorder/when-winter-ends-paket-model.jpg",
        "desc": "Flash Sale Rp157.550 / Reguler Rp163.000 (Normal Rp193.000): Novel Soft Cover + Leaflet Color Combo + Bookmark + Set Photocard 2 Pcs (Maru & Biwa) + Paper Doll (Random) + Private Invitation + Bonus Flash Sale"
      },
      {
        "id": "paket-maru-biwa",
        "name": "Paket MARU BIWA (Soft Cover)",
        "price": 199870,
        "regularPrice": 207500,
        "image": "assets/books-preorder/when-winter-ends-paket-maru-biwa.jpg",
        "desc": "Flash Sale Rp199.870 / Reguler Rp207.500 (Normal Rp237.500, kuota terbatas): Novel Soft Cover + Leaflet Color Combo + Bookmark + Set Photocard 2 Pcs + Keychain Acrylic + Paper Doll + Private Invitation + Scarf Biwa (Random)"
      },
      {
        "id": "paket-bundling",
        "name": "Paket BUNDLING (When Winter Ends + Idol Before Be Mine)",
        "price": 178760,
        "regularPrice": 198380,
        "image": "assets/books-preorder/when-winter-ends-paket-bundling.jpg",
        "desc": "Flash Sale Rp178.760 / Reguler Rp198.380 (Normal Rp218.380): Soft Cover When Winter Ends + Soft Cover Idol Before Be Mine + Bookmark & Photocard masing-masing + Bonus Flash Sale"
      }
    ],
    description: "Kisah Maru dan Biwa berlatar dunia mode dan The Aurevell Circle karya S. Adelsa—menyajikan romansa musiman yang hangat saat musim dingin berakhir, lengkap dengan ±6 ilustrasi berwarna."
  },
  {
    id: 668, title: "Begging The Pain", author: "Nisletter",
    category: "Novel", subcategory: "Romansa & Kehidupan",
    publisher: "Jupiter ID", year: 2026, isbn: "978-623-895-304-2", pages: 300,
    price: 130500, discountPrice: 119500, stock: 0, soldCount: 225, addedDate: "2026-12-10",
    image: "assets/books-preorder/cover-depan-begging-the-pain.jpg", poGalleryImage: "assets/books-preorder/how-to-order-begging-the-pain.jpg", poGalleryCaption: "Panduan Cara Pemesanan Pre-Order Begging The Pain (Shopee Resmi & Pengiriman Luar Negeri)", isFeatured: true, isRecommended: true, isBestSeller: false, isNewArrival: true, isPromo: true, isPreOrder: true,
    poEstimate: "Pre-Order: 29 November – 29 Desember 2026",
    poBonus: "TTD Author, 3+ Ilustrasi Dalam Buku & Pilihan Soft Cover / Hard Cover",
    poQuota: 100,
    poPackages: [
      {
        "id": "paket-jupi-sc",
        "name": "Paket Jupi (Soft Cover)",
        "price": 119500,
        "regularPrice": 119500,
        "image": "assets/books-preorder/begging-the-pain-paket-jupi.jpg",
        "desc": "Novel Begging The Pain Soft Cover 300+ hlm + TTD Author + 3+ Ilustrasi + Bookmark"
      },
      {
        "id": "paket-jupi-hc",
        "name": "Paket Jupi (Hard Cover)",
        "price": 130500,
        "regularPrice": 130500,
        "image": "assets/books-preorder/begging-the-pain-paket-jupi.jpg",
        "desc": "Novel Begging The Pain Hard Cover 300+ hlm + TTD Author + 3+ Ilustrasi + Bookmark"
      },
      {
        "id": "paket-terid",
        "name": "Paket Terid (Soft Cover)",
        "price": 273200,
        "regularPrice": 273200,
        "image": "assets/books-preorder/begging-the-pain-paket-terid.jpg",
        "desc": "Novel Soft Cover 300+ hlm + TTD Author + 3+ Ilustrasi + Bookmark + Sticker Pack + Photocard 2 + Keychain + Poster"
      },
      {
        "id": "paket-jupiter",
        "name": "Paket Jupiter (Hard Cover)",
        "price": 323200,
        "regularPrice": 323200,
        "image": "assets/books-preorder/begging-the-pain-paket-jupiter.jpg",
        "desc": "Novel Hard Cover 300+ hlm + Skiblat + TTD Author + 3+ Ilustrasi + Bookmark + Sticker Pack + Poster + Photocard 2 + Keychain + Totebag"
      },
      {
        "id": "paket-id-merch",
        "name": "Paket Id (Merch Add-On Satuan)",
        "price": 20000,
        "regularPrice": 115000,
        "image": "assets/books-preorder/begging-the-pain-paket-id.jpg",
        "desc": "Merchandise satuan tanpa buku: Jacket Book Rp20.000; Topi Rp60.000; Mug Rp60.000; Kaos Size M/L/XL Rp115.000 atau XXL Rp120.000"
      }
    ],
    description: "Novel romansa emosional karya Nisletter terbitan Jupiter ID setebal 300+ halaman dengan 3+ ilustrasi eksklusif dan pilihan paket Jupi, Terid, Jupiter, serta merchandise Paket Id."
  },
  {
    id: 669, title: "Delegated Love", author: "Sita Alyani",
    category: "Novel", subcategory: "Romansa & Kehidupan",
    publisher: "Rain Books x Pragya Loka", year: 2026, isbn: "978-623-895-305-9", pages: 320,
    price: 110000, discountPrice: 99000, stock: 0, soldCount: 260, addedDate: "2026-12-10",
    image: "assets/books-preorder/cover-depan-delegated-love.jpg", isFeatured: true, isRecommended: true, isBestSeller: false, isNewArrival: true, isPromo: true, isPreOrder: true,
    poEstimate: "Pre-Order: 1 Desember 2026 • 17.00 WIB",
    poBonus: "TTD Penulis, Gratis Box Packing, Illustrasi Skiblat (Khusus Hard Cover)",
    poQuota: 100,
    poPackages: [
      {
        "id": "paket-twins",
        "name": "Paket Twins (Soft Cover)",
        "price": 99000,
        "regularPrice": 110000,
        "image": "assets/books-preorder/delegated-love-paket-twins.jpg",
        "desc": "Novel Soft Cover (Bertanda Tangan Penulis) + Bookmark + Sticker Pack + Photocard 1 Pcs (Random) + Gratis Box Packing"
      },
      {
        "id": "paket-gala",
        "name": "Paket Gala (Hard Cover Pink)",
        "price": 139000,
        "regularPrice": 150000,
        "image": "assets/books-preorder/delegated-love-paket-gala.jpg",
        "desc": "Novel Hard Cover Pink (Bertanda Tangan Penulis + Illustrasi Skiblat) + Bookmark + Sticker Pack + Photocard 1 Pcs (Random) + Gratis Box Packing"
      },
      {
        "id": "paket-gama",
        "name": "Paket Gama (Hard Cover Biru)",
        "price": 139000,
        "regularPrice": 150000,
        "image": "assets/books-preorder/delegated-love-paket-gama.jpg",
        "desc": "Novel Hard Cover Biru (Bertanda Tangan Penulis + Illustrasi Skiblat) + Bookmark + Sticker Pack + Photocard 1 Pcs (Random) + Gratis Box Packing"
      },
      {
        "id": "paket-poros-tujuh",
        "name": "Paket Poros Tujuh (Soft Cover Lengkap)",
        "price": 179000,
        "regularPrice": 190000,
        "image": "assets/books-preorder/delegated-love-paket-poros-tujuh.jpg",
        "desc": "Novel Soft Cover (TTD Penulis) + Bookmark + Sticker Pack + Photocard 3 Pcs + Keychain 1 Pcs (Random) + Tinecase + Pouch + Jepit Rambut + Gratis Box Packing"
      },
      {
        "id": "paket-merch-totebag",
        "name": "Merchandise Eksklusif Totebag",
        "price": 140000,
        "regularPrice": 150000,
        "image": "assets/books-preorder/delegated-love-paket-merch-totebag.jpg",
        "desc": "Totebag serut Delegated Love (Tinggi 30 cm, Panjang 38 cm, Lebar 10 cm, Kantong 19x17 cm, Panjang tali ±60 cm)"
      }
    ],
    description: "Novel romansa penuh rahasia dan dilema perasaan karya Sita Alyani terbitan Rain Books x Pragya Loka—tersedia dalam varian Soft Cover, dua desain Hard Cover Gala & Gama berilustrasi skiblat, serta Totebag eksklusif."
  },
  {
    id: 670, title: "Fake Driver", author: "Vanillavoicess",
    category: "Novel", subcategory: "Adaptasi Wattpad & Fiksi Populer",
    publisher: "Jupiter ID", year: 2026, isbn: "978-623-895-306-6", pages: 300,
    price: 130500, discountPrice: 119500, stock: 0, soldCount: 240, addedDate: "2026-12-10",
    image: "assets/books-preorder/cover-depan-fake-driver.jpg", poGalleryImage: "assets/books-preorder/how-to-order-fake-driver.jpg", poGalleryCaption: "Panduan Cara Pemesanan Pre-Order Fake Driver (Akun Resmi & Pengiriman Luar Negeri)", isFeatured: true, isRecommended: true, isBestSeller: false, isNewArrival: true, isPromo: true, isPreOrder: true,
    poEstimate: "Pre-Order: 25 November – 25 Desember 2026",
    poBonus: "TTD Author, 3+ Ilustrasi Dalam Buku & Pilihan Soft Cover / Hard Cover",
    poQuota: 100,
    poPackages: [
      {
        "id": "paket-jupi-sc",
        "name": "Paket Jupi (Soft Cover Version)",
        "price": 119500,
        "regularPrice": 119500,
        "image": "assets/books-preorder/fake-driver-paket-jupi.jpg",
        "desc": "Novel Fake Driver Soft Cover Version 300+ hlm + TTD Author + 3+ Ilustrasi + Bookmark"
      },
      {
        "id": "paket-jupi-hc",
        "name": "Paket Jupi (Hard Cover Version)",
        "price": 130500,
        "regularPrice": 130500,
        "image": "assets/books-preorder/fake-driver-paket-jupi.jpg",
        "desc": "Novel Fake Driver Hard Cover Version 300+ hlm + TTD Author + 3+ Ilustrasi + Bookmark"
      },
      {
        "id": "paket-terid",
        "name": "Paket Terid (Soft Cover)",
        "price": 273200,
        "regularPrice": 273200,
        "image": "assets/books-preorder/fake-driver-paket-terid.jpg",
        "desc": "Novel Soft Cover 300+ hlm + TTD Author + 3+ Ilustrasi + Bookmark + Sticker Pack + Photocard 2/2 (Jenandra & Ciara) + Keychain + Poster"
      },
      {
        "id": "paket-jupiter",
        "name": "Paket Jupiter (Hard Cover)",
        "price": 323200,
        "regularPrice": 323200,
        "image": "assets/books-preorder/fake-driver-paket-jupiter.jpg",
        "desc": "Novel Hard Cover 300+ hlm + Skiblat + TTD Author + 3+ Ilustrasi + Bookmark + Sticker Pack + Poster + Photocard 2/2 + Keychain + Totebag"
      },
      {
        "id": "paket-id-merch",
        "name": "Paket Id (Merch Add-On Satuan)",
        "price": 20000,
        "regularPrice": 115000,
        "image": "assets/books-preorder/fake-driver-paket-id.jpg",
        "desc": "Merchandise satuan tanpa buku: Jacket Book Rp20.000; Topi Rp60.000; Mug Rp60.000; Kaos Size M/L/XL Rp115.000 atau XXL Rp120.000"
      }
    ],
    description: "Kisah Jenandra Arjuna dan Ciara Ashelia dalam Fake Driver karya Vanillavoicess terbitan Jupiter ID—novel remaja sekolah 300+ halaman dengan 3+ ilustrasi dan paket lengkap Jupi, Terid, Jupiter, serta Paket Id."
  }
];
