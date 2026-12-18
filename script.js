/**
 * ============================================================================
 * RAK AKSARA — Storefront Logic & Interactive Controllers
 * Pure Vanilla JavaScript (Data berada di file terpisah: books-data.js)
 * ============================================================================
 */

/* ---------- COVER GENERATOR (Otomatis mengikuti judul & penulis yang diedit) ---------- */
const CATEGORY_PALETTES = {
  "Fiksi & Sastra": ["#3B2923", "#7A422B", "#D6A84F"],
  "Novel": ["#233746", "#55B8D9", "#F5EFE5"],
  "Pengembangan Diri": ["#3B2923", "#B85C38", "#D6A84F"],
  "Bisnis & Ekonomi": ["#223B32", "#3B2923", "#D6A84F"],
  "Pendidikan & Referensi": ["#1D3A4F", "#326C86", "#55B8D9"],
  "Agama & Spiritualitas": ["#294037", "#49655A", "#D6A84F"],
  "Sejarah & Biografi": ["#54382A", "#3B2923", "#D6A84F"],
  "Komik & Manga": ["#1E4B63", "#B85C38", "#55B8D9"],
  "Buku Anak": ["#B85C38", "#D6A84F", "#F5EFE5"],
  "Sains & Teknologi": ["#182B3A", "#2A586E", "#55B8D9"],
  "Seni & Kreativitas": ["#3B2923", "#B85C38", "#55B8D9"],
  "Politik & Sosial": ["#42221B", "#3B2923", "#D6A84F"]
};

const STORE_LOCATIONS = [
  {
    id: "ush-lobby-lt2",
    type: "lobby",
    code: "LT-2",
    shortName: "Lobby Lantai 2",
    name: "Lobby Lantai 2 — Gedung Utama Universitas Sugeng Hartono",
    area: "Lantai 2 Gedung Utama USH (dekat Tangga Utama & Area Mahasiswa)",
    hours: "Senin–Sabtu, 08.00–17.00 WIB",
    note: "Titik ambil utama di dalam gedung kampus; bebas ongkir & siap 1 jam setelah konfirmasi",
    x: 300,
    y: 148,
    box: { x: 162, y: 84, w: 276, h: 92, label: "LOBBY LANTAI 2", sub: "Gedung Utama Universitas Sugeng Hartono" }
  },
  {
    id: "ush-pos-satpam",
    type: "pos",
    code: "POS-1",
    shortName: "Pos Satpam Depan",
    name: "Pos Satpam Depan — Gerbang Utama Universitas Sugeng Hartono",
    area: "Gerbang Depan Kampus USH, Jl. Ir. Soekarno No. 69, Solo Baru",
    hours: "Senin–Minggu, 07.00–20.00 WIB",
    note: "Titik titip & ambil cepat (quick pickup) dekat parkiran dan akses jalan utama",
    x: 300,
    y: 308,
    box: { x: 185, y: 260, w: 230, h: 74, label: "POS SATPAM DEPAN", sub: "Gerbang Utama & Quick Pickup USH" }
  }
];

const SAMPLE_RESI_DB = {
  "RA-20261202-8821": {
    orderId: "RA-20261202-8821",
    resiCode: "RA-JNE-882190",
    customerName: "Nadya Kusuma",
    courier: "JNE Reguler",
    paymentMethod: "QRIS (ShopeePay / All Payment)",
    status: "Dalam Perjalanan (Transit Surakarta)",
    steps: [
      "[Lunas] Pembayaran QRIS terverifikasi otomatis.",
      "[Dikemas] Buku fisik original dibungkus kardus & bubble wrap + kartu ucapan kado.",
      "[Dikirim] Paket diserahkan ke kurir JNE Reguler dengan resi RA-JNE-882190."
    ]
  },
  "RA-20261201-4418": {
    orderId: "RA-20261201-4418",
    resiCode: "RA-SCP-441802",
    customerName: "Dimas Pratama",
    courier: "SiCepat BEST",
    paymentMethod: "Transfer Bank BCA",
    status: "Selesai Diterima",
    steps: [
      "[Lunas] Pembayaran terverifikasi.",
      "[Dikirim] Kurir SiCepat BEST mengantar ke alamat tujuan.",
      "[Diterima] Paket diterima oleh Dimas pada 2 Des 2026 pukul 14:20 WIB."
    ]
  },
  "RA-20261130-1095": {
    orderId: "RA-20261130-1095",
    resiCode: "RA-JNT-109533",
    customerName: "Raka Wijaya",
    courier: "J&T Express",
    paymentMethod: "E-Wallet GoPay",
    status: "Sedang Dikemas",
    steps: [
      "[Lunas] Pembayaran E-Wallet GoPay diterima.",
      "[Pengemasan] Tim gudang menyiapkan 3 buku pesanan dan pelindung sudut."
    ]
  }
};

function escapeXml(str) {
  return String(str || "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&apos;");
}

function wrapTitleLines(title, maxLen = 17) {
  const words = String(title || "").split(/\s+/);
  const lines = [];
  let current = "";
  for (const w of words) {
    if ((current + " " + w).trim().length <= maxLen) {
      current = (current + " " + w).trim();
    } else {
      if (current) lines.push(current);
      current = w;
    }
  }
  if (current) lines.push(current);
  return lines.slice(0, 4);
}

function getBookCoverUrl(book, forceAuto = false) {
  if (!forceAuto && book.image && book.image !== "auto") return book.image;
  const palette = CATEGORY_PALETTES[book.category] || ["#3B2923", "#B85C38", "#D6A84F"];
  const [c1, c2, acc] = palette;
  const catLabel = escapeXml(book.category.toUpperCase());
  const authorLabel = escapeXml(book.author);
  const yearLabel = escapeXml(book.year || "2026");
  const titleLines = wrapTitleLines(book.title, 18);
  const startY = 334 - (titleLines.length - 1) * 14;
  const tspans = titleLines
    .map((line, idx) => `<tspan x="205" dy="${idx === 0 ? 0 : 31}">${escapeXml(line)}</tspan>`)
    .join("");

  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 600" width="400" height="600"><defs><linearGradient id="bg" x1="0%" y1="0%" x2="100%" y2="100%"><stop offset="0%" stop-color="${c1}"/><stop offset="100%" stop-color="${c2}"/></linearGradient><radialGradient id="glow" cx="55%" cy="32%" r="60%"><stop offset="0%" stop-color="${acc}" stop-opacity="0.22"/><stop offset="100%" stop-color="${acc}" stop-opacity="0"/></radialGradient><linearGradient id="sp" x1="0%" y1="0%" x2="100%" y2="0%"><stop offset="0%" stop-color="#120C0A" stop-opacity="0.65"/><stop offset="6%" stop-color="#F5EFE5" stop-opacity="0.24"/><stop offset="14%" stop-color="#120C0A" stop-opacity="0.14"/><stop offset="100%" stop-color="#120C0A" stop-opacity="0"/></linearGradient></defs><rect width="400" height="600" rx="12" fill="url(#bg)"/><rect width="400" height="600" rx="12" fill="url(#glow)"/><rect x="26" y="20" width="354" height="560" rx="8" fill="none" stroke="${acc}" stroke-width="1.4" stroke-opacity="0.58"/><rect x="33" y="27" width="340" height="546" rx="5" fill="none" stroke="${acc}" stroke-width="0.6" stroke-opacity="0.3"/><circle cx="33" cy="27" r="2.5" fill="${acc}" fill-opacity="0.75"/><circle cx="373" cy="27" r="2.5" fill="${acc}" fill-opacity="0.75"/><circle cx="33" cy="573" r="2.5" fill="${acc}" fill-opacity="0.75"/><circle cx="373" cy="573" r="2.5" fill="${acc}" fill-opacity="0.75"/><rect x="58" y="48" width="294" height="28" rx="14" fill="#17100D" fill-opacity="0.52" stroke="${acc}" stroke-opacity="0.28" stroke-width="0.8"/><text x="205" y="66" font-family="system-ui, sans-serif" font-size="10.5" font-weight="700" fill="#F5EDE2" letter-spacing="1.6" text-anchor="middle">${catLabel}</text><circle cx="205" cy="186" r="64" fill="none" stroke="${acc}" stroke-opacity="0.25" stroke-width="1" stroke-dasharray="4 4"/><circle cx="205" cy="186" r="50" fill="none" stroke="${acc}" stroke-opacity="0.45" stroke-width="1.4"/><circle cx="205" cy="186" r="39" fill="#17100D" fill-opacity="0.32"/><text x="205" y="198" font-family="Georgia, serif" font-size="30" font-style="italic" font-weight="700" fill="${acc}" text-anchor="middle">RA</text><text x="205" y="${startY}" font-family="Georgia, serif" font-size="23.5" font-weight="700" fill="#F5EFE5" text-anchor="middle">${tspans}</text><polygon points="205,432 210,437 205,442 200,437" fill="${acc}"/><line x1="145" y1="437" x2="192" y2="437" stroke="${acc}" stroke-opacity="0.55" stroke-width="1"/><line x1="218" y1="437" x2="265" y2="437" stroke="${acc}" stroke-opacity="0.55" stroke-width="1"/><text x="205" y="472" font-family="system-ui, sans-serif" font-size="14.5" font-weight="600" fill="#F5EDE2" fill-opacity="0.94" text-anchor="middle">${authorLabel}</text><line x1="108" y1="504" x2="302" y2="504" stroke="${acc}" stroke-opacity="0.35" stroke-width="1"/><text x="205" y="530" font-family="Georgia, serif" font-size="11.5" font-style="italic" fill="#E7D8C5" letter-spacing="1.2" text-anchor="middle">Rak Aksara Edition &bull; ${yearLabel}</text><rect width="26" height="600" fill="url(#sp)"/></svg>`;
  return "data:image/svg+xml;charset=UTF-8," + encodeURIComponent(svg);
}

function fallbackBookCover(imgEl, bookId) {
  if (!imgEl || imgEl.dataset.fallbackDone) return;
  imgEl.dataset.fallbackDone = "1";
  const b = BOOKS.find((x) => x.id === Number(bookId));
  if (b) imgEl.src = getBookCoverUrl(b, true);
}

/* ---------- HELPERS ---------- */
function formatRupiah(amount) {
  return "Rp " + Number(amount || 0).toLocaleString("id-ID");
}

function getEffectivePrice(book) {
  return book.discountPrice && book.discountPrice < book.price ? book.discountPrice : book.price;
}

function getDiscountPercent(book) {
  if (!book.discountPrice || book.discountPrice >= book.price) return 0;
  return Math.round(((book.price - book.discountPrice) / book.price) * 100);
}

function getBookQuote(book) {
  return `"Setiap halaman dari ${book.title} karya ${book.author} mengajak kita melihat dunia dengan sudut pandang yang lebih jernih dan bermakna."`;
}

function showToast(message) {
  let toast = document.getElementById("globalToast");
  if (!toast) {
    toast = document.createElement("div");
    toast.id = "globalToast";
    toast.className = "toast";
    document.body.appendChild(toast);
  }
  toast.textContent = message;
  toast.classList.add("show");
  clearTimeout(window.__rakToastTimer);
  window.__rakToastTimer = setTimeout(() => toast.classList.remove("show"), 2500);
}

/* ---------- STATE MANAGEMENT (localStorage) ---------- */
function getCart() {
  try { return JSON.parse(localStorage.getItem("rakAksaraCapstoneCart") || "[]"); }
  catch { return []; }
}
function saveCart(cart) {
  localStorage.setItem("rakAksaraCapstoneCart", JSON.stringify(cart));
  updateBadges();
}

function getWishlist() {
  try { return JSON.parse(localStorage.getItem("rakAksaraCapstoneWishlist") || "[]"); }
  catch { return []; }
}
function saveWishlist(list) {
  localStorage.setItem("rakAksaraCapstoneWishlist", JSON.stringify(list));
  updateBadges();
}

function getOrders() {
  try { return JSON.parse(localStorage.getItem("rakAksaraCapstoneOrders") || "[]"); }
  catch { return []; }
}
function saveOrders(orders) {
  localStorage.setItem("rakAksaraCapstoneOrders", JSON.stringify(orders));
}

function getSavedVoucherCode() {
  return (localStorage.getItem("rakAksaraCapstoneVoucher") || "").trim().toUpperCase();
}
function saveVoucherCode(code) {
  const clean = String(code || "").trim().toUpperCase();
  if (clean) localStorage.setItem("rakAksaraCapstoneVoucher", clean);
  else localStorage.removeItem("rakAksaraCapstoneVoucher");
}
/** Evaluates a promo code against STORE_CONFIG and returns discount metrics. */
function evaluateVoucher(rawCode, subtotal) {
  const code = String(rawCode || "").trim().toUpperCase();
  const isValid = Boolean(code && code === STORE_CONFIG.promoCode);
  const discount = isValid ? Math.round(subtotal * STORE_CONFIG.promoDiscountRate) : 0;
  return { code, isValid, discount };
}
/** Updates inline voucher feedback text for cart and order pages. */
function renderVoucherStatus(statusEl, voucherInfo) {
  if (!statusEl) return;
  if (!voucherInfo.code) {
    statusEl.style.color = "var(--text-muted)";
    statusEl.innerHTML = `Gunakan kode <strong>${STORE_CONFIG.promoCode}</strong> untuk potongan 15% subtotal buku.`;
  } else if (voucherInfo.isValid) {
    statusEl.style.color = "var(--success)";
    statusEl.innerHTML = `&#10004; Kode <strong>${voucherInfo.code}</strong> aktif! Potongan 15% (-${formatRupiah(voucherInfo.discount)}) diterapkan.`;
  } else {
    statusEl.style.color = "var(--ember)";
    statusEl.textContent = `Kode "${voucherInfo.code}" tidak dikenali. Gunakan ${STORE_CONFIG.promoCode}.`;
  }
}
/** Binds voucher input, pre-fills saved code, and syncs Pakai button state. */
function bindVoucherControl(inputEl, applyBtn, onUpdate) {
  if (!inputEl) return;
  const saved = getSavedVoucherCode();
  if (!inputEl.value.trim() && saved) inputEl.value = saved;
  const sync = (showFeedback = false) => {
    const code = inputEl.value.trim().toUpperCase();
    saveVoucherCode(code);
    onUpdate();
    if (showFeedback) {
      if (!code) showToast(`Masukkan kode voucher terlebih dahulu (mis. ${STORE_CONFIG.promoCode}).`);
      else if (code === STORE_CONFIG.promoCode) showToast(`Kode ${code} aktif! Diskon 15% diterapkan.`);
      else showToast(`Kode "${code}" tidak valid. Gunakan ${STORE_CONFIG.promoCode}.`);
    }
  };
  inputEl.addEventListener("input", () => sync(false));
  inputEl.addEventListener("change", () => sync(false));
  applyBtn?.addEventListener("click", () => sync(true));
}
/** Evaluates shipping cost only after destination city and courier are entered. */
function evaluateShippingQuote(destinationText, rawCourier) {
  const dest = String(destinationText || "").trim().toLowerCase();
  const courier = String(rawCourier || "").trim();
  const cLower = courier.toLowerCase();

  if (!courier) {
    return {
      ready: false, fee: 0, zoneLabel: "", courier: "",
      hint: "Masukkan kota tujuan dan pilih ekspedisi terlebih dahulu untuk menghitung ongkir."
    };
  }
  if (cLower.includes("ambil di kampus") || cLower.includes("pickup-ush")) {
    return {
      ready: true, fee: 0, zoneLabel: "Kampus USH Solo Baru", courier,
      hint: "Gratis ongkir! Pengambilan di Lobby Lt. 2 / Pos Satpam Kampus USH."
    };
  }
  if (dest.length < 3) {
    return {
      ready: false, fee: 0, zoneLabel: "", courier,
      hint: "Masukkan kota/kabupaten tujuan terlebih dahulu agar ongkir dapat diperhitungkan."
    };
  }

  let zoneLabel = "Pulau Jawa & Sekitarnya";
  let rates = { reguler: 18000, best: 26000, instant: 26000 };
  if (/(solo|surakarta|sukoharjo|kartasura|karanganyar|boyolali|klaten|sragen|wonogiri)/.test(dest)) {
    zoneLabel = "Solo Raya";
    rates = { reguler: 9000, best: 14000, instant: 18000 };
  } else if (/(semarang|yogya|jogja|sleman|bantul|kulon progo|gunungkidul|magelang|salatiga|pekalongan|tegal|purwokerto|banyumas|kudus|pati|jepara|cilacap|kebumen|jawa tengah|jateng|diy)/.test(dest)) {
    zoneLabel = "Jawa Tengah & DIY";
    rates = { reguler: 14000, best: 20000, instant: 22000 };
  } else if (/(jakarta|bogor|depok|tangerang|bekasi|bandung|cirebon|tasikmalaya|garut|sukabumi|jawa barat|jabar|surabaya|malang|sidoarjo|kediri|jember|mojokerto|jawa timur|jatim|banten|serang|bali|denpasar)/.test(dest)) {
    zoneLabel = "Pulau Jawa / Bali";
    rates = { reguler: 16000, best: 24000, instant: 26000 };
  } else if (/(medan|palembang|padang|pekanbaru|batam|lampung|bandar lampung|bengkulu|jambi|aceh|banjarmasin|balikpapan|samarinda|pontianak|palangkaraya|makassar|manado|kendari|palu|gorontalo|ambon|ternate|jayapura|sorong|papua|kalimantan|sulawesi|sumatra|sumatera|kupang|mataram|lombok|ntt|ntb)/.test(dest)) {
    zoneLabel = "Luar Pulau Jawa";
    rates = { reguler: 32000, best: 44000, instant: 44000 };
  }

  let fee = rates.reguler;
  let note = "";
  if (cLower.includes("instant") || cLower.includes("same-day")) {
    fee = rates.instant;
    if (zoneLabel !== "Solo Raya") note = " (di luar Solo Raya disesuaikan tarif cepat)";
  } else if (cLower.includes("sicepat") || cLower.includes("best") || cLower.includes("express")) {
    fee = rates.best;
  }

  return {
    ready: true,
    fee,
    zoneLabel,
    courier,
    hint: `Zona ${zoneLabel} \u2022 Ongkos kirim diperhitungkan: ${formatRupiah(fee)}${note}.`
  };
}
function renderShippingStatus(feeEl, hintEl, shipQuote) {
  if (feeEl) {
    feeEl.textContent = shipQuote.ready
      ? (shipQuote.fee === 0 ? "Gratis (Rp 0)" : formatRupiah(shipQuote.fee))
      : "Belum dihitung";
    feeEl.style.color = shipQuote.ready ? "" : "var(--text-light)";
  }
  if (hintEl) {
    hintEl.textContent = shipQuote.hint;
    hintEl.style.color = shipQuote.ready ? "var(--success)" : "var(--text-muted)";
  }
}

function getReviewsMap() {
  try { return JSON.parse(localStorage.getItem("rakAksaraCapstoneReviews") || "{}"); }
  catch { return {}; }
}
function saveReviewsMap(map) {
  localStorage.setItem("rakAksaraCapstoneReviews", JSON.stringify(map));
}

function getCompareList() {
  try { return JSON.parse(localStorage.getItem("rakAksaraCapstoneCompare") || "[]"); }
  catch { return []; }
}
function saveCompareList(list) {
  localStorage.setItem("rakAksaraCapstoneCompare", JSON.stringify(list));
  updateCompareBar();
}

function getReadingProgress(bookId) {
  try {
    const map = JSON.parse(localStorage.getItem("rakAksaraReadingProgress") || "{}");
    return Number(map[bookId] || 0);
  } catch { return 0; }
}
function saveReadingProgress(bookId, pagesRead) {
  try {
    const map = JSON.parse(localStorage.getItem("rakAksaraReadingProgress") || "{}");
    map[bookId] = Number(pagesRead || 0);
    localStorage.setItem("rakAksaraReadingProgress", JSON.stringify(map));
  } catch {}
}

function getBookStats(book) {
  if (book && book.isPreOrder) {
    return { isPreOrder: true, avgRating: null, totalCount: 0, userReviews: [] };
  }
  const baseCount = 3 + (book.id % 6);
  const baseRating = Number((4.5 + ((book.id % 6) * 0.1)).toFixed(1));
  const userReviews = getReviewsMap()[book.id] || [];
  const totalCount = baseCount + userReviews.length;
  const sumRating = baseRating * baseCount + userReviews.reduce((s, r) => s + Number(r.rating || 5), 0);
  const avgRating = (sumRating / totalCount).toFixed(1);
  return { isPreOrder: false, avgRating, totalCount, userReviews };
}

function addToCart(bookId, qty = 1) {
  const book = BOOKS.find((b) => b.id === Number(bookId));
  if (!book) return;
  const cart = getCart();
  const existing = cart.find((item) => item.id === book.id);
  if (existing) existing.qty += qty;
  else cart.push({ id: book.id, qty });
  saveCart(cart);
  showToast(`"${book.title}" ditambahkan ke keranjang.`);
}

function toggleWishlist(bookId) {
  const id = Number(bookId);
  const book = BOOKS.find((b) => b.id === id);
  if (!book) return;
  let list = getWishlist();
  if (list.includes(id)) {
    list = list.filter((x) => x !== id);
    showToast(`"${book.title}" dihapus dari Wishlist.`);
  } else {
    list.push(id);
    showToast(`"${book.title}" disimpan ke Wishlist.`);
  }
  saveWishlist(list);
  document.querySelectorAll(`[data-wish-btn="${id}"]`).forEach((btn) => {
    const active = list.includes(id);
    btn.classList.toggle("active", active);
    btn.innerHTML = active ? "&#9829;" : "&#9825;";
  });
}

function toggleCompare(bookId) {
  openCompareModal(bookId);
}

function updateCompareBar() {
  const bar = document.getElementById("compareFloatingBar");
  if (bar) bar.classList.remove("show");
}

function updateBadges() {
  const cartTotal = getCart().reduce((sum, item) => sum + item.qty, 0);
  const wishTotal = getWishlist().length;
  document.querySelectorAll(".js-cart-count").forEach((el) => (el.textContent = cartTotal));
  document.querySelectorAll(".js-wish-count").forEach((el) => (el.textContent = wishTotal));
}

/* ---------- MODALS: QUICK PREVIEW (WITH TABS), COMPARE, REVIEW, QRIS & INVOICE ---------- */
function ensureGlobalModals() {
  if (!document.getElementById("rakModalBackdrop")) {
    const modalWrap = document.createElement("div");
    modalWrap.id = "rakModalBackdrop";
    modalWrap.className = "rak-modal-backdrop";
    modalWrap.innerHTML = `
      <div class="rak-modal" role="dialog" aria-modal="true">
        <div class="rak-modal-head">
          <h3 id="rakModalTitle">Pratinjau</h3>
          <button class="btn btn-outline btn-sm" type="button" id="rakModalCloseBtn">Tutup &times;</button>
        </div>
        <div id="rakModalBody"></div>
      </div>
    `;
    document.body.appendChild(modalWrap);
    document.getElementById("rakModalCloseBtn").addEventListener("click", closeRakModal);
    modalWrap.addEventListener("click", (e) => { if (e.target === modalWrap) closeRakModal(); });
  }

  localStorage.removeItem("rakAksaraCapstoneCompare");
}

function closeRakModal() {
  clearInterval(window.__qrisCountdownTimer);
  document.getElementById("rakModalBackdrop")?.classList.remove("open");
}

function openQuickPreview(bookId) {
  const book = BOOKS.find((b) => b.id === Number(bookId));
  if (!book) return;
  const stats = getBookStats(book);
  const effPrice = getEffectivePrice(book);
  const discPct = getDiscountPercent(book);
  const isWished = getWishlist().includes(book.id);
  const readPages = getReadingProgress(book.id);
  const pct = Math.min(100, Math.round((readPages / book.pages) * 100));

  document.getElementById("rakModalTitle").textContent = "QUICK PREVIEW BUKU";
  document.getElementById("rakModalBody").innerHTML = `
    <div style="display:grid;grid-template-columns:190px 1fr;gap:22px;align-items:start;">
      <img src="${getBookCoverUrl(book)}" alt="${escapeXml(book.title)}" style="border-radius:10px;border:1px solid var(--border);" />
      <div>
        <div class="book-cat-label">${book.category} &bull; ${book.subcategory}</div>
        <h2 style="font-family:var(--font-serif);margin:4px 0;color:var(--text-main);">${book.title}</h2>
        <p style="margin:0 0 10px;color:var(--text-muted);font-size:0.9rem;">oleh <strong>${book.author}</strong> &bull; ${book.publisher}</p>
        <div style="display:flex;align-items:center;gap:12px;flex-wrap:wrap;margin-bottom:14px;">
          <span class="price-now">${formatRupiah(effPrice)}</span>
          ${discPct > 0 ? `<span class="price-old">${formatRupiah(book.price)}</span>` : ""}
          ${book.isPreOrder
            ? `<span class="book-rating-pill book-rating-po">&#9203; Pre-Order &bull; Ulasan belum dibuka</span>`
            : `<span class="book-rating-pill"><span class="star-icon">&#9733;</span> <span class="star-score">${stats.avgRating}</span> (${stats.totalCount} ulasan)</span>`}
          <span class="book-stock-line">${book.isPreOrder ? `Pre-Order (${book.poQuota} kuota)` : `Tersedia ${book.stock} eks`}</span>
        </div>

        <div style="display:grid;grid-template-columns:repeat(4,1fr);gap:8px;background:var(--bg-soft);padding:10px;border-radius:10px;margin-bottom:14px;font-size:0.78rem;">
          <div><span style="color:var(--text-light);">Tahun Terbit</span><br/><strong>${book.year}</strong></div>
          <div><span style="color:var(--text-light);">Halaman</span><br/><strong>${book.pages} hlm</strong></div>
          <div><span style="color:var(--text-light);">Bahasa</span><br/><strong>Indonesia</strong></div>
          <div><span style="color:var(--text-light);">ISBN</span><br/><strong>${book.isbn}</strong></div>
        </div>

        <div style="display:flex;gap:8px;flex-wrap:wrap;margin-bottom:12px;" id="qpTabs">
          <button class="btn btn-gold btn-sm" type="button" data-qp-tab="sinopsis">Sinopsis</button>
          <button class="btn btn-outline btn-sm" type="button" data-qp-tab="kutipan">Kutipan Pilihan</button>
          <button class="btn btn-outline btn-sm" type="button" data-qp-tab="progres">Progres Baca</button>
        </div>

        <div id="qpTabContent" style="background:var(--bg-soft);padding:12px 14px;border-radius:10px;margin-bottom:14px;font-size:0.88rem;color:var(--text-muted);">
          ${book.description}
        </div>

        <div style="display:flex;gap:8px;flex-wrap:wrap;">
          <button class="card-btn-cart" style="padding:9px 16px;" type="button" onclick="addToCart(${book.id});closeRakModal();">${book.isPreOrder ? "Ikut Pre-Order" : "+ Keranjang"}</button>
          <button class="card-btn-sub" style="padding:9px 14px;" type="button" onclick="toggleWishlist(${book.id})">${isWished ? "&#9829; Di Wishlist" : "&#9825; Wishlist"}</button>
          <button class="card-btn-sub" style="padding:9px 14px;" type="button" onclick="openCompareModal(${book.id})">&#8644; Bandingkan</button>
          <a class="card-btn-sub" style="padding:9px 14px;" href="detail.html?id=${book.id}">Halaman Detail &rarr;</a>
        </div>
      </div>
    </div>
  `;

  const tabContent = document.getElementById("qpTabContent");
  document.querySelectorAll("#qpTabs button").forEach((btn) => {
    btn.addEventListener("click", () => {
      document.querySelectorAll("#qpTabs button").forEach((b) => {
        b.className = "btn btn-outline btn-sm";
      });
      btn.className = "btn btn-gold btn-sm";
      const t = btn.dataset.qpTab;
      if (t === "sinopsis") {
        tabContent.innerHTML = book.description;
      } else if (t === "kutipan") {
        tabContent.innerHTML = `<em style="color:var(--text-main);">${getBookQuote(book)}</em><div style="margin-top:8px;"><button class="btn btn-outline btn-sm" type="button" onclick="navigator.clipboard?.writeText('${escapeXml(getBookQuote(book))}');showToast('Kutipan disalin!');">Salin Kutipan</button></div>`;
      } else if (t === "progres") {
        tabContent.innerHTML = `
          <div><strong>Target Baca Harian:</strong> <span id="qpReadText">${readPages} / ${book.pages} halaman (${pct}%)</span></div>
          <div style="display:flex;gap:8px;margin-top:8px;align-items:center;">
            <input class="form-control" id="qpReadInput" type="number" min="0" max="${book.pages}" value="${readPages}" style="max-width:110px;" />
            <button class="btn btn-gold btn-sm" type="button" id="qpSaveReadBtn">Simpan Progres</button>
          </div>
        `;
        document.getElementById("qpSaveReadBtn").addEventListener("click", () => {
          const val = Math.min(book.pages, Math.max(0, Number(document.getElementById("qpReadInput").value || 0)));
          saveReadingProgress(book.id, val);
          const np = Math.round((val / book.pages) * 100);
          document.getElementById("qpReadText").textContent = `${val} / ${book.pages} halaman (${np}%)`;
          showToast("Progres membaca disimpan!");
        });
      }
    });
  });

  document.getElementById("rakModalBackdrop").classList.add("open");
}

function openCompareModal(initialBookId) {
  if (!BOOKS.length) return;
  const firstId = Number(initialBookId) || BOOKS[0].id;
  const secondFallback = BOOKS.find((b) => b.id !== firstId)?.id || firstId;
  let picked = [firstId, secondFallback, ""];

  document.getElementById("rakModalTitle").textContent = "Bandingkan Buku Rak Aksara";
  const bodyEl = document.getElementById("rakModalBody");

  function buildOptionsHtml(selectedVal, allowEmpty = false) {
    const emptyOpt = allowEmpty ? `<option value="">-- Tidak Dipilih (2 Buku Saja) --</option>` : "";
    return emptyOpt + BOOKS.map((b) =>
      `<option value="${b.id}" ${Number(selectedVal) === b.id ? "selected" : ""}>[${b.category}] ${b.title} — ${b.author}</option>`
    ).join("");
  }

  function paintCompareTable() {
    const items = picked
      .map((id) => BOOKS.find((b) => b.id === Number(id)))
      .filter(Boolean);

    bodyEl.innerHTML = `
      <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(210px,1fr));gap:10px;background:var(--bg-soft);padding:14px;border-radius:12px;border:1px solid var(--border);margin-bottom:16px;">
        <div class="field-group">
          <label for="cmpPick0">Buku 1</label>
          <select class="form-control" id="cmpPick0">${buildOptionsHtml(picked[0], false)}</select>
        </div>
        <div class="field-group">
          <label for="cmpPick1">Buku 2</label>
          <select class="form-control" id="cmpPick1">${buildOptionsHtml(picked[1], false)}</select>
        </div>
        <div class="field-group">
          <label for="cmpPick2">Buku 3 (Opsional)</label>
          <select class="form-control" id="cmpPick2">${buildOptionsHtml(picked[2], true)}</select>
        </div>
      </div>
      <div style="overflow-x:auto;">
        <table class="compare-table">
          <tr>
            <th>Sampul &amp; Judul</th>
            ${items.map((b) => `
              <td>
                <div style="display:flex;align-items:center;gap:10px;">
                  <img src="${getBookCoverUrl(b)}" alt="" style="width:42px;height:60px;border-radius:6px;object-fit:cover;border:1px solid var(--border);" />
                  <div>
                    <strong style="display:block;line-height:1.25;">${b.title}</strong>
                    <a href="detail.html?id=${b.id}" style="font-size:0.76rem;color:var(--ember);font-weight:700;">Lihat Detail &rarr;</a>
                  </div>
                </div>
              </td>
            `).join("")}
          </tr>
          <tr><th>Penulis</th>${items.map((b) => `<td>${b.author}</td>`).join("")}</tr>
          <tr><th>Kategori</th>${items.map((b) => `<td>${b.category}</td>`).join("")}</tr>
          <tr><th>Penerbit &amp; Tahun</th>${items.map((b) => `<td>${b.publisher} (${b.year})</td>`).join("")}</tr>
          <tr><th>Jumlah Halaman</th>${items.map((b) => `<td>${b.pages} hlm</td>`).join("")}</tr>
          <tr><th>Rating Pembaca</th>${items.map((b) => `<td>${b.isPreOrder ? "Belum tersedia (Pre-Order)" : `&#9733; ${getBookStats(b).avgRating} (${getBookStats(b).totalCount} ulasan)`}</td>`).join("")}</tr>
          <tr><th>Harga</th>${items.map((b) => `<td><strong style="color:var(--ember);">${formatRupiah(getEffectivePrice(b))}</strong></td>`).join("")}</tr>
          <tr><th>Stok / Status</th>${items.map((b) => `<td>${b.isPreOrder ? `Pre-Order (${b.poQuota} kuota)` : `Stok Tersedia (${b.stock})`}</td>`).join("")}</tr>
          <tr><th>Aksi</th>${items.map((b) => `<td><button class="card-btn-cart" type="button" onclick="addToCart(${b.id})">${b.isPreOrder ? "Ikut Pre-Order" : "+ Keranjang"}</button></td>`).join("")}</tr>
        </table>
      </div>
    `;

    [0, 1, 2].forEach((idx) => {
      document.getElementById(`cmpPick${idx}`)?.addEventListener("change", (e) => {
        picked[idx] = e.target.value ? Number(e.target.value) : "";
        paintCompareTable();
      });
    });
  }

  paintCompareTable();
  document.getElementById("rakModalBackdrop").classList.add("open");
}

function renderHomeLatestReviews() {
  const host = document.getElementById("homeLatestUserReviews");
  if (!host) return;
  const map = getReviewsMap();
  const entries = [];
  Object.keys(map).forEach((id) => {
    const b = BOOKS.find((x) => x.id === Number(id));
    if (!b || b.isPreOrder || !Array.isArray(map[id])) return;
    map[id].forEach((r) => entries.push({ book: b, review: r }));
  });
  if (!entries.length) {
    host.innerHTML = "";
    return;
  }
  host.innerHTML = `
    <div style="margin-top:16px;">
      <div class="section-eyebrow" style="margin-bottom:8px;">ULASAN PEMBACA TERBARU (${entries.length})</div>
      <div class="testimonial-grid">
        ${entries.slice(0, 3).map(({ book, review }) => `
          <article class="testimonial-card">
            <div class="testimonial-stars">${"&#9733;".repeat(review.rating)}${"&#9734;".repeat(5 - review.rating)}</div>
            <p class="testimonial-quote">"${escapeXml(review.text)}"</p>
            <div class="testimonial-author">
              <strong>${escapeXml(review.name)}</strong>
              <span>Mengulas <a href="detail.html?id=${book.id}" style="color:var(--gold);text-decoration:underline;">${escapeXml(book.title)}</a></span>
            </div>
          </article>
        `).join("")}
      </div>
    </div>
  `;
}

function openReviewModal(bookId) {
  const reviewableBooks = BOOKS.filter((b) => !b.isPreOrder);
  if (bookId) {
    const requested = BOOKS.find((b) => b.id === Number(bookId));
    if (requested && requested.isPreOrder) {
      showToast("Buku Pre-Order belum dapat diulas sebelum resmi terbit & dikirim.");
      return;
    }
  }
  let activeId = Number(bookId) || (reviewableBooks[0] && reviewableBooks[0].id);
  const pickerMode = !bookId;

  function renderModalContent() {
    const book = reviewableBooks.find((b) => b.id === Number(activeId)) || reviewableBooks[0];
    if (!book) return;
    const stats = getBookStats(book);
    const existingHtml = stats.userReviews.length
      ? stats.userReviews.map((r) => `<div style="padding:8px 10px;background:var(--bg-soft);border-radius:8px;font-size:0.84rem;margin-bottom:6px;"><strong>${escapeXml(r.name)}</strong> (&starf; ${r.rating})<br/>${escapeXml(r.text)}</div>`).join("")
      : `<p style="font-size:0.84rem;color:var(--text-muted);margin:0;">Jadilah pembaca pertama yang menulis ulasan tambahan untuk buku ini.</p>`;

    const pickerHtml = pickerMode ? `
      <div class="field-group" style="margin-bottom:12px;">
        <label for="revBookSelect">Pilih Judul Buku yang Ingin Diulas</label>
        <select class="form-control" id="revBookSelect">
          ${reviewableBooks.map((b) => `<option value="${b.id}" ${b.id === book.id ? "selected" : ""}>[${escapeXml(b.category)}] ${escapeXml(b.title)} — ${escapeXml(b.author)}</option>`).join("")}
        </select>
      </div>
    ` : "";

    document.getElementById("rakModalTitle").textContent = pickerMode ? "Tulis Ulasan Buku — Rak Aksara" : `Ulasan Pembaca — ${book.title}`;
    document.getElementById("rakModalBody").innerHTML = `
      ${pickerHtml}
      <div style="margin-bottom:16px;">${existingHtml}</div>
      <form id="bookReviewForm" style="display:grid;gap:10px;border-top:1px solid var(--border);padding-top:14px;">
        <div class="field-group">
          <label for="revName">Nama Anda</label>
          <input class="form-control" id="revName" type="text" required placeholder="Contoh: Nadia" />
        </div>
        <div class="field-group">
          <label for="revRating">Penilaian Bintang</label>
          <select class="form-control" id="revRating">
            <option value="5">5 - Sangat Bagus</option>
            <option value="4">4 - Bagus</option>
            <option value="3">3 - Cukup</option>
            <option value="2">2 - Kurang</option>
            <option value="1">1 - Buruk</option>
          </select>
        </div>
        <div class="field-group">
          <label for="revText">Ulasan Singkat</label>
          <textarea class="form-control" id="revText" rows="3" required placeholder="Tulis kesan Anda terhadap isi atau kemasan buku..."></textarea>
        </div>
        <button class="btn btn-ember" type="submit">Kirim Ulasan</button>
      </form>
    `;

    document.getElementById("revBookSelect")?.addEventListener("change", (e) => {
      activeId = Number(e.target.value);
      renderModalContent();
    });

    document.getElementById("bookReviewForm").addEventListener("submit", (e) => {
      e.preventDefault();
      const map = getReviewsMap();
      map[book.id] = map[book.id] || [];
      map[book.id].unshift({
        name: document.getElementById("revName").value.trim(),
        rating: Number(document.getElementById("revRating").value),
        text: document.getElementById("revText").value.trim()
      });
      saveReviewsMap(map);
      const updated = getBookStats(book);
      document.querySelectorAll(`[data-rating-score="${book.id}"]`).forEach((el) => (el.textContent = updated.avgRating));
      document.querySelectorAll(`[data-rating-count="${book.id}"]`).forEach((el) => (el.textContent = updated.totalCount));
      renderHomeLatestReviews();
      if (document.getElementById("detailReviewsList")) {
        const listEl = document.getElementById("detailReviewsList");
        listEl.innerHTML = updated.userReviews.map((r) => `<div style="padding:10px 12px;background:var(--bg-soft);border:1px solid var(--border);border-radius:10px;font-size:0.86rem;"><strong>${escapeXml(r.name)}</strong> &bull; <span style="color:var(--gold);">${"&#9733;".repeat(r.rating)}</span><div style="margin-top:3px;color:var(--text-muted);">${escapeXml(r.text)}</div></div>`).join("");
      }
      closeRakModal();
      showToast("Terima kasih! Ulasan Anda berhasil ditambahkan.");
    });
  }

  renderModalContent();
  document.getElementById("rakModalBackdrop").classList.add("open");
}

/** Formats a complete WhatsApp confirmation message including all purchased book titles. */
function buildOrderWhatsAppText(order, intro = "Halo Admin Rak Aksara, saya ingin konfirmasi pesanan:") {
  const itemLines = (order.items || []).map((i, idx) =>
    `${idx + 1}. ${i.title} (${i.qty}x @ ${formatRupiah(i.price)} = ${formatRupiah(i.price * i.qty)})`
  );
  const lines = [
    intro,
    order.invNo || order.orderId ? `No. Invoice: ${order.invNo || order.orderId}` : "",
    order.customerName ? `Nama: ${order.customerName}` : "",
    order.customerWa ? `No. WA: ${order.customerWa}` : "",
    order.customerAddress ? `Alamat: ${order.customerAddress}` : "",
    "",
    "Daftar Buku yang Dibeli:",
    ...(itemLines.length ? itemLines : ["- (Belum ada item)"]),
    "",
    order.discount > 0 ? `Diskon Voucher (${order.voucherCode || STORE_CONFIG.promoCode}): -${formatRupiah(order.discount)}` : "",
    order.courier ? `Kurir: ${order.courier}` : "",
    order.shipReady ? `Ongkos Kirim${order.shipZone ? ` (${order.shipZone})` : ""}: ${order.shipFee === 0 ? "Gratis (Rp 0)" : formatRupiah(order.shipFee)}` : "",
    order.paymentMethod ? `Metode Bayar: ${order.paymentMethod}` : "",
    order.isGift ? `Kemasan Kado: Ya (${order.giftNote || "Kartu ucapan"})` : "",
    order.resiCode ? `No. Referensi Pesanan: ${order.resiCode}` : "",
    `Total Pembayaran: ${formatRupiah(order.grandTotal)}`
  ].filter((line, i, arr) => line !== "" || (i > 0 && arr[i - 1] !== ""));
  return lines.join("\n").trim();
}

/* ---------- QRIS PAYMENT & DIRECT WHATSAPP CHECKOUT MODAL ---------- */
function openQrisCheckoutModal(cartItems, isGift, giftNote, onPaidCallback, checkoutOpts = {}) {
  let subtotal = 0;
  const detailedItems = cartItems.map((ci) => {
    const b = BOOKS.find((x) => x.id === ci.id);
    const price = typeof ci.unitPrice === "number" ? ci.unitPrice : getEffectivePrice(b);
    const titleLabel = ci.bundleLabel ? `${b.title} (${ci.bundleLabel})` : b.title;
    subtotal += price * ci.qty;
    return { id: b.id, title: titleLabel, author: b.author, qty: ci.qty, price };
  });
  const voucherInfo = evaluateVoucher(checkoutOpts.voucherCode, subtotal);
  const discount = voucherInfo.discount;
  const giftFee = isGift ? STORE_CONFIG.giftWrapFee : 0;
  const shipFee = Number(checkoutOpts.shipFee || 0);
  const shipReady = Boolean(checkoutOpts.shipReady || shipFee > 0 || checkoutOpts.courierLabel);
  const courierLabel = checkoutOpts.courierLabel || "Ambil di Kampus USH / Reguler";
  const grandTotal = Math.max(0, subtotal - discount + giftFee + shipFee);
  const orderId = `RA-QRIS-${Math.floor(100000 + Math.random() * 900000)}`;
  const invNo = `INV-${orderId}`;
  const resiCode = `RA-JNE-${Math.floor(100000 + Math.random() * 900000)}`;
  const nowStr = new Date().toLocaleString("id-ID", { dateStyle: "medium", timeStyle: "short" });

  const orderRecord = {
    orderId, invNo, resiCode, createdAt: nowStr,
    customerName: "Pelanggan Rak Aksara",
    courier: courierLabel,
    paymentMethod: "QRIS (Arcella's store - ShopeePay / All Payment)",
    isGift, giftNote: giftNote || "",
    items: detailedItems, subtotal, discount, voucherCode: voucherInfo.isValid ? voucherInfo.code : "", shipFee, giftFee, grandTotal,
    status: "Menunggu Konfirmasi WhatsApp",
    steps: [
      `[Dibuat] Pesanan ${orderId} dicatat pada ${nowStr}.`,
      `[Pembayaran QRIS] Scan QRIS Arcella's store sesuai nominal ${formatRupiah(grandTotal)} lalu kirim bukti ke WhatsApp Admin.`
    ]
  };

  let orderSaved = false;
  function commitOrderOnce() {
    if (orderSaved) return;
    orderSaved = true;
    const orders = getOrders();
    orders.unshift(orderRecord);
    saveOrders(orders);
    if (!checkoutOpts.keepCart) saveCart([]);
    if (typeof onPaidCallback === "function") onPaidCallback(orderRecord);
  }

  const waHref = `https://wa.me/${STORE_CONFIG.whatsapp}?text=${encodeURIComponent(
    buildOrderWhatsAppText(orderRecord, "Halo Admin Rak Aksara, saya ingin melakukan pembayaran & konfirmasi pesanan via QRIS:")
  )}`;

  document.getElementById("rakModalTitle").textContent = "Pembayaran QRIS & Konfirmasi WhatsApp — Arcella's store";
  document.getElementById("rakModalBody").innerHTML = `
    <div style="display:grid;grid-template-columns:270px 1fr;gap:22px;align-items:start;">
      <div style="background:var(--bg-soft);border:1px solid var(--border);border-radius:14px;padding:16px;text-align:center;">
        <div style="font-size:0.75rem;color:var(--text-light);font-weight:700;">QRIS &bull; NMID: ID1024326013553</div>
        <div style="font-weight:700;margin:4px 0 2px;">ARCELLA'S STORE</div>
        <div style="font-size:0.76rem;color:var(--text-muted);margin-bottom:10px;">Kode Pesanan: ${orderId}</div>
        <div id="qrisGraphicBox" style="background:#fff;padding:8px;border-radius:12px;display:inline-block;border:1px solid var(--border);box-shadow:var(--shadow-soft);">
          <img src="assets/qris-arcella.jpg" alt="QRIS Pembayaran Arcella's store (NMID ID1024326013553)" style="width:196px;max-width:100%;height:auto;border-radius:8px;display:block;margin:0 auto;" />
        </div>
        <div style="margin-top:12px;font-size:0.8rem;color:var(--text-muted);">Total Tagihan Belanja (Nominal QRIS)</div>
        <div style="font-size:1.38rem;font-weight:700;color:var(--gold);">${formatRupiah(grandTotal)}</div>
        <div style="font-size:0.74rem;color:var(--text-light);margin-top:4px;">Transfer sesuai total tagihan: <strong>${formatRupiah(grandTotal)}</strong> lalu lanjutkan ke WhatsApp Admin.</div>
      </div>

      <div>
        <h3 style="font-family:var(--font-serif);margin:0 0 10px;">Pindai QRIS &amp; Konfirmasi Langsung ke WhatsApp</h3>
        <div style="background:var(--bg-soft);border-radius:10px;padding:12px;font-size:0.84rem;margin-bottom:14px;">
          ${detailedItems.map((i) => `<div style="display:flex;justify-content:space-between;padding:3px 0;"><span>${i.title} &times; ${i.qty}</span><strong>${formatRupiah(i.price * i.qty)}</strong></div>`).join("")}
          ${discount > 0 ? `<div style="display:flex;justify-content:space-between;padding:3px 0;color:var(--success);"><span>Diskon Voucher (${voucherInfo.code})</span><strong>-${formatRupiah(discount)}</strong></div>` : ""}
          ${shipReady ? `<div style="display:flex;justify-content:space-between;padding:3px 0;color:var(--text-muted);"><span>Pengiriman (${courierLabel})</span><strong>${shipFee === 0 ? "Gratis (Rp 0)" : formatRupiah(shipFee)}</strong></div>` : ""}
          ${isGift ? `<div style="display:flex;justify-content:space-between;padding:3px 0;color:var(--gold);"><span>Kemasan Kado &amp; Kartu Ucapan</span><strong>${formatRupiah(giftFee)}</strong></div>` : ""}
        </div>

        <ul class="resi-timeline" id="qrisStatusList" style="margin-bottom:16px;">
          <li><strong>1. Pesanan Dicatat</strong> &mdash; ${orderId} (${nowStr})</li>
          <li><strong>2. Scan QRIS Arcella's store</strong> &mdash; Masukkan nominal <strong>${formatRupiah(grandTotal)}</strong></li>
          <li><strong>3. Bayar &amp; Konfirmasi via WhatsApp</strong> &mdash; Kirim pesanan &amp; bukti bayar langsung ke Admin (<code>0851-6978-3314</code>)</li>
        </ul>

        <div id="qrisActionArea" style="display:grid;gap:10px;">
          <a class="btn btn-ember" id="qrisDirectWaBtn" target="_blank" rel="noopener" href="${waHref}">Bayar &amp; Konfirmasi ke WhatsApp</a>
          <button class="btn btn-gold" type="button" id="openInvoiceFromQrisBtn">Lihat &amp; Unduh Invoice (PDF)</button>
        </div>
      </div>
    </div>
  `;

  document.getElementById("qrisDirectWaBtn").addEventListener("click", () => {
    commitOrderOnce();
    showToast(`Pesanan ${orderId} diarahkan ke WhatsApp Admin.`);
  });

  document.getElementById("openInvoiceFromQrisBtn").addEventListener("click", () => {
    commitOrderOnce();
    openInvoiceModal(orderRecord);
  });

  document.getElementById("rakModalBackdrop").classList.add("open");
}

/** Builds the cute bookstore receipt HTML shared by modal and checkout invoices. */
function buildCuteInvoiceHtml(order, opts = {}) {
  const boxId = opts.boxId || "printableInvoice";
  const showTimeline = Boolean(opts.showTimeline);
  const statusText = order.status || "Lunas";
  const isPaid = String(statusText).toLowerCase().includes("lunas");
  const bookBuddySvg = `
    <svg width="42" height="42" viewBox="0 0 64 64" aria-hidden="true">
      <rect x="10" y="10" width="44" height="46" rx="10" fill="#E5B85B" stroke="#3B2923" stroke-width="2.5"/>
      <rect x="10" y="10" width="9" height="46" rx="4" fill="#D67349" stroke="#3B2923" stroke-width="2"/>
      <circle cx="29" cy="30" r="4.5" fill="none" stroke="#3B2923" stroke-width="2.2"/>
      <circle cx="43" cy="30" r="4.5" fill="none" stroke="#3B2923" stroke-width="2.2"/>
      <line x1="33.5" y1="30" x2="38.5" y2="30" stroke="#3B2923" stroke-width="2"/>
      <circle cx="29" cy="30" r="1.4" fill="#3B2923"/>
      <circle cx="43" cy="30" r="1.4" fill="#3B2923"/>
      <circle cx="24" cy="36" r="2.3" fill="#F08A7B" opacity="0.75"/>
      <circle cx="48" cy="36" r="2.3" fill="#F08A7B" opacity="0.75"/>
      <path d="M32 37 Q36 42 40 37" fill="none" stroke="#3B2923" stroke-width="2.2" stroke-linecap="round"/>
      <path d="M52 8 L54 12 L58 14 L54 16 L52 20 L50 16 L46 14 L50 12 Z" fill="#D67349"/>
    </svg>
  `;

  const itemsHtml = (order.items || []).map((i, idx) => {
    const matched = BOOKS.find((x) => (i.id && x.id === i.id) || x.title === i.title || String(i.title || "").startsWith(x.title));
    const authorName = i.author || (matched ? matched.author : "Koleksi Rak Aksara");
    return `
      <div class="invoice-cute-item">
        <div>
          <div style="font-weight:700;font-size:0.92rem;color:var(--text-main);">${idx + 1}. ${i.title}</div>
          <div style="font-size:0.79rem;color:var(--text-muted);margin-top:2px;">&#128214; ${authorName} &bull; ${formatRupiah(i.price)} / eks</div>
        </div>
        <div style="text-align:right;">
          <span class="invoice-cute-pill">&times; ${i.qty} eks</span>
          <div style="font-weight:700;color:var(--gold);margin-top:4px;font-size:0.92rem;">${formatRupiah(i.price * i.qty)}</div>
        </div>
      </div>
    `;
  }).join("");

  const qrisSection = String(order.paymentMethod || "").includes("QRIS") && !isPaid ? `
    <div style="background:var(--bg-soft);border:1px dashed var(--border-strong);padding:13px 15px;border-radius:14px;display:flex;align-items:center;gap:16px;margin-bottom:14px;flex-wrap:wrap;">
      <div style="background:#fff;padding:6px;border-radius:10px;border:1px solid var(--border);flex-shrink:0;">
        <img src="assets/qris-arcella.jpg" alt="QRIS Arcella's store (NMID ID1024326013553)" style="width:120px;height:auto;border-radius:6px;display:block;" />
      </div>
      <div style="font-size:0.84rem;flex:1;min-width:190px;">
        <div class="invoice-cute-pill" style="margin-bottom:6px;">&#128242; Scan QRIS di Sini ya!</div><br/>
        <strong>ShopeePay / GoPay / OVO / DANA / All Bank</strong><br/>
        Merchant: <strong>Arcella's store</strong> &bull; NMID: <code>ID1024326013553</code><br/>
        Nominal Tagihan QRIS: <strong style="color:var(--gold);font-size:1rem;">${formatRupiah(order.grandTotal)}</strong>
        <div style="font-size:0.76rem;color:var(--text-muted);margin-top:4px;">Sesuaikan nominal pembayaran QRIS dengan total tagihan belanja di atas.</div>
      </div>
    </div>
  ` : "";

  const barcodeBars = [2, 4, 1, 3, 2, 1, 4, 2, 3, 1, 2, 4, 1, 2, 3, 1, 4, 2, 1, 3, 2]
    .map((w) => `<span style="width:${w * 1.6}px;"></span>`)
    .join("");

  return `
    <div id="${boxId}" class="invoice-box" ${boxId === "modalPrintableInvoice" ? 'style="margin-top:0;"' : ""}>
      <div class="invoice-cute-banner">
        <div class="invoice-cute-brand">
          <div class="invoice-cute-mascot">${bookBuddySvg}</div>
          <div>
            <div class="invoice-cute-pill">&#10024; STRUK GEMAS RAK AKSARA</div>
            <h2 style="font-family:var(--font-serif);margin:6px 0 2px;font-size:1.38rem;">${STORE_CONFIG.name} &mdash; Buku Pilihanmu!</h2>
            <div style="font-size:0.8rem;color:var(--text-muted);">${STORE_CONFIG.tagline} &bull; Jl. Ir. Soekarno No. 69, Solo Baru</div>
          </div>
        </div>
        <div style="text-align:right;font-size:0.84rem;">
          <span class="tag ${isPaid ? "tag-malibu" : "tag-gold"}" id="invoiceStatusBadge">${isPaid ? "&#10004; " : "&#10024; "}${statusText}</span><br/>
          <strong style="display:inline-block;margin-top:6px;font-size:0.95rem;">${order.invNo || order.orderId}</strong><br/>
          <span style="font-size:0.78rem;color:var(--text-muted);">${order.createdAt || ""}</span>
        </div>
      </div>

      <div class="invoice-cute-info-grid">
        <div class="invoice-cute-info-card">
          <strong>&#127968; Info Pemesan</strong><br/>
          Nama: <strong>${order.customerName || "Pelanggan Rak Aksara"}</strong><br/>
          ${order.customerWa ? `WhatsApp: ${order.customerWa}<br/>` : ""}
          ${order.customerAddress ? `Alamat: ${order.customerAddress}` : `No. Pesanan: ${order.orderId}`}
        </div>
        <div class="invoice-cute-info-card">
          <strong>&#128666; Pengiriman &amp; Pembayaran</strong><br/>
          Kurir: <strong>${order.courier || "JNE Reguler"}</strong><br/>
          No. Resi: <strong style="color:var(--gold);">${order.resiCode}</strong><br/>
          Bayar: ${order.paymentMethod || "QRIS"}<br/>
          Kado: ${order.isGift ? `&#127873; Ya (${order.giftNote || "Kartu ucapan manis"})` : "&#128218; Packing Rapi Standar"}
        </div>
      </div>

      ${qrisSection}

      <div style="font-size:0.82rem;font-weight:700;color:var(--gold);margin-bottom:8px;">&#128214; Daftar Buku yang Dibeli (${(order.items || []).length} Judul):</div>
      <div class="invoice-cute-items">${itemsHtml}</div>

      <div class="invoice-ticket-divider"></div>

      <div style="display:grid;gap:6px;font-size:0.88rem;">
        <div style="display:flex;justify-content:space-between;"><span>&#128218; Subtotal Buku</span><strong>${formatRupiah(order.subtotal || order.grandTotal)}</strong></div>
        ${order.discount > 0 ? `<div style="display:flex;justify-content:space-between;color:var(--success);"><span>&#127903;&#65039; Diskon Voucher${order.voucherCode ? ` (${order.voucherCode})` : ""}</span><strong>-${formatRupiah(order.discount)}</strong></div>` : ""}
        ${typeof order.shipFee === "number" && order.shipFee > 0 ? `<div style="display:flex;justify-content:space-between;"><span>&#128666; Ongkos Kirim</span><strong>${formatRupiah(order.shipFee)}</strong></div>` : ""}
        ${typeof order.giftFee === "number" && order.giftFee > 0 ? `<div style="display:flex;justify-content:space-between;"><span>&#127872; Kemasan Kado Cantik</span><strong>${formatRupiah(order.giftFee)}</strong></div>` : ""}
      </div>

      <div class="invoice-cute-grand-box">
        <span style="font-weight:700;font-size:0.95rem;">&#128155; Total Pembayaran</span>
        <strong style="font-size:1.3rem;color:var(--gold);font-family:var(--font-serif);">${formatRupiah(order.grandTotal)}</strong>
      </div>

      ${showTimeline ? `
        <div style="margin-top:16px;border-top:1px dashed var(--border);padding-top:14px;">
          <strong>&#128230; Pelacakan Resi (${order.resiCode}):</strong>
          <ul class="resi-timeline" id="resiTimeline">
            <li><strong>[Dibuat]</strong> Pesanan ${order.orderId} dicatat manis oleh sistem Rak Aksara.</li>
          </ul>
        </div>
      ` : ""}

      <div class="invoice-cute-footer">
        <div>&#128214; Terima kasih sudah berteman dengan halaman baru dari <strong>Rak Aksara</strong>! &#9749;&#10024;</div>
        <div class="invoice-barcode" aria-hidden="true">${barcodeBars}</div>
      </div>
    </div>
  `;
}

/** Opens a clean print-ready invoice view for saving directly as PDF. */
function saveCuteInvoiceAsPdf(order, containerId) {
  const el = document.getElementById(containerId);
  if (!el) return;
  const styles = `@page{size:A4;margin:14mm}body{font-family:system-ui,-apple-system,sans-serif;max-width:740px;margin:0 auto;padding:12px;background:#FFFDF9;color:#3B2923;--text-main:#3B2923;--text-muted:#7A6258;--gold:#B87D20;--ember:#D67349;--success:#2F7D4D;--bg-soft:#F6EFE4;--bg-card:#FFFFFF;--border:#E2D3C1;--border-strong:#CFB99F;-webkit-print-color-adjust:exact;print-color-adjust:exact}.invoice-box{border:2px dashed #D6A84F;border-radius:20px;padding:24px;background:#FFFDF9}.invoice-cute-banner{display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:12px;background:#FDF4E3;border:1px solid #E2D3C1;border-radius:14px;padding:14px 16px;margin-bottom:14px}.invoice-cute-brand{display:flex;align-items:center;gap:12px}.invoice-cute-pill{display:inline-block;padding:3px 10px;border-radius:999px;background:#FCEFD2;border:1px solid #E2C686;color:#9A6312;font-size:12px;font-weight:700}.invoice-cute-info-grid{display:grid;grid-template-columns:1fr 1fr;gap:12px;margin-bottom:14px}.invoice-cute-info-card{background:#FAF4EA;border:1px solid #E2D3C1;border-radius:12px;padding:12px;font-size:13px}.invoice-cute-items{display:grid;gap:8px;margin-bottom:12px}.invoice-cute-item{display:grid;grid-template-columns:1fr auto;gap:12px;align-items:center;background:#FAF4EA;border:1px solid #E2D3C1;border-radius:10px;padding:10px 14px}.invoice-ticket-divider{border-top:2px dashed #CFB99F;margin:16px 0}.invoice-cute-grand-box{margin-top:8px;padding:12px 16px;border-radius:12px;background:#FDF4E3;border:1px solid #D6A84F;display:flex;justify-content:space-between;align-items:center}.invoice-cute-footer{margin-top:14px;padding-top:12px;border-top:1px dashed #E2D3C1;text-align:center;font-size:13px;color:#7A6258}.invoice-barcode{display:none}.no-print{display:none!important}`;
  const docTitle = `Invoice-${order.orderId || order.invNo || "Rak-Aksara"}`;
  const baseHref = window.location.href;
  const win = window.open("", "_blank", "width=840,height=900");
  if (win) {
    win.document.write(`<!DOCTYPE html><html lang="id"><head><meta charset="UTF-8"><base href="${baseHref}"><title>${docTitle}</title><style>${styles}</style></head><body><div class="invoice-box">${el.innerHTML}</div><script>window.addEventListener("load",()=>setTimeout(()=>window.print(),250));</script></body></html>`);
    win.document.close();
    showToast("Pilih 'Save as PDF / Simpan sebagai PDF' pada jendela cetak.");
  } else {
    window.print();
    showToast("Pilih 'Save as PDF' di dialog cetak browser.");
  }
}

function openInvoiceModal(order) {
  document.getElementById("rakModalTitle").textContent = "Invoice & Struk Gemas — Rak Aksara ✨";
  const waText = buildOrderWhatsAppText(order, "Halo Admin Rak Aksara, berikut rincian invoice pesanan saya:");

  document.getElementById("rakModalBody").innerHTML = `
    ${buildCuteInvoiceHtml(order, { boxId: "modalPrintableInvoice", showTimeline: false })}
    <div style="display:flex;flex-wrap:wrap;gap:8px;margin-top:16px;">
      <button class="btn btn-gold btn-sm" type="button" id="modalDownloadInvBtn">Unduh Invoice (PDF)</button>
      <button class="btn btn-outline btn-sm" type="button" id="modalCopyInvBtn">Salin Struk</button>
      <a class="btn btn-ember btn-sm" target="_blank" rel="noopener" href="https://wa.me/${STORE_CONFIG.whatsapp}?text=${encodeURIComponent(waText)}">Kirim ke WhatsApp</a>
      <a class="btn btn-malibu btn-sm" href="shipping.html?resi=${encodeURIComponent(order.orderId)}">Lacak Pengiriman</a>
    </div>
  `;

  document.getElementById("modalDownloadInvBtn").addEventListener("click", () => {
    saveCuteInvoiceAsPdf(order, "modalPrintableInvoice");
  });

  document.getElementById("modalCopyInvBtn").addEventListener("click", () => {
    navigator.clipboard?.writeText(waText).catch(() => {});
    showToast("Teks struk berhasil disalin!");
  });

  document.getElementById("rakModalBackdrop").classList.add("open");
}

/* ---------- SHARED CARD RENDERER ---------- */
function renderBookCard(book) {
  const wishlist = getWishlist();
  const isWished = wishlist.includes(book.id);
  const effectivePrice = getEffectivePrice(book);
  const discPct = getDiscountPercent(book);
  const coverSrc = getBookCoverUrl(book);
  const stats = getBookStats(book);

  const badges = [];
  if (book.isPreOrder) badges.push(`<span class="tag tag-malibu">Pre-Order</span>`);
  if (discPct > 0) badges.push(`<span class="tag tag-ember">Discount -${discPct}%</span>`);
  if (book.isBestSeller) badges.push(`<span class="tag tag-gold">Best Seller</span>`);
  if (book.isNewArrival && !book.isPreOrder) badges.push(`<span class="tag tag-espresso">New Arrivals</span>`);

  const actionLabel = book.isPreOrder ? "Ikut Pre-Order" : "+ Keranjang";
  const stockLine = book.isPreOrder
    ? `<div class="book-stock-line po">Pre-Order &bull; ${book.poQuota || 50} kuota tersedia</div>`
    : `<div class="book-stock-line">Stok Tersedia (${book.stock}) &bull; ${book.soldCount.toLocaleString("id-ID")} terjual</div>`;

  return `
    <article class="book-card">
      <div class="book-cover-wrap">
        <a href="detail.html?id=${book.id}">
          <img src="${coverSrc}" alt="Sampul buku ${escapeXml(book.title)}" loading="lazy" onerror="fallbackBookCover(this, ${book.id})" />
        </a>
        <div class="book-badges">${badges.slice(0, 2).join("")}</div>
        <button class="wishlist-fab ${isWished ? "active" : ""}" type="button" data-wish-btn="${book.id}" onclick="toggleWishlist(${book.id})" aria-label="Simpan ${escapeXml(book.title)} ke favorit">
          ${isWished ? "&#9829;" : "&#9825;"}
        </button>
      </div>
      <div class="book-cat-label">${book.category} &bull; ${book.publisher}</div>
      <h3 class="book-title"><a href="detail.html?id=${book.id}">${book.title}</a></h3>
      <p class="book-author"><span class="book-author-underline">${book.author}</span> &bull; ${book.year} &bull; ${book.pages} hlm</p>
      ${book.isPreOrder
        ? `<div class="book-rating-pill book-rating-po">&#9203; Pre-Order &bull; Ulasan belum dibuka</div>`
        : `<div class="book-rating-pill">
            <span class="star-icon">&#9733;</span>
            <span class="star-score" data-rating-score="${book.id}">${stats.avgRating}</span>
            <span>(<span data-rating-count="${book.id}">${stats.totalCount}</span> ulasan)</span>
            <span>&bull;</span>
            <button class="book-review-trigger" type="button" onclick="openReviewModal(${book.id})">&#9997;&#65039; Tulis Ulasan</button>
          </div>`}
      <div class="book-price-box">
        <span class="price-now">${formatRupiah(effectivePrice)}</span>
        ${discPct > 0 ? `<span class="price-old">${formatRupiah(book.price)}</span>` : ""}
      </div>
      ${stockLine}
      <div class="book-btn-grid">
        <button class="card-btn-sub" type="button" onclick="openQuickPreview(${book.id})">&#128065; Quick Preview</button>
        <a class="card-btn-sub" href="detail.html?id=${book.id}">Detail</a>
      </div>
      <button class="card-btn-cart" style="width:100%;" type="button" onclick="addToCart(${book.id})">${actionLabel}</button>
    </article>
  `;
}

function renderQuotaProgressHtml(book) {
  const quota = Math.max(5, Number(book.poQuota || 35));
  const totalSlot = Math.max(quota + 40 + (book.id % 20), 60);
  const filledPct = Math.min(92, Math.max(35, Math.round(((totalSlot - quota) / totalSlot) * 100)));
  return `
    <div class="po-quota-wrap">
      <div style="display:flex;justify-content:space-between;font-size:0.74rem;color:var(--text-muted);">
        <span>Kuota terisi ${filledPct}%</span>
        <strong style="color:var(--malibu);">Sisa ${quota} eks</strong>
      </div>
      <div class="po-quota-bar"><div class="po-quota-fill" style="width:${filledPct}%;"></div></div>
    </div>
  `;
}

function renderPreorderCard(book) {
  const effectivePrice = getEffectivePrice(book);
  const coverSrc = getBookCoverUrl(book);

  return `
    <article class="po-book-card" data-po-card="${book.id}" onclick="window.__selectPreorderBook(${book.id})" style="cursor:pointer;">
      <div class="po-book-cover">
        <img src="${coverSrc}" alt="Sampul Pre-Order ${escapeXml(book.title)}" loading="lazy" onerror="fallbackBookCover(this, ${book.id})" />
        <div class="book-badges"><span class="tag tag-malibu">Pre-Order</span></div>
      </div>
      <div class="book-cat-label">${book.category}</div>
      <h3 class="book-title">${book.title}</h3>
      <p class="book-author"><span class="book-author-underline">${book.author}</span> &bull; ${book.publisher}</p>
      <div class="book-stock-line po">${book.poEstimate || "Segera Terbit"}</div>
      ${renderQuotaProgressHtml(book)}
      <div class="book-price-box">
        <span class="price-now">Mulai ${formatRupiah(effectivePrice)}</span>
      </div>
      <button class="card-btn-cart" style="width:100%;" type="button" onclick="event.stopPropagation();window.__selectPreorderBook(${book.id});">Pilih Paket Pre-Order</button>
    </article>
  `;
}

/* ---------- SHARED HEADER, THEME TOGGLE & FOOTER ---------- */
function applyTheme(theme, persist = true) {
  const target = theme === "light" ? "light" : "dark";
  document.documentElement.setAttribute("data-theme", target);
  if (persist) localStorage.setItem("rakAksaraTheme", target);
  document.querySelectorAll(".js-theme-toggle").forEach((btn) => {
    btn.innerHTML = target === "dark" ? "&#9728;&#65039; Terang" : "&#127769; Gelap";
  });
}

function getDevicePreferredTheme() {
  return window.matchMedia?.("(prefers-color-scheme: light)")?.matches ? "light" : "dark";
}

function initLayout() {
  const savedTheme = localStorage.getItem("rakAksaraTheme");
  applyTheme(savedTheme || getDevicePreferredTheme(), false);
  window.matchMedia?.("(prefers-color-scheme: light)")?.addEventListener?.("change", (e) => {
    if (!localStorage.getItem("rakAksaraTheme")) applyTheme(e.matches ? "light" : "dark", false);
  });
  document.querySelectorAll(".js-theme-toggle").forEach((btn) => {
    btn.addEventListener("click", () => {
      const next = document.documentElement.getAttribute("data-theme") === "dark" ? "light" : "dark";
      applyTheme(next, true);
    });
  });

  document.querySelectorAll(".js-student-name").forEach((el) => (el.textContent = STUDENT_INFO.name));
  document.querySelectorAll(".js-student-nim").forEach((el) => (el.textContent = STUDENT_INFO.nim));
  document.querySelectorAll(".js-student-badge").forEach((el) => {
    el.textContent = `${STUDENT_INFO.name} | NIM: ${STUDENT_INFO.nim}`;
  });

  // Populate header search category select
  const headerSearchCat = document.getElementById("headerSearchCategory");
  if (headerSearchCat && headerSearchCat.options.length <= 1) {
    CATEGORIES.forEach((c) => {
      const opt = document.createElement("option");
      opt.value = c.name;
      opt.textContent = c.name;
      headerSearchCat.appendChild(opt);
    });
  }

  const path = window.location.pathname.split("/").pop() || "index.html";
  document.querySelectorAll(".nav-link").forEach((link) => {
    if (link.getAttribute("href") === path) link.classList.add("active");
  });

  const menuBtn = document.getElementById("mobileMenuBtn");
  const mainNav = document.getElementById("mainNav");
  if (menuBtn && mainNav) {
    menuBtn.addEventListener("click", () => mainNav.classList.toggle("open"));
  }

  const headerSearchForm = document.getElementById("headerSearchForm");
  if (headerSearchForm) {
    headerSearchForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const q = (document.getElementById("headerSearchInput")?.value || "").trim();
      const cat = document.getElementById("headerSearchCategory")?.value || "Semua";
      const sp = new URLSearchParams();
      if (q) sp.set("q", q);
      if (cat && cat !== "Semua") sp.set("cat", cat);
      window.location.href = `menu.html${sp.toString() ? `?${sp.toString()}` : ""}`;
    });
  }

  ensureGlobalModals();
  updateBadges();
}

/* ---------- HOME PAGE: SLIDER PRE-ORDER, EXPANDABLE GRIDS, PETA TOKO & BULETIN ---------- */
function initPreorderSlider() {
  const host = document.getElementById("homePreorderSlider");
  if (!host) return;
  const poBooks = BOOKS.filter((b) => b.isPreOrder).sort((a, b) => ((b.poPackages ? 1 : 0) - (a.poPackages ? 1 : 0)));
  if (!poBooks.length) return;
  let currentIndex = 0;

  const slidesHtml = poBooks.map((b, i) => `
    <div class="po-slide">
      <div>
        <div class="po-eyebrow-row">
          <span class="po-eyebrow">Pre-Order Terbitan Terbaru &bull; ${i + 1} dari ${poBooks.length}</span>
          <span class="po-cat-pill">${b.category}</span>
        </div>
        <h2>${b.title}</h2>
        <p class="po-meta">${b.author} &bull; ${b.publisher} &bull; ${b.subcategory || b.category} &bull; ${b.poEstimate || "Estimasi Kirim Segera"}</p>
        <p class="po-desc">${b.description}</p>
        <div class="po-price-line">
          <span class="po-price-val">Mulai ${formatRupiah(getEffectivePrice(b))}</span>
          <span class="po-bonus-note">${b.poBonus || "Bonus Pembatas Buku"} &bull; Sisa kuota ${b.poQuota || 50} eks</span>
        </div>
        <div style="max-width:340px;margin:-8px 0 18px;">${renderQuotaProgressHtml(b)}</div>
        <div class="po-cta-row">
          <a class="btn btn-gold" href="preorder.html?book=${b.id}">Pilih Paket Pre-Order &rarr;</a>
          <a class="btn po-btn-secondary" href="preorder.html">Lihat Semua Pre-Order</a>
        </div>
      </div>
      <div>
        <div class="po-cover-box">
          <a href="detail.html?id=${b.id}"><img src="${getBookCoverUrl(b)}" alt="Sampul Pre-Order ${escapeXml(b.title)}" /></a>
          <span class="po-cover-badge">Pre-Order</span>
        </div>
      </div>
    </div>
  `).join("");

  const dotsHtml = poBooks.map((_, idx) => `<button class="po-dot ${idx === 0 ? "active" : ""}" type="button" data-po-dot="${idx}" aria-label="Slide ${idx + 1}"></button>`).join("");

  host.innerHTML = `
    <div class="po-carousel-wrap" id="poCarouselWrap">
      <button class="po-arrow prev" type="button" id="poPrevBtn" aria-label="Slide sebelumnya">&#8249;</button>
      <div class="po-track" id="poTrack">${slidesHtml}</div>
      <button class="po-arrow next" type="button" id="poNextBtn" aria-label="Slide berikutnya">&#8250;</button>
      <div class="po-dots">${dotsHtml}</div>
    </div>
  `;

  const track = document.getElementById("poTrack");
  const dots = host.querySelectorAll(".po-dot");
  const wrap = document.getElementById("poCarouselWrap");

  function goToSlide(idx) {
    currentIndex = (idx + poBooks.length) % poBooks.length;
    track.style.transform = `translateX(-${currentIndex * 100}%)`;
    dots.forEach((d, i) => d.classList.toggle("active", i === currentIndex));
  }

  document.getElementById("poPrevBtn").addEventListener("click", () => goToSlide(currentIndex - 1));
  document.getElementById("poNextBtn").addEventListener("click", () => goToSlide(currentIndex + 1));
  dots.forEach((dot) => dot.addEventListener("click", () => goToSlide(Number(dot.dataset.poDot))));

  let autoTimer = setInterval(() => goToSlide(currentIndex + 1), 5500);
  wrap.addEventListener("mouseenter", () => clearInterval(autoTimer));
  wrap.addEventListener("mouseleave", () => {
    clearInterval(autoTimer);
    autoTimer = setInterval(() => goToSlide(currentIndex + 1), 5500);
  });

  // Touch swipe support for smooth mobile slider interaction
  let touchStartX = 0;
  wrap.addEventListener("touchstart", (e) => {
    touchStartX = e.changedTouches[0].clientX;
  }, { passive: true });
  wrap.addEventListener("touchend", (e) => {
    const diff = e.changedTouches[0].clientX - touchStartX;
    if (Math.abs(diff) > 45) {
      goToSlide(diff < 0 ? currentIndex + 1 : currentIndex - 1);
    }
  }, { passive: true });
}

function renderExpandableHomeSection(containerId, items, initialCount = 3) {
  const grid = document.getElementById(containerId);
  if (!grid) return;

  let expanded = false;
  const wrapId = containerId + "MoreWrap";
  let wrap = document.getElementById(wrapId);
  if (!wrap) {
    wrap = document.createElement("div");
    wrap.id = wrapId;
    wrap.className = "show-more-wrap";
    grid.insertAdjacentElement("afterend", wrap);
  }

  function paint() {
    const visible = expanded ? items : items.slice(0, initialCount);
    grid.innerHTML = visible.map(renderBookCard).join("");
    if (items.length > initialCount) {
      wrap.innerHTML = `<button class="show-more-btn" type="button">${expanded ? "Tampilkan Lebih Sedikit &#9652;" : `Selengkapnya (${items.length} Buku) &#9662;`}</button>`;
      wrap.querySelector("button").addEventListener("click", () => {
        expanded = !expanded;
        paint();
      });
    } else {
      wrap.innerHTML = "";
    }
  }
  paint();
}

function initStoreMap() {
  const host = document.getElementById("homeStoreMap");
  if (!host) return;

  let userPos = { x: 300, y: 224 };
  let filterType = "all";
  let query = "";
  let selectedId = STORE_LOCATIONS[0].id;

  function calcDistanceCampus(loc) {
    const px = Math.hypot(loc.x - userPos.x, loc.y - userPos.y);
    const meters = Math.round(px * 0.4);
    if (meters < 16) return "Di titik ini (~0 m)";
    const mins = Math.max(1, Math.round(meters / 65));
    return `~${meters} m (${mins} mnt jalan)`;
  }

  function renderMap() {
    const filtered = STORE_LOCATIONS.filter((l) => {
      const mType = filterType === "all" || l.type === filterType;
      const mQ =
        !query ||
        l.name.toLowerCase().includes(query) ||
        l.shortName.toLowerCase().includes(query) ||
        l.area.toLowerCase().includes(query) ||
        l.code.toLowerCase().includes(query);
      return mType && mQ;
    });

    const filteredIds = new Set(filtered.map((l) => l.id));

    const zoneSvg = STORE_LOCATIONS.map((loc) => {
      const isMatch = filteredIds.has(loc.id);
      const isSelected = loc.id === selectedId;
      const isLobby = loc.type === "lobby";
      const strokeCol = isSelected ? "var(--gold)" : isLobby ? "var(--ember)" : "var(--malibu)";
      const fillCol = isLobby ? "rgba(214, 115, 73, 0.16)" : "rgba(85, 184, 217, 0.15)";
      const pinCol = isLobby ? "#D67349" : "#55B8D9";
      const opacity = isMatch ? "1" : "0.3";
      const { x, y, w, h, label, sub } = loc.box;
      const cx = x + w / 2;

      return `
        <g class="ush-zone-group ${isSelected ? "active" : ""}" data-loc-id="${loc.id}" style="opacity:${opacity};">
          <rect class="ush-zone-box" x="${x}" y="${y}" width="${w}" height="${h}" rx="12" fill="${fillCol}" stroke="${strokeCol}" stroke-width="${isSelected ? 2.6 : 1.6}" />
          <text x="${cx}" y="${y + 27}" fill="var(--text-main)" font-family="system-ui, sans-serif" font-size="12.5" font-weight="800" letter-spacing="0.6" text-anchor="middle">${escapeXml(label)}</text>
          <text x="${cx}" y="${y + 44}" fill="var(--text-muted)" font-family="system-ui, sans-serif" font-size="9.5" font-weight="600" text-anchor="middle">${escapeXml(sub)}</text>
          <rect x="${cx - 34}" y="${loc.y - 10}" width="68" height="20" rx="10" fill="${pinCol}" />
          <text x="${cx}" y="${loc.y + 3}" fill="#14110F" font-family="system-ui, sans-serif" font-size="9.5" font-weight="800" text-anchor="middle">${escapeXml(loc.code)}</text>
        </g>
      `;
    }).join("");

    const activeLoc = STORE_LOCATIONS.find((l) => l.id === selectedId) || filtered[0] || STORE_LOCATIONS[0];

    const denahHtml = `
      <div class="ush-denah-head">
        <span class="ush-denah-badge">&#127979; DENAH KAMPUS USH &bull; SOLO BARU (2 AREA)</span>
        <span>Klik area untuk detail &bull; Klik jalur kosong untuk geser posisi Anda</span>
      </div>
      <svg class="ush-denah-svg" id="ushDenahSvg" viewBox="0 0 600 400" role="img" aria-label="Denah Lokasi Kampus Universitas Sugeng Hartono: Lobby Lantai 2 dan Pos Satpam Depan">
        <defs>
          <pattern id="ushGrid" width="24" height="24" patternUnits="userSpaceOnUse">
            <path d="M 24 0 L 0 0 0 24" fill="none" stroke="var(--border)" stroke-width="0.6" stroke-opacity="0.55" />
          </pattern>
        </defs>
        <rect width="600" height="400" fill="url(#ushGrid)" />

        <!-- Batas Area Kampus USH -->
        <rect x="26" y="18" width="548" height="332" rx="14" fill="none" stroke="var(--border-strong)" stroke-width="1.4" stroke-dasharray="6 4" />

        <!-- Kerangka Gedung Utama USH -->
        <rect x="44" y="34" width="512" height="162" rx="14" fill="var(--bg-soft)" fill-opacity="0.45" stroke="var(--border)" stroke-width="1.3" />
        <text x="300" y="55" fill="var(--text-main)" font-family="system-ui, sans-serif" font-size="11" font-weight="800" letter-spacing="0.9" text-anchor="middle">GEDUNG UTAMA UNIVERSITAS SUGENG HARTONO</text>
        <text x="300" y="70" fill="var(--text-light)" font-family="system-ui, sans-serif" font-size="9" text-anchor="middle">Area Perkuliahan, Perpustakaan &amp; Student Lounge</text>

        <!-- Sayap Kiri & Kanan Gedung Utama (Konteks Denah) -->
        <rect x="58" y="84" width="90" height="92" rx="10" fill="var(--bg-card)" stroke="var(--border)" stroke-width="1" />
        <text x="103" y="126" fill="var(--text-muted)" font-family="system-ui, sans-serif" font-size="9.5" font-weight="700" text-anchor="middle">Tangga</text>
        <text x="103" y="140" fill="var(--text-light)" font-family="system-ui, sans-serif" font-size="8.5" text-anchor="middle">Akses Lt. 2</text>

        <rect x="452" y="84" width="90" height="92" rx="10" fill="var(--bg-card)" stroke="var(--border)" stroke-width="1" />
        <text x="497" y="126" fill="var(--text-muted)" font-family="system-ui, sans-serif" font-size="9.5" font-weight="700" text-anchor="middle">Ruang Baca</text>
        <text x="497" y="140" fill="var(--text-light)" font-family="system-ui, sans-serif" font-size="8.5" text-anchor="middle">&amp; Kelas Lt. 2</text>

        <!-- Selasar Penghubung Gedung <-> Gerbang Depan -->
        <rect x="270" y="196" width="60" height="64" fill="var(--bg-card)" fill-opacity="0.55" stroke="var(--border)" stroke-width="1" stroke-dasharray="4 3" />
        <line x1="300" y1="176" x2="300" y2="260" stroke="var(--gold)" stroke-opacity="0.45" stroke-width="3" stroke-dasharray="5 4" />

        <!-- Area Parkir Barat & Timur Depan -->
        <rect x="44" y="260" width="126" height="74" rx="10" fill="var(--bg-card)" stroke="var(--border)" stroke-width="1" stroke-dasharray="4 3" />
        <text x="107" y="294" fill="var(--text-muted)" font-family="system-ui, sans-serif" font-size="9.5" font-weight="700" text-anchor="middle">Parkir Motor</text>
        <text x="107" y="309" fill="var(--text-light)" font-family="system-ui, sans-serif" font-size="8.5" text-anchor="middle">Area Depan Barat</text>

        <rect x="430" y="260" width="126" height="74" rx="10" fill="var(--bg-card)" stroke="var(--border)" stroke-width="1" stroke-dasharray="4 3" />
        <text x="493" y="294" fill="var(--text-muted)" font-family="system-ui, sans-serif" font-size="9.5" font-weight="700" text-anchor="middle">Parkir Mobil</text>
        <text x="493" y="309" fill="var(--text-light)" font-family="system-ui, sans-serif" font-size="8.5" text-anchor="middle">Area Depan Timur</text>

        <!-- Garis Jarak Posisi Anda ke Titik Terpilih -->
        <line x1="${userPos.x}" y1="${userPos.y}" x2="${activeLoc.x}" y2="${activeLoc.y}" stroke="var(--gold)" stroke-width="1.8" stroke-dasharray="5 4" stroke-opacity="0.85" />

        <!-- Jalan Raya Depan Kampus: Jl. Ir. Soekarno No. 69 -->
        <rect x="26" y="358" width="548" height="32" rx="8" fill="var(--bg-card)" stroke="var(--border-strong)" stroke-width="1.2" />
        <text x="300" y="378" fill="var(--gold)" font-family="system-ui, sans-serif" font-size="10.5" font-weight="700" letter-spacing="0.8" text-anchor="middle">JL. IR. SOEKARNO NO. 69 &bull; SOLO BARU, SUKOHARJO (GERBANG DEPAN)</text>

        <!-- 2 Zona Interaktif USH (Lobby Lt 2 & Pos Satpam Depan) -->
        ${zoneSvg}

        <!-- Kompas Utara -->
        <g transform="translate(562, 38)">
          <circle r="13" fill="var(--bg-card)" stroke="var(--border-strong)" stroke-width="1.2" />
          <text y="3.5" fill="var(--gold)" font-family="system-ui, sans-serif" font-size="10" font-weight="800" text-anchor="middle">U &#8593;</text>
        </g>

        <!-- Pin Posisi Anda -->
        <g transform="translate(${userPos.x}, ${userPos.y})" style="pointer-events:none;">
          <circle r="15" fill="var(--gold)" fill-opacity="0.24" />
          <circle r="7.5" fill="var(--gold)" stroke="#14110F" stroke-width="2" />
          <rect x="-18" y="-27" width="36" height="15" rx="7" fill="var(--gold)" />
          <text y="-16.5" fill="#14110F" font-family="system-ui, sans-serif" font-size="8.5" font-weight="800" text-anchor="middle">ANDA</text>
        </g>
      </svg>
    `;

    const listHtml = filtered.map((l) => `
      <div class="store-loc-card ${l.id === selectedId ? "active" : ""}" onclick="window.__selectStoreLoc('${l.id}')" style="cursor:pointer;">
        <div>
          <span class="tag ${l.type === "lobby" ? "tag-ember" : "tag-malibu"}" style="margin-bottom:4px;">${l.code} &bull; ${l.shortName}</span>
          <div style="font-weight:700;font-size:0.92rem;">${l.name}</div>
          <div style="font-size:0.8rem;color:var(--text-muted);">${l.area}</div>
        </div>
        <strong style="color:var(--gold);font-size:0.8rem;white-space:nowrap;">${calcDistanceCampus(l)}</strong>
      </div>
    `).join("");

    document.getElementById("storeMapCoordGrid").innerHTML = denahHtml;
    document.getElementById("storeMapList").innerHTML = listHtml || `<p style="color:var(--text-muted);">Area tidak ditemukan.</p>`;
    const pickupCartTitles = getCart().map((ci) => {
      const b = BOOKS.find((x) => x.id === ci.id);
      return b ? `- ${b.title} (${ci.qty}x)` : "";
    }).filter(Boolean);
    const pickupWaMsg = pickupCartTitles.length
      ? `Halo Admin Rak Aksara, saya ingin mengambil pesanan di ${activeLoc.name}.\nDaftar Buku:\n${pickupCartTitles.join("\n")}`
      : `Halo Admin Rak Aksara, saya ingin mengambil pesanan di ${activeLoc.name}.`;
    document.getElementById("storeSelectedDetail").innerHTML = `
      <div style="margin-top:14px;padding:16px;background:var(--bg-card);border:1px solid var(--border-strong);border-radius:12px;">
        <div style="font-weight:700;color:var(--gold);margin-bottom:4px;">${activeLoc.name} (${calcDistanceCampus(activeLoc)})</div>
        <div style="font-size:0.85rem;color:var(--text-muted);">${activeLoc.area} &bull; ${activeLoc.hours}</div>
        <div style="font-size:0.83rem;color:var(--success);margin:6px 0 12px;">&#10003; ${activeLoc.note}</div>
        <div style="display:flex;gap:8px;flex-wrap:wrap;">
          <a class="btn btn-gold btn-sm" target="_blank" rel="noopener" href="https://wa.me/${STORE_CONFIG.whatsapp}?text=${encodeURIComponent(pickupWaMsg)}">Konfirmasi via WhatsApp</a>
          <button class="btn btn-outline btn-sm" type="button" id="moveUserToActiveLocBtn">Posisikan Saya di Sini</button>
        </div>
      </div>
    `;

    document.getElementById("moveUserToActiveLocBtn")?.addEventListener("click", () => {
      userPos = { x: activeLoc.x, y: activeLoc.y };
      renderMap();
    });

    const svgEl = document.getElementById("ushDenahSvg");
    if (svgEl) {
      svgEl.addEventListener("click", (e) => {
        const zone = e.target.closest(".ush-zone-group[data-loc-id]");
        if (zone) {
          selectedId = zone.dataset.locId;
          renderMap();
          return;
        }
        const rect = svgEl.getBoundingClientRect();
        const clickX = Math.min(565, Math.max(35, Math.round(((e.clientX - rect.left) / rect.width) * 600)));
        const clickY = Math.min(345, Math.max(30, Math.round(((e.clientY - rect.top) / rect.height) * 400)));
        userPos = { x: clickX, y: clickY };
        renderMap();
      });
    }
  }

  window.__selectStoreLoc = function (id) {
    selectedId = id;
    renderMap();
  };

  host.querySelectorAll("[data-map-filter]").forEach((btn) => {
    btn.addEventListener("click", () => {
      host.querySelectorAll("[data-map-filter]").forEach((b) => (b.className = "btn btn-outline btn-sm"));
      btn.className = "btn btn-gold btn-sm";
      filterType = btn.dataset.mapFilter;
      renderMap();
    });
  });

  document.getElementById("storeMapSearch")?.addEventListener("input", (e) => {
    query = e.target.value.trim().toLowerCase();
    renderMap();
  });

  renderMap();
}

function initHomePage() {
  initPreorderSlider();

  const bestList = [...BOOKS].sort((a, b) => b.soldCount - a.soldCount).slice(0, 18);
  const newList = [...BOOKS].sort((a, b) => b.addedDate.localeCompare(a.addedDate)).slice(0, 18);
  const promoList = BOOKS.filter((b) => getDiscountPercent(b) > 0);

  renderExpandableHomeSection("homeBestGrid", bestList, 3);
  renderExpandableHomeSection("homeNewGrid", newList, 3);
  renderExpandableHomeSection("homePromoGrid", promoList, 3);

  initStoreMap();
  renderHomeLatestReviews();

  document.getElementById("homeWriteReviewBtn")?.addEventListener("click", () => openReviewModal());
}

/* ---------- CATALOG & CATEGORY SIDEBAR CONTROLLERS ---------- */
function initCatalogPage() {
  const grid = document.getElementById("catalogGrid");
  if (!grid) return;

  const qInput = document.getElementById("filterSearch");
  const catSelect = document.getElementById("filterCategory");
  const pubSelect = document.getElementById("filterPublisher");
  const priceRangeInput = document.getElementById("filterMaxPriceRange");
  const priceLabel = document.getElementById("filterMaxPriceLabel");
  const sortSelect = document.getElementById("filterSort");
  const countLabel = document.getElementById("catalogCount");
  const sidebarCatList = document.getElementById("sidebarCatList");
  const loadMoreBtn = document.getElementById("catalogLoadMoreBtn");

  CATEGORIES.forEach((c) => {
    const opt = document.createElement("option");
    opt.value = c.name;
    opt.textContent = c.name;
    catSelect.appendChild(opt);
  });

  const publishers = [...new Set(BOOKS.map((b) => b.publisher))].sort();
  publishers.forEach((p) => {
    const opt = document.createElement("option");
    opt.value = p;
    opt.textContent = p;
    pubSelect.appendChild(opt);
  });

  const params = new URLSearchParams(window.location.search);
  if (params.get("q")) qInput.value = params.get("q");
  if (params.get("cat")) catSelect.value = params.get("cat");

  let visibleLimit = 24;

  function renderSidebarCats() {
    if (!sidebarCatList) return;
    const active = catSelect.value;
    sidebarCatList.innerHTML = `<button class="sidebar-cat-btn ${active === "Semua" ? "active" : ""}" type="button" data-sb-cat="Semua"><span>Semua Buku</span><span>${BOOKS.length}</span></button>` +
      CATEGORIES.map((c) => {
        const cnt = BOOKS.filter((b) => b.category === c.name).length;
        return `<button class="sidebar-cat-btn ${active === c.name ? "active" : ""}" type="button" data-sb-cat="${c.name}"><span>${c.name}</span><span>${cnt}</span></button>`;
      }).join("");

    sidebarCatList.querySelectorAll("[data-sb-cat]").forEach((btn) => {
      btn.addEventListener("click", () => {
        catSelect.value = btn.dataset.sbCat;
        visibleLimit = 24;
        applyFilter();
      });
    });
  }

  function applyFilter() {
    const q = qInput.value.trim().toLowerCase();
    const cat = catSelect.value;
    const pub = pubSelect.value;
    const maxPrice = priceRangeInput ? Number(priceRangeInput.value) : 250000;
    const sortBy = sortSelect.value;

    if (priceLabel) priceLabel.textContent = formatRupiah(maxPrice);

    let list = BOOKS.filter((b) => {
      const matchQ = !q || b.title.toLowerCase().includes(q) || b.author.toLowerCase().includes(q) || b.isbn.toLowerCase().includes(q) || b.subcategory.toLowerCase().includes(q);
      const matchCat = cat === "Semua" || b.category === cat;
      const matchPub = pub === "Semua" || b.publisher === pub;
      const matchPrice = getEffectivePrice(b) <= maxPrice;
      return matchQ && matchCat && matchPub && matchPrice;
    });

    if (sortBy === "price-asc") list.sort((a, b) => getEffectivePrice(a) - getEffectivePrice(b));
    else if (sortBy === "price-desc") list.sort((a, b) => getEffectivePrice(b) - getEffectivePrice(a));
    else if (sortBy === "bestseller") list.sort((a, b) => b.soldCount - a.soldCount);
    else if (sortBy === "newest") list.sort((a, b) => b.addedDate.localeCompare(a.addedDate));

    const shown = list.slice(0, visibleLimit);
    countLabel.textContent = `Menampilkan ${shown.length} dari ${list.length} buku (Total ${BOOKS.length} koleksi)`;
    grid.innerHTML = shown.length
      ? shown.map(renderBookCard).join("")
      : `<div class="panel-card" style="grid-column:1/-1;text-align:center;"><h3>Buku tidak ditemukan</h3><p>Coba ubah kata kunci atau reset filter kategori dan harga.</p></div>`;

    if (loadMoreBtn) {
      loadMoreBtn.style.display = shown.length < list.length ? "inline-flex" : "none";
      loadMoreBtn.textContent = `Muat Lebih Banyak (${list.length - shown.length} buku lagi)`;
    }
    renderSidebarCats();
  }

  loadMoreBtn?.addEventListener("click", () => {
    visibleLimit += 24;
    applyFilter();
  });

  [qInput, catSelect, pubSelect, priceRangeInput, sortSelect].forEach((el) => {
    el?.addEventListener("input", () => { visibleLimit = 24; applyFilter(); });
    el?.addEventListener("change", () => { visibleLimit = 24; applyFilter(); });
  });

  document.getElementById("resetFiltersBtn")?.addEventListener("click", () => {
    qInput.value = "";
    catSelect.value = "Semua";
    pubSelect.value = "Semua";
    if (priceRangeInput) priceRangeInput.value = 250000;
    sortSelect.value = "default";
    visibleLimit = 24;
    applyFilter();
  });

  applyFilter();
}

function initCategoryPage() {
  const catList = document.getElementById("categoryDirectory");
  const resultGrid = document.getElementById("categoryBooksGrid");
  const titleEl = document.getElementById("selectedCategoryTitle");
  if (!catList || !resultGrid) return;

  const params = new URLSearchParams(window.location.search);
  let activeCat = params.get("cat") || CATEGORIES[0].name;

  function renderCatView() {
    catList.innerHTML = CATEGORIES.map((c) => {
      const count = BOOKS.filter((b) => b.category === c.name).length;
      return `
        <button class="category-card ${c.name === activeCat ? "active" : ""}" type="button" onclick="selectCategoryBlock('${c.name.replace(/'/g, "\\'")}')">
          <div class="category-icon">${c.icon}</div>
          <div>
            <div class="category-meta">${count} Judul Buku</div>
            <h3>${c.name}</h3>
            <p>${c.sub.join(" • ")}</p>
          </div>
        </button>
      `;
    }).join("");

    const filtered = BOOKS.filter((b) => b.category === activeCat);
    titleEl.textContent = `Koleksi Kategori: ${activeCat} (${filtered.length} Buku)`;
    resultGrid.innerHTML = filtered.map(renderBookCard).join("");
  }

  window.selectCategoryBlock = function (name) {
    activeCat = name;
    renderCatView();
    titleEl.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  renderCatView();
}

/* ---------- DETAIL PAGE ---------- */
function initDetailPage() {
  const target = document.getElementById("bookDetailContainer");
  if (!target) return;

  const params = new URLSearchParams(window.location.search);
  const id = Number(params.get("id")) || BOOKS[0].id;
  const book = BOOKS.find((b) => b.id === id) || BOOKS[0];
  const discPct = getDiscountPercent(book);
  const effPrice = getEffectivePrice(book);
  const isWished = getWishlist().includes(book.id);
  const stats = getBookStats(book);

  target.innerHTML = `
    <div class="detail-grid">
      <div>
        <div class="detail-cover">
          <img src="${getBookCoverUrl(book)}" alt="Sampul ${escapeXml(book.title)}" />
        </div>
        <button class="btn btn-outline btn-sm" type="button" style="width:100%;margin-top:10px;" onclick="openQuickPreview(${book.id})">Perbesar &amp; Pratinjau Cepat</button>
      </div>
      <div>
        <div style="display:flex;gap:8px;flex-wrap:wrap;margin-bottom:10px;">
          <span class="tag tag-espresso">${book.category}</span>
          <span class="tag tag-malibu">${book.subcategory}</span>
          ${book.isPreOrder ? `<span class="tag tag-ember">Pre-Order</span>` : ""}
          ${book.isBestSeller ? `<span class="tag tag-gold">Best Seller</span>` : ""}
        </div>
        <h1 style="font-family:var(--font-serif);margin:0 0 6px;color:var(--text-main);">${book.title}</h1>
        <p style="margin:0 0 12px;color:var(--text-muted);font-size:1.02rem;">Oleh <strong>${book.author}</strong> &bull; ${book.publisher}</p>

        <div style="display:flex;align-items:baseline;gap:12px;margin-bottom:14px;">
          <span style="font-size:1.65rem;font-weight:700;color:var(--ember);">${formatRupiah(effPrice)}</span>
          ${discPct > 0 ? `<span style="text-decoration:line-through;color:var(--text-light);">${formatRupiah(book.price)}</span><span class="tag tag-ember">Hemat ${discPct}%</span>` : ""}
        </div>

        <p style="margin:0 0 16px;color:var(--text-muted);">${book.description}</p>

        <div style="background:var(--bg-soft);border-left:3px solid var(--gold);padding:12px 14px;border-radius:0 10px 10px 0;margin-bottom:16px;">
          <div style="font-size:0.74rem;text-transform:uppercase;color:var(--gold);font-weight:700;margin-bottom:4px;">Kutipan Pilihan</div>
          <em style="font-size:0.9rem;">${getBookQuote(book)}</em>
          <div style="display:flex;gap:8px;margin-top:8px;">
            <button class="btn btn-outline btn-sm" type="button" onclick="navigator.clipboard?.writeText('${escapeXml(getBookQuote(book))}');showToast('Kutipan disalin!');">Salin Kutipan</button>
            <a class="btn btn-outline btn-sm" target="_blank" rel="noopener" href="https://wa.me/?text=${encodeURIComponent(getBookQuote(book))}">Bagikan WA</a>
          </div>
        </div>

        ${book.isPreOrder ? `
          <div style="background:rgba(85,184,217,0.15);border:1px solid var(--malibu);padding:12px 16px;border-radius:10px;margin-bottom:18px;font-size:0.9rem;">
            <strong>Info Pre-Order:</strong> ${book.poEstimate} &bull; Bonus: ${book.poBonus} (Sisa Kuota: ${book.poQuota} eks)
          </div>
        ` : ""}

        <table class="spec-table">
          <tr><th>Penerbit</th><td>${book.publisher}</td></tr>
          <tr><th>ISBN</th><td>${book.isbn}</td></tr>
          <tr><th>Tahun Terbit</th><td>${book.year}</td></tr>
          <tr><th>Jumlah Halaman</th><td>${book.pages} halaman</td></tr>
          <tr><th>Rating Pembaca</th><td>${book.isPreOrder ? "Belum tersedia (masih tahap Pre-Order)" : `&#9733; <span data-rating-score="${book.id}">${stats.avgRating}</span> (<span data-rating-count="${book.id}">${stats.totalCount}</span> ulasan)`}</td></tr>
          <tr><th>Ketersediaan Stok</th><td>${book.isPreOrder ? "Dibuka Pre-Order (Produksi Cetak)" : `${book.stock} eksemplar siap kirim`}</td></tr>
        </table>

        <div style="display:flex;flex-wrap:wrap;gap:10px;margin-top:20px;">
          ${book.isPreOrder ? `<a class="btn btn-ember" href="preorder.html?book=${book.id}">Pilih Paket Pre-Order</a>` : ""}
          <button class="btn btn-gold" type="button" onclick="addToCart(${book.id})">${book.isPreOrder ? "Ikut Pre-Order & Masuk Keranjang" : "+ Tambah ke Keranjang"}</button>
          <button class="btn btn-outline" type="button" data-wish-btn="${book.id}" onclick="toggleWishlist(${book.id})">${isWished ? "&#9829; Tersimpan di Wishlist" : "&#9825; Simpan ke Wishlist"}</button>
          ${book.isPreOrder ? "" : `<button class="btn btn-outline" type="button" onclick="openReviewModal(${book.id})">&#9997;&#65039; Tulis Ulasan &amp; Nilai Buku</button>`}
          <a class="btn btn-espresso" href="order.html?direct=${book.id}">Pesan Langsung</a>
        </div>

        ${book.isPreOrder ? `
          <div id="ulasan" style="margin-top:22px;padding:16px 18px;border-radius:14px;background:var(--bg-card);border:1px solid var(--border);">
            <strong style="font-family:var(--font-serif);font-size:1.05rem;">Ulasan Pembaca Belum Dibuka</strong>
            <p style="margin:6px 0 0;font-size:0.84rem;color:var(--text-muted);">Buku ini masih dalam tahap Pre-Order (belum dikirim &amp; belum dibaca). Rating bintang dan kolom ulasan akan otomatis dibuka setelah buku resmi dirilis.</p>
          </div>
        ` : `
          <div id="ulasan" style="margin-top:22px;padding:16px 18px;border-radius:14px;background:var(--bg-card);border:1px solid var(--border);">
            <div style="display:flex;justify-content:space-between;align-items:center;gap:10px;flex-wrap:wrap;margin-bottom:10px;">
              <div>
                <strong style="font-family:var(--font-serif);font-size:1.05rem;">Ulasan Pembaca (<span data-rating-count="${book.id}">${stats.totalCount}</span>)</strong>
                <div style="font-size:0.8rem;color:var(--text-muted);">Sudah membaca buku ini? Bagikan rating &amp; ulasan Anda di sini.</div>
              </div>
              <button class="btn btn-ember btn-sm" type="button" onclick="openReviewModal(${book.id})">&#9997;&#65039; Beri Ulasan</button>
            </div>
            <div id="detailReviewsList" style="display:grid;gap:8px;">
              ${stats.userReviews.length
                ? stats.userReviews.map((r) => `<div style="padding:10px 12px;background:var(--bg-soft);border:1px solid var(--border);border-radius:10px;font-size:0.86rem;"><strong>${escapeXml(r.name)}</strong> &bull; <span style="color:var(--gold);">${"&#9733;".repeat(r.rating)}</span><div style="margin-top:3px;color:var(--text-muted);">${escapeXml(r.text)}</div></div>`).join("")
                : `<div style="font-size:0.83rem;color:var(--text-muted);">Belum ada ulasan pembaca tambahan. Klik <strong>Beri Ulasan</strong> untuk menjadi pengulas pertama!</div>`}
            </div>
          </div>
        `}
      </div>
    </div>
  `;

  const relatedEl = document.getElementById("relatedBooksGrid");
  if (relatedEl) {
    const related = BOOKS.filter((b) => b.category === book.category && b.id !== book.id).slice(0, 3);
    relatedEl.innerHTML = related.map(renderBookCard).join("");
  }
}

/* ---------- CART PAGE (Dengan Tombol Checkout & Bayar QRIS Seperti Video) ---------- */
function initCartPage() {
  const listEl = document.getElementById("cartItemsContainer");
  if (!listEl) return;

  const voucherInput = document.getElementById("cartVoucher");
  const voucherStatusEl = document.getElementById("cartVoucherStatus");
  const applyVoucherBtn = document.getElementById("cartApplyVoucherBtn");
  const cartCityEl = document.getElementById("cartCity");
  const cartCourierEl = document.getElementById("cartCourier");
  const cartShipFeeEl = document.getElementById("cartShippingFee");
  const cartShipHintEl = document.getElementById("cartShippingHint");

  function getCartShipQuote() {
    return evaluateShippingQuote(cartCityEl?.value, cartCourierEl?.value);
  }

  function renderCart() {
    const cart = getCart();
    const subtotalEl = document.getElementById("cartSubtotal");
    const discountEl = document.getElementById("cartDiscount");
    const giftFeeEl = document.getElementById("cartGiftFee");
    const totalEl = document.getElementById("cartTotal");
    const giftCheck = document.getElementById("cartGiftWrap");
    const giftNoteEl = document.getElementById("cartGiftNote");
    const waLink = document.getElementById("cartWhatsappBtn");

    if (giftNoteEl) giftNoteEl.style.display = giftCheck?.checked ? "block" : "none";

    const shipQuote = getCartShipQuote();
    renderShippingStatus(cartShipFeeEl, cartShipHintEl, shipQuote);

    if (!cart.length) {
      listEl.innerHTML = `<div style="text-align:center;padding:28px 0;"><h3>Keranjang Belanja Kosong</h3><p>Temukan buku bacaan favorit atau kado spesial di katalog Rak Aksara.</p><a class="btn btn-gold" href="menu.html">Jelajahi Katalog</a></div>`;
      const emptyVoucher = evaluateVoucher(voucherInput?.value, 0);
      subtotalEl.textContent = formatRupiah(0);
      if (discountEl) discountEl.textContent = formatRupiah(0);
      giftFeeEl.textContent = formatRupiah(0);
      totalEl.textContent = formatRupiah(0);
      const cartQrisBadge = document.getElementById("cartQrisAmountBadge");
      if (cartQrisBadge) cartQrisBadge.textContent = formatRupiah(0);
      renderVoucherStatus(voucherStatusEl, emptyVoucher);
      return;
    }

    let subtotal = 0;
    listEl.innerHTML = cart.map((item) => {
      const book = BOOKS.find((b) => b.id === item.id);
      if (!book) return "";
      const price = getEffectivePrice(book);
      const lineTotal = price * item.qty;
      subtotal += lineTotal;
      return `
        <div class="cart-item">
          <div class="cart-thumb"><img src="${getBookCoverUrl(book)}" alt="${escapeXml(book.title)}" /></div>
          <div>
            <div class="book-cat-label">${book.category}</div>
            <h3 style="font-family:var(--font-serif);margin:2px 0;"><a href="detail.html?id=${book.id}">${book.title}</a></h3>
            <div style="font-size:0.85rem;color:var(--text-muted);">${book.author} &bull; ${formatRupiah(price)} / eks</div>
            <div style="margin-top:8px;display:flex;align-items:center;gap:12px;flex-wrap:wrap;">
              <div class="qty-box">
                <button type="button" onclick="changeCartQty(${book.id}, -1)">-</button>
                <span>${item.qty}</span>
                <button type="button" onclick="changeCartQty(${book.id}, 1)">+</button>
              </div>
              <button class="btn btn-outline btn-sm" type="button" onclick="removeCartItem(${book.id})">Hapus</button>
            </div>
          </div>
          <div style="font-weight:700;color:var(--gold);">${formatRupiah(lineTotal)}</div>
        </div>
      `;
    }).join("");

    const voucherInfo = evaluateVoucher(voucherInput?.value, subtotal);
    const giftFee = giftCheck?.checked ? STORE_CONFIG.giftWrapFee : 0;
    const shipFee = shipQuote.ready ? shipQuote.fee : 0;
    const total = Math.max(0, subtotal - voucherInfo.discount + giftFee + shipFee);
    subtotalEl.textContent = formatRupiah(subtotal);
    if (discountEl) discountEl.textContent = voucherInfo.discount > 0 ? `-${formatRupiah(voucherInfo.discount)}` : formatRupiah(0);
    giftFeeEl.textContent = formatRupiah(giftFee);
    totalEl.textContent = formatRupiah(total);
    const cartQrisBadge = document.getElementById("cartQrisAmountBadge");
    if (cartQrisBadge) cartQrisBadge.textContent = formatRupiah(total);
    renderVoucherStatus(voucherStatusEl, voucherInfo);

    if (waLink) {
      const lines = cart.map((i) => {
        const b = BOOKS.find((x) => x.id === i.id);
        return `- ${b.title} (${i.qty}x @ ${formatRupiah(getEffectivePrice(b))})`;
      });
      const promoLine = voucherInfo.discount > 0 ? `\nVoucher (${voucherInfo.code}): -${formatRupiah(voucherInfo.discount)}` : "";
      const shipLine = shipQuote.ready
        ? `\nTujuan: ${cartCityEl?.value.trim() || shipQuote.zoneLabel} | Kurir: ${shipQuote.courier} | Ongkir: ${shipQuote.fee === 0 ? "Gratis (Rp 0)" : formatRupiah(shipQuote.fee)}`
        : "\nOngkir: Belum dihitung (akan dikonfirmasi admin)";
      const msg = `Halo Admin Rak Aksara, saya ingin memesan buku:\n${lines.join("\n")}${promoLine}${shipLine}\nKirim sebagai kado: ${giftCheck?.checked ? `Ya (${giftNoteEl?.value || "Kartu ucapan"})` : "Tidak"}\nTotal Tagihan: ${formatRupiah(total)}`;
      waLink.href = `https://wa.me/${STORE_CONFIG.whatsapp}?text=${encodeURIComponent(msg)}`;
    }
  }

  window.changeCartQty = function (id, delta) {
    const cart = getCart();
    const item = cart.find((i) => i.id === id);
    if (!item) return;
    item.qty += delta;
    if (item.qty <= 0) saveCart(cart.filter((i) => i.id !== id));
    else saveCart(cart);
    renderCart();
  };

  window.removeCartItem = function (id) {
    saveCart(getCart().filter((i) => i.id !== id));
    renderCart();
  };

  bindVoucherControl(voucherInput, applyVoucherBtn, renderCart);
  [document.getElementById("cartGiftWrap"), cartCityEl, cartCourierEl].forEach((el) => {
    el?.addEventListener("change", renderCart);
    el?.addEventListener("input", renderCart);
  });
  document.getElementById("cartQrisBtn")?.addEventListener("click", () => {
    const cart = getCart();
    if (!cart.length) {
      showToast("Keranjang belanja masih kosong.");
      return;
    }
    const shipQuote = getCartShipQuote();
    if (!shipQuote.ready) {
      showToast(shipQuote.hint);
      if (!cartCourierEl?.value) cartCourierEl?.focus();
      else cartCityEl?.focus();
      return;
    }
    const isGift = Boolean(document.getElementById("cartGiftWrap")?.checked);
    const giftNote = document.getElementById("cartGiftNote")?.value.trim() || "";
    const voucherCode = voucherInput?.value.trim().toUpperCase() || "";
    openQrisCheckoutModal(cart, isGift, giftNote, () => renderCart(), {
      voucherCode,
      shipFee: shipQuote.fee,
      shipReady: true,
      courierLabel: `${shipQuote.courier} (${shipQuote.zoneLabel})`
    });
  });

  renderCart();
}

/* ---------- WISHLIST, COLLECTIONS, SHIPPING TRACKER, ORDER & CONTACT ---------- */
function initWishlistPage() {
  const grid = document.getElementById("wishlistGrid");
  if (!grid) return;

  function renderWish() {
    const ids = getWishlist();
    const items = BOOKS.filter((b) => ids.includes(b.id));
    if (!items.length) {
      grid.innerHTML = `<div class="panel-card" style="grid-column:1/-1;text-align:center;"><h3>Daftar Wishlist Buku Masih Kosong</h3><p>Klik ikon hati pada buku incaran Anda untuk menyimpannya di sini sampai siap dibeli.</p><div style="display:flex;gap:10px;justify-content:center;flex-wrap:wrap;"><a class="btn btn-gold" href="menu.html">Telusuri Kategori Buku</a><a class="btn btn-outline" href="preorder.html">Lihat Pre-Order Buku</a></div></div>`;
      return;
    }
    grid.innerHTML = items.map((book) => `
      <article class="book-card">
        <div class="book-cover-wrap"><a href="detail.html?id=${book.id}"><img src="${getBookCoverUrl(book)}" alt="${escapeXml(book.title)}" /></a></div>
        <div class="book-cat-label">${book.category}</div>
        <h3 class="book-title"><a href="detail.html?id=${book.id}">${book.title}</a></h3>
        <p class="book-author">${book.author}</p>
        <div class="book-stock-line">${book.isPreOrder ? "Pre-Order" : `Stok Tersedia (${book.stock})`}</div>
        <div class="book-price-box"><span class="price-now">${formatRupiah(getEffectivePrice(book))}</span></div>
        <div class="book-btn-grid">
          <button class="card-btn-cart" type="button" onclick="addToCart(${book.id})">+ Keranjang</button>
          <button class="card-btn-sub" type="button" onclick="removeWishlistItem(${book.id})">Hapus</button>
        </div>
      </article>
    `).join("");
  }

  window.removeWishlistItem = function (id) {
    saveWishlist(getWishlist().filter((x) => x !== id));
    renderWish();
  };
  renderWish();
}

function initCollectionPages() {
  const newGrid = document.getElementById("newArrivalsGrid");
  if (newGrid) {
    const sorted = [...BOOKS].sort((a, b) => b.addedDate.localeCompare(a.addedDate));
    newGrid.innerHTML = sorted.slice(0, 24).map(renderBookCard).join("");
  }

  const bestGrid = document.getElementById("bestsellerGrid");
  if (bestGrid) {
    const sorted = [...BOOKS].sort((a, b) => b.soldCount - a.soldCount).filter((b) => b.isBestSeller || b.soldCount > 2000);
    bestGrid.innerHTML = sorted.slice(0, 24).map(renderBookCard).join("");
  }

  const promoGrid = document.getElementById("promoGrid");
  if (promoGrid) {
    promoGrid.innerHTML = BOOKS.filter((b) => getDiscountPercent(b) > 0).map(renderBookCard).join("");
  }

  const promoCd = document.getElementById("promoCountdown");
  if (promoCd) {
    const endTarget = new Date();
    endTarget.setDate(endTarget.getDate() + 3);
    endTarget.setHours(23, 59, 59, 0);

    function tickPromoCountdown() {
      const diff = Math.max(0, endTarget.getTime() - Date.now());
      const d = Math.floor(diff / 86400000);
      const h = Math.floor((diff % 86400000) / 3600000);
      const m = Math.floor((diff % 3600000) / 60000);
      const s = Math.floor((diff % 60000) / 1000);
      promoCd.innerHTML = `
        <span style="font-size:0.78rem;font-weight:700;color:var(--gold);margin-right:4px;">Berakhir dalam:</span>
        <div class="promo-cd-pill"><strong>${String(d).padStart(2, "0")}</strong><span>Hari</span></div>
        <div class="promo-cd-pill"><strong>${String(h).padStart(2, "0")}</strong><span>Jam</span></div>
        <div class="promo-cd-pill"><strong>${String(m).padStart(2, "0")}</strong><span>Menit</span></div>
        <div class="promo-cd-pill"><strong>${String(s).padStart(2, "0")}</strong><span>Detik</span></div>
      `;
    }
    tickPromoCountdown();
    setInterval(tickPromoCountdown, 1000);
  }

  const bundlesGrid = document.getElementById("promoBundlesGrid");
  if (bundlesGrid) {
    const bundleSpecs = [
      {
        title: "Paket Mahasiswa Produktif",
        subtitle: "Fokus membangun kebiasaan baik & ketenangan berpikir selama kuliah.",
        ids: [BOOKS[46]?.id || BOOKS[0].id, BOOKS[47]?.id || BOOKS[1].id],
        tag: "Hemat Kuliah"
      },
      {
        title: "Paket Bacaan Akhir Pekan",
        subtitle: "Perpaduan fiksi sastra & novel menyentuh untuk menemani waktu santai.",
        ids: [BOOKS[0]?.id || 1, BOOKS[23]?.id || 2],
        tag: "Pilihan Kurator"
      },
      {
        title: "Paket Kado Sahabat & Wisuda",
        subtitle: "Dua buku populer yang cocok langsung dibungkus kado + kartu ucapan.",
        ids: [BOOKS[48]?.id || BOOKS[2].id, BOOKS[69]?.id || BOOKS[3].id],
        tag: "Favorit Hadiah"
      }
    ];

    bundlesGrid.innerHTML = bundleSpecs.map((sp, idx) => {
      const pair = sp.ids.map((id) => BOOKS.find((b) => b.id === id)).filter(Boolean);
      const normalSum = pair.reduce((s, b) => s + getEffectivePrice(b), 0);
      const bundlePrice = Math.round(normalSum * 0.85);
      const idsAttr = pair.map((b) => b.id).join(",");
      return `
        <article class="bundle-card">
          <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;">
            <span class="tag tag-gold">${sp.tag}</span>
            <span class="tag tag-ember">-15% Bundling</span>
          </div>
          <div class="bundle-covers">
            ${pair.map((b) => `<img src="${getBookCoverUrl(b)}" alt="${escapeXml(b.title)}" />`).join("")}
            <div style="font-size:0.8rem;color:var(--text-muted);display:grid;gap:4px;">
              ${pair.map((b) => `<span>&bull; <strong style="color:var(--text-main);">${b.title}</strong></span>`).join("")}
            </div>
          </div>
          <h3 style="font-family:var(--font-serif);margin:2px 0 0;font-size:1.12rem;">${sp.title}</h3>
          <p style="margin:0;font-size:0.83rem;color:var(--text-muted);">${sp.subtitle}</p>
          <div class="book-price-box" style="margin-top:auto;">
            <span class="price-now">${formatRupiah(bundlePrice)}</span>
            <span class="price-old">${formatRupiah(normalSum)}</span>
          </div>
          <button class="card-btn-cart" style="width:100%;" type="button" data-bundle-ids="${idsAttr}" data-bundle-idx="${idx}">+ Tambah Paket ke Keranjang</button>
        </article>
      `;
    }).join("");

    bundlesGrid.querySelectorAll("[data-bundle-ids]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const ids = btn.dataset.bundleIds.split(",").map(Number).filter(Boolean);
        ids.forEach((id) => addToCart(id, 1));
        showToast("2 buku paket bundling ditambahkan ke keranjang! Pakai AKSARA15 saat checkout.");
      });
    });
  }

  const poGrid = document.getElementById("preorderGrid");
  if (poGrid) {
    const poBooks = BOOKS.filter((b) => b.isPreOrder).sort((a, b) => ((b.poPackages ? 1 : 0) - (a.poPackages ? 1 : 0)));
    const totalPages = Math.max(1, Math.ceil(poBooks.length / 3));
    const dotsHtml = Array.from({ length: totalPages }, (_, idx) =>
      `<button class="po-shelf-dot ${idx === 0 ? "active" : ""}" type="button" data-shelf-dot="${idx}" aria-label="Halaman slider ${idx + 1}"></button>`
    ).join("");

    poGrid.innerHTML = `
      <div class="po-shelf-head">
        <div>
          <div class="section-eyebrow">KOLEKSI PRE-ORDER TERBARU (${poBooks.length} JUDUL)</div>
          <h2 style="font-family:var(--font-serif);margin:0;font-size:1.35rem;">Geser untuk Memilih Buku Pre-Order Terbaru</h2>
        </div>
        <div class="po-shelf-controls">
          <span id="poShelfCounter" style="font-size:0.82rem;color:var(--text-muted);font-weight:600;">1 / ${totalPages}</span>
          <button class="po-shelf-arrow" type="button" id="poShelfPrev" aria-label="Geser ke kiri">&#8249;</button>
          <button class="po-shelf-arrow" type="button" id="poShelfNext" aria-label="Geser ke kanan">&#8250;</button>
        </div>
      </div>
      <div class="po-shelf-track" id="poShelfTrack">${poBooks.map(renderPreorderCard).join("")}</div>
      <div class="po-shelf-dots" id="poShelfDots">${dotsHtml}</div>
    `;

    const shelfTrack = document.getElementById("poShelfTrack");
    const shelfDots = poGrid.querySelectorAll(".po-shelf-dot");
    const counterEl = document.getElementById("poShelfCounter");

    function updateShelfIndicators() {
      if (!shelfTrack) return;
      const maxScroll = Math.max(1, shelfTrack.scrollWidth - shelfTrack.clientWidth);
      const ratio = shelfTrack.scrollLeft / maxScroll;
      const pageIdx = Math.min(totalPages - 1, Math.max(0, Math.round(ratio * (totalPages - 1))));
      shelfDots.forEach((d, idx) => d.classList.toggle("active", idx === pageIdx));
      if (counterEl) counterEl.textContent = `${pageIdx + 1} / ${totalPages}`;
    }

    let shelfAnimId = null;
    function smoothScrollTrackTo(targetLeft, duration = 480) {
      if (!shelfTrack) return;
      if (shelfAnimId) cancelAnimationFrame(shelfAnimId);
      const startLeft = shelfTrack.scrollLeft;
      const maxScroll = Math.max(0, shelfTrack.scrollWidth - shelfTrack.clientWidth);
      const clampedTarget = Math.min(maxScroll, Math.max(0, targetLeft));
      const distance = clampedTarget - startLeft;
      if (Math.abs(distance) < 1) return;

      const startTime = performance.now();
      shelfTrack.style.scrollSnapType = "none";

      function step(now) {
        const elapsed = Math.min(1, (now - startTime) / duration);
        const eased = elapsed < 0.5
          ? 4 * elapsed * elapsed * elapsed
          : 1 - Math.pow(-2 * elapsed + 2, 3) / 2;
        shelfTrack.scrollLeft = startLeft + distance * eased;
        if (elapsed < 1) {
          shelfAnimId = requestAnimationFrame(step);
        } else {
          shelfTrack.scrollLeft = clampedTarget;
          shelfTrack.style.scrollSnapType = "x mandatory";
          shelfAnimId = null;
          updateShelfIndicators();
        }
      }
      shelfAnimId = requestAnimationFrame(step);
    }

    document.getElementById("poShelfPrev")?.addEventListener("click", () => {
      if (!shelfTrack) return;
      const step = Math.max(240, shelfTrack.clientWidth * 0.92);
      const target = shelfTrack.scrollLeft <= 10 ? shelfTrack.scrollWidth : shelfTrack.scrollLeft - step;
      smoothScrollTrackTo(target);
    });

    document.getElementById("poShelfNext")?.addEventListener("click", () => {
      if (!shelfTrack) return;
      const step = Math.max(240, shelfTrack.clientWidth * 0.92);
      const target = shelfTrack.scrollLeft + shelfTrack.clientWidth >= shelfTrack.scrollWidth - 10 ? 0 : shelfTrack.scrollLeft + step;
      smoothScrollTrackTo(target);
    });

    shelfDots.forEach((dot) => {
      dot.addEventListener("click", () => {
        if (!shelfTrack) return;
        const idx = Number(dot.dataset.shelfDot);
        const maxScroll = Math.max(0, shelfTrack.scrollWidth - shelfTrack.clientWidth);
        const targetLeft = totalPages > 1 ? (idx / (totalPages - 1)) * maxScroll : 0;
        smoothScrollTrackTo(targetLeft);
      });
    });

    shelfTrack?.addEventListener("scroll", updateShelfIndicators, { passive: true });

    const PO_PACKAGES = [
      { id: "book-only", name: "Book Only", extra: 0, desc: "Buku edisi rilis perdana + pembatas buku standar" },
      { id: "paket-1", name: "Paket 1", extra: 20000, desc: "Buku fisik + pembatas buku eksklusif, stiker tematik, dan 2 kartu pos ilustrasi" },
      { id: "paket-2", name: "Paket 2", extra: 48000, desc: "Buku fisik + pembatas buku, set kartu pos, pouch baca, dan tote bag kanvas" },
      { id: "paket-3", name: "Paket 3", extra: 85000, desc: "Buku edisi kolektor (TTD penulis / hardcover spesial) + tote bag kanvas, pin enamel, dan buku catatan mini" }
    ];

    const PO_SHIPPINGS = [
      { id: "reguler", label: "Reguler (JNE / J&T)" },
      { id: "express", label: "Express / Next Day (SiCepat BEST)" },
      { id: "pickup-ush", label: "Ambil di Kampus USH (Lobby Lt. 2 / Pos Satpam)" }
    ];

    const poSection = document.getElementById("poCheckoutSection");
    const poPanel = document.getElementById("poCheckoutPanel");
    const poPrompt = document.getElementById("poSelectPrompt");

    let selectedPoBook = null;
    let selectedPkgId = "book-only";
    let poQty = 1;
    let poCityVal = "";
    let selectedShipId = "";

    function getPackagesForBook(book) {
      if (Array.isArray(book?.poPackages) && book.poPackages.length) {
        return book.poPackages.map((p) => ({
          id: p.id,
          name: p.name,
          unitPrice: Number(p.price),
          regularPrice: Number(p.regularPrice || p.price),
          image: p.image || "",
          desc: p.desc
        }));
      }
      const base = getEffectivePrice(book);
      return PO_PACKAGES.map((p) => ({
        id: p.id,
        name: p.name,
        unitPrice: base + p.extra,
        regularPrice: base + p.extra,
        image: "",
        desc: p.desc
      }));
    }

    function renderPoCheckoutPanel() {
      if (!poPanel || !selectedPoBook) return;
      const pkgList = getPackagesForBook(selectedPoBook);
      const activePkg = pkgList.find((p) => p.id === selectedPkgId) || pkgList[0];
      const activeShip = PO_SHIPPINGS.find((s) => s.id === selectedShipId) || null;
      const shipQuote = evaluateShippingQuote(poCityVal, activeShip ? activeShip.label : "");
      const unitPrice = activePkg.unitPrice;
      const productSubtotal = unitPrice * poQty;
      const shipFee = shipQuote.ready ? shipQuote.fee : 0;
      const totalPayment = productSubtotal + shipFee;
      const maxQuota = Number(selectedPoBook.poQuota || 50);

      const pkgCardsHtml = pkgList.map((pkg) => {
        const regHtml = pkg.regularPrice > pkg.unitPrice
          ? ` <small style="display:block;text-decoration:line-through;color:var(--text-light);font-weight:500;font-size:0.75rem;">${formatRupiah(pkg.regularPrice)}</small>`
          : "";
        return `
          <button type="button" class="po-pkg-card ${pkg.id === activePkg.id ? "active" : ""}" data-po-pkg="${pkg.id}">
            <div class="po-pkg-head">
              <strong>${pkg.name}</strong>
              <span class="po-pkg-price">${formatRupiah(pkg.unitPrice)}${regHtml}</span>
            </div>
            <span class="po-pkg-desc">${pkg.desc}</span>
          </button>
        `;
      }).join("");

      const previewCards = [];
      if (activePkg.image) {
        previewCards.push(`
          <div class="po-pkg-preview-card">
            <img src="${activePkg.image}" alt="Poster ${escapeXml(activePkg.name)} — ${escapeXml(selectedPoBook.title)}" />
            <div class="po-pkg-preview-caption">Poster Resmi: ${activePkg.name}</div>
          </div>
        `);
      }
      if (selectedPoBook.poGalleryImage) {
        const galCap = selectedPoBook.poGalleryCaption || "Pratinjau Skiblat &amp; Detail Edisi";
        previewCards.push(`
          <div class="po-pkg-preview-card">
            <img src="${selectedPoBook.poGalleryImage}" alt="${escapeXml(galCap)} — ${escapeXml(selectedPoBook.title)}" />
            <div class="po-pkg-preview-caption">${galCap}</div>
          </div>
        `);
      }
      const previewBoxHtml = previewCards.length ? `<div class="po-pkg-preview-box">${previewCards.join("")}</div>` : "";

      const shipOptionsHtml = [
        `<option value="">-- Masukkan kota &amp; pilih pengiriman --</option>`,
        ...PO_SHIPPINGS.map((s) => `<option value="${s.id}" ${activeShip && s.id === activeShip.id ? "selected" : ""}>${s.label}</option>`)
      ].join("");

      poPanel.innerHTML = `
        <div class="two-col">
          <div class="panel-card">
            <div class="po-selected-head">
              <div class="po-selected-thumb"><img src="${getBookCoverUrl(selectedPoBook)}" alt="${escapeXml(selectedPoBook.title)}" /></div>
              <div style="flex:1;min-width:0;">
                <div class="book-cat-label">${selectedPoBook.category} &bull; ${selectedPoBook.publisher}</div>
                <h2 style="font-family:var(--font-serif);margin:2px 0 4px;font-size:1.25rem;line-height:1.25;">${selectedPoBook.title}</h2>
                <div style="font-size:0.82rem;color:var(--text-muted);">${selectedPoBook.author} &bull; ${selectedPoBook.poEstimate || "Segera Terbit"}</div>
                <div style="max-width:260px;margin-top:6px;">${renderQuotaProgressHtml(selectedPoBook)}</div>
              </div>
              <a class="btn btn-outline btn-sm" href="detail.html?id=${selectedPoBook.id}">Detail Buku &rarr;</a>
            </div>

            <div style="font-weight:700;font-size:0.95rem;color:var(--text-main);">Pilih Paket Pre-Order</div>
            <div class="po-pkg-grid">${pkgCardsHtml}</div>

            <div class="po-pkg-selected-note">
              <strong>Paket Dipilih (${activePkg.name}):</strong> ${activePkg.desc}
            </div>
            ${previewBoxHtml}

            <div style="display:grid;grid-template-columns:auto 1fr;gap:16px;align-items:end;flex-wrap:wrap;">
              <div>
                <label style="display:block;font-size:0.82rem;font-weight:700;color:var(--text-muted);margin-bottom:6px;">Kuantitas</label>
                <div class="po-qty-row">
                  <div class="qty-box">
                    <button type="button" id="poQtyMinus" aria-label="Kurangi jumlah">&minus;</button>
                    <span>${poQty}</span>
                    <button type="button" id="poQtyPlus" aria-label="Tambah jumlah">+</button>
                  </div>
                  <span style="font-size:0.82rem;color:var(--text-muted);">Tersedia ${maxQuota} kuota PO</span>
                </div>
              </div>

              <div class="field-group">
                <label for="poDestCity">Kota / Kabupaten Tujuan</label>
                <input class="form-control" id="poDestCity" type="text" value="${escapeXml(poCityVal)}" placeholder="Contoh: Surakarta, Semarang, Jakarta" style="margin-bottom:8px;" />
                <label for="poShippingMethod">Metode Pengiriman</label>
                <select class="form-control" id="poShippingMethod">${shipOptionsHtml}</select>
                <div id="poShippingHint" style="font-size:0.78rem;margin-top:5px;color:${shipQuote.ready ? "var(--success)" : "var(--text-muted)"};">${shipQuote.hint}</div>
              </div>
            </div>
          </div>

          <aside class="panel-card">
            <h2 style="font-family:var(--font-serif);margin-top:0;font-size:1.3rem;">Rincian Pembayaran</h2>
            <div class="po-pay-item-box">
              <strong>${selectedPoBook.title} &times; ${poQty}</strong>
              <span>${activePkg.name}</span>
            </div>

            <div class="summary-line">
              <span>Subtotal untuk Produk</span>
              <strong>${formatRupiah(productSubtotal)}</strong>
            </div>
            <div class="summary-line">
              <span>Subtotal Pengiriman${shipQuote.ready && activeShip ? ` (${activeShip.label})` : ""}</span>
              <strong style="color:${shipQuote.ready ? "" : "var(--text-light)"};">${shipQuote.ready ? (shipFee === 0 ? "Gratis (Rp 0)" : formatRupiah(shipFee)) : "Belum dihitung"}</strong>
            </div>
            <div class="summary-line summary-total">
              <span>Total Pembayaran</span>
              <span style="color:var(--ember);font-size:1.35rem;">${formatRupiah(totalPayment)}</span>
            </div>

            <div class="po-notice-box">
              Pembayaran QRIS &amp; konfirmasi Pre-Order langsung diteruskan ke WhatsApp Admin Rak Aksara (0851-6978-3314).
            </div>

            <div style="display:grid;gap:10px;">
              <button class="btn btn-ember" style="width:100%;padding:13px 18px;font-size:0.95rem;" type="button" id="poPayQrisBtn">Bayar QRIS &amp; Konfirmasi WhatsApp</button>
              <button class="btn btn-outline" style="width:100%;" type="button" id="poAddCartBtn">+ Masukkan ke Keranjang</button>
            </div>
          </aside>
        </div>
      `;

      poPanel.querySelectorAll("[data-po-pkg]").forEach((btn) => {
        btn.addEventListener("click", () => {
          selectedPkgId = btn.dataset.poPkg;
          renderPoCheckoutPanel();
        });
      });

      document.getElementById("poQtyMinus")?.addEventListener("click", () => {
        if (poQty > 1) {
          poQty -= 1;
          renderPoCheckoutPanel();
        }
      });

      document.getElementById("poQtyPlus")?.addEventListener("click", () => {
        if (poQty < maxQuota) {
          poQty += 1;
          renderPoCheckoutPanel();
        }
      });

      document.getElementById("poDestCity")?.addEventListener("input", (e) => {
        poCityVal = e.target.value;
        const nextQuote = evaluateShippingQuote(poCityVal, activeShip ? activeShip.label : "");
        const shipLine = poPanel.querySelectorAll(".summary-line strong")[1];
        const shipLabelSpan = poPanel.querySelectorAll(".summary-line span")[1];
        const hintEl = document.getElementById("poShippingHint");
        const totalEl = poPanel.querySelector(".summary-total span:last-child");
        if (shipLabelSpan) shipLabelSpan.textContent = `Subtotal Pengiriman${nextQuote.ready && activeShip ? ` (${activeShip.label})` : ""}`;
        renderShippingStatus(shipLine, hintEl, nextQuote);
        if (totalEl) totalEl.textContent = formatRupiah(productSubtotal + (nextQuote.ready ? nextQuote.fee : 0));
      });

      document.getElementById("poShippingMethod")?.addEventListener("change", (e) => {
        selectedShipId = e.target.value;
        renderPoCheckoutPanel();
      });

      document.getElementById("poPayQrisBtn")?.addEventListener("click", () => {
        const curActive = PO_SHIPPINGS.find((s) => s.id === selectedShipId) || null;
        const curQuote = evaluateShippingQuote(poCityVal, curActive ? curActive.label : "");
        if (!curQuote.ready) {
          showToast(curQuote.hint);
          if (!selectedShipId) document.getElementById("poShippingMethod")?.focus();
          else document.getElementById("poDestCity")?.focus();
          return;
        }
        openQrisCheckoutModal(
          [{ id: selectedPoBook.id, qty: poQty, unitPrice, bundleLabel: activePkg.name }],
          false,
          "",
          null,
          { shipFee: curQuote.fee, shipReady: true, courierLabel: `${curActive.label} (${curQuote.zoneLabel})`, keepCart: true }
        );
      });

      document.getElementById("poAddCartBtn")?.addEventListener("click", () => {
        addToCart(selectedPoBook.id, poQty);
      });
    }

    window.__selectPreorderBook = function (bookId, skipScroll = false) {
      const target = poBooks.find((b) => b.id === Number(bookId));
      if (!target) return;
      selectedPoBook = target;
      const firstPkg = getPackagesForBook(target)[0];
      selectedPkgId = firstPkg ? firstPkg.id : "book-only";
      poQty = 1;

      poGrid.querySelectorAll(".po-book-card").forEach((card) => {
        card.classList.toggle("selected", Number(card.dataset.poCard) === target.id);
      });

      if (poPrompt) poPrompt.style.display = "none";
      if (poSection) poSection.style.display = "block";
      renderPoCheckoutPanel();

      if (!skipScroll && poSection) {
        poSection.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    };

    const urlBookId = Number(new URLSearchParams(window.location.search).get("book") || new URLSearchParams(window.location.search).get("id") || 0);
    if (urlBookId && poBooks.some((b) => b.id === urlBookId)) {
      window.__selectPreorderBook(urlBookId, true);
    }
  }
}

function renderSavedOrdersWidget(hostId, onTrackCallback) {
  const host = document.getElementById(hostId);
  if (!host) return;
  const orders = getOrders();

  const headerHtml = `
    <div style="display:flex;justify-content:space-between;align-items:center;gap:10px;flex-wrap:wrap;">
      <div>
        <div class="section-eyebrow">RIWAYAT PESANAN PERANGKAT INI (TANPA LOGIN)</div>
        <h2 style="font-family:var(--font-serif);margin:0 0 4px;">Riwayat Pesanan Saya (${orders.length})</h2>
        <p style="margin:0;color:var(--text-muted);font-size:0.86rem;">Pesanan dari browser ini otomatis tersimpan lokal tanpa perlu membuat akun. Gunakan tombol Invoice atau WhatsApp sebagai cadangan lintas perangkat.</p>
      </div>
      ${orders.length ? `<button class="btn btn-outline btn-sm" type="button" data-clear-orders="${hostId}">Bersihkan Riwayat</button>` : ""}
    </div>
  `;

  if (!orders.length) {
    host.innerHTML = `${headerHtml}<div style="margin-top:14px;padding:16px;border-radius:12px;background:var(--bg-soft);border:1px dashed var(--border-strong);color:var(--text-muted);font-size:0.88rem;">Belum ada riwayat pesanan di browser ini. Coba buat pesanan atau lanjutkan pembayaran QRIS ke WhatsApp di halaman Pre-Order, Keranjang, atau Pemesanan.</div>`;
    return;
  }

  host.innerHTML = `
    ${headerHtml}
    <div class="history-list">
      ${orders.slice(0, 8).map((ord, idx) => `
        <div class="history-item">
          <div>
            <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;margin-bottom:4px;">
              <strong style="color:var(--gold);">${ord.orderId}</strong>
              <span class="tag ${String(ord.status || "").includes("Lunas") ? "tag-malibu" : "tag-gold"}">${ord.status || "Menunggu"}</span>
              <span style="font-size:0.78rem;color:var(--text-light);">${ord.createdAt || ""}</span>
            </div>
            <div style="font-size:0.86rem;color:var(--text-main);font-weight:600;">${(ord.items || []).map((i) => `${i.title} × ${i.qty}`).join(", ")}</div>
            <div style="font-size:0.79rem;color:var(--text-muted);">Resi: <strong>${ord.resiCode}</strong> &bull; ${ord.courier || "Ekspedisi"} &bull; Total <strong style="color:var(--ember);">${formatRupiah(ord.grandTotal)}</strong></div>
          </div>
          <div style="display:flex;gap:8px;flex-wrap:wrap;">
            <button class="btn btn-gold btn-sm" type="button" data-hist-inv="${idx}">Lihat Invoice</button>
            <button class="btn btn-outline btn-sm" type="button" data-hist-track="${ord.orderId}">Lacak Resi</button>
          </div>
        </div>
      `).join("")}
    </div>
  `;

  host.querySelectorAll("[data-hist-inv]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const targetOrd = orders[Number(btn.dataset.histInv)];
      if (targetOrd) openInvoiceModal(targetOrd);
    });
  });

  host.querySelectorAll("[data-hist-track]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const code = btn.dataset.histTrack;
      if (typeof onTrackCallback === "function") onTrackCallback(code);
      else window.location.href = `shipping.html?resi=${encodeURIComponent(code)}`;
    });
  });

  host.querySelector(`[data-clear-orders="${hostId}"]`)?.addEventListener("click", () => {
    saveOrders([]);
    renderSavedOrdersWidget(hostId, onTrackCallback);
    showToast("Riwayat pesanan browser dibersihkan.");
  });
}

function initShippingTracker() {
  const form = document.getElementById("trackingForm");
  if (!form) return;

  const input = document.getElementById("trackingOrderId");
  const resultBox = document.getElementById("trackingResultBox");

  function doLookup(code) {
    const clean = String(code || "").trim().toUpperCase();
    if (!clean) return;
    const saved = getOrders().find((o) => o.orderId.toUpperCase() === clean || o.resiCode.toUpperCase() === clean);
    const rec = saved || SAMPLE_RESI_DB[clean];

    if (!rec) {
      resultBox.innerHTML = `<div class="panel-card" style="margin-top:16px;border-color:var(--ember);"><strong>ID / Resi "${clean}" belum ditemukan.</strong><p style="margin:6px 0 0;color:var(--text-muted);">Coba gunakan contoh ID pesanan di atas atau buat pesanan baru melalui Checkout QRIS.</p></div>`;
      return;
    }

    const stepsHtml = (rec.steps || [`[${rec.status}] Pesanan dicatat sistem Rak Aksara.`]).map((s) => `<li>${s}</li>`).join("");
    resultBox.innerHTML = `
      <div class="panel-card" style="margin-top:16px;border-color:var(--gold);">
        <div style="display:flex;justify-content:space-between;flex-wrap:wrap;gap:10px;">
          <div>
            <strong style="font-size:1.05rem;">${rec.orderId}</strong> &bull; Resi: <strong style="color:var(--gold);">${rec.resiCode}</strong>
            <div style="font-size:0.84rem;color:var(--text-muted);">Penerima: ${rec.customerName} &bull; Kurir: ${rec.courier}</div>
          </div>
          <span class="tag tag-malibu">${rec.status}</span>
        </div>
        <ul class="resi-timeline">${stepsHtml}</ul>
      </div>
    `;
  }

  document.querySelectorAll("[data-sample-resi]").forEach((btn) => {
    btn.addEventListener("click", () => {
      input.value = btn.dataset.sampleResi;
      doLookup(btn.dataset.sampleResi);
    });
  });

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    doLookup(input.value);
  });

  const urlResi = new URLSearchParams(window.location.search).get("resi");
  if (urlResi) {
    input.value = urlResi;
    doLookup(urlResi);
  }

  renderSavedOrdersWidget("shippingOrderHistory", (orderCode) => {
    input.value = orderCode;
    doLookup(orderCode);
    resultBox.scrollIntoView({ behavior: "smooth", block: "nearest" });
  });
}

function initOrderPage() {
  const orderGuideEl = document.getElementById("orderVideoGuide");
  if (
    orderGuideEl &&
    (window.location.hash === "#orderVideoGuide" ||
      new URLSearchParams(window.location.search).get("guide") === "1")
  ) {
    orderGuideEl.open = true;
  }

  const form = document.getElementById("orderCheckoutForm");
  if (!form) return;

  const quickBookSelect = document.getElementById("orderQuickAddSelect");
  const orderItemsEl = document.getElementById("orderItemsSummary");
  const subtotalEl = document.getElementById("orderSubtotal");
  const discountEl = document.getElementById("orderDiscount");
  const shippingEl = document.getElementById("orderShippingFee");
  const giftEl = document.getElementById("orderGiftFee");
  const totalEl = document.getElementById("orderGrandTotal");
  const courierSelect = document.getElementById("orderCourier");
  const cityInput = document.getElementById("orderCity");
  const addressInput = document.getElementById("orderAddress");
  const shipHintEl = document.getElementById("orderShippingHint");
  const giftCheck = document.getElementById("orderGiftCheck");
  const voucherInput = document.getElementById("orderVoucher");
  const invoiceSection = document.getElementById("invoiceResultSection");

  if (quickBookSelect) {
    BOOKS.forEach((b) => {
      const opt = document.createElement("option");
      opt.value = b.id;
      opt.textContent = `[${b.category}] ${b.title} — ${b.author} (${formatRupiah(getEffectivePrice(b))})`;
      quickBookSelect.appendChild(opt);
    });
  }

  const params = new URLSearchParams(window.location.search);
  const directId = Number(params.get("direct"));
  if (directId && BOOKS.some((b) => b.id === directId)) {
    const cart = getCart();
    if (!cart.some((i) => i.id === directId)) {
      cart.push({ id: directId, qty: 1 });
      saveCart(cart);
    }
  }

  document.getElementById("orderQuickAddBtn")?.addEventListener("click", () => {
    const id = Number(quickBookSelect.value);
    if (id) { addToCart(id, 1); renderOrderSummary(); }
  });

  function getShippingQuote() {
    const destText = (cityInput?.value || "").trim() || (addressInput?.value || "").trim();
    return evaluateShippingQuote(destText, courierSelect?.value);
  }

  function renderOrderSummary() {
    const cart = getCart();
    const directWrap = document.getElementById("orderDirectBooksWrap");
    if (!cart.length) {
      if (directWrap) {
        directWrap.innerHTML = `
          <div class="order-books-banner">
            <div style="display:flex;justify-content:space-between;align-items:center;gap:12px;flex-wrap:wrap;">
              <div>
                <div class="section-eyebrow">BUKU YANG AKAN DIBELI</div>
                <strong style="font-family:var(--font-serif);font-size:1.08rem;">Belum ada buku di daftar pesanan</strong>
                <div style="font-size:0.84rem;color:var(--text-muted);">Pilih buku lewat dropdown di formulir di bawah atau buka katalog untuk menambah buku.</div>
              </div>
              <a class="btn btn-gold btn-sm" href="menu.html">Jelajahi Katalog &rarr;</a>
            </div>
          </div>
        `;
      }
      orderItemsEl.innerHTML = `<p style="color:var(--text-muted);">Keranjang masih kosong. Gunakan pilihan buku di atas untuk menambahkan buku langsung ke pesanan.</p>`;
      subtotalEl.textContent = formatRupiah(0);
      discountEl.textContent = formatRupiah(0);
      renderShippingStatus(shippingEl, shipHintEl, getShippingQuote());
      giftEl.textContent = formatRupiah(0);
      totalEl.textContent = formatRupiah(0);
      const qrisBadge = document.getElementById("orderQrisAmountBadge");
      if (qrisBadge) qrisBadge.textContent = formatRupiah(0);
      const qrisBox = document.getElementById("orderQrisInlinePreview");
      if (qrisBox) {
        const payVal = form.querySelector('input[name="paymentMethod"]:checked')?.value || "";
        qrisBox.style.display = payVal.includes("QRIS") ? "flex" : "none";
      }
      renderVoucherStatus(document.getElementById("orderVoucherStatus"), evaluateVoucher(voucherInput?.value, 0));
      const directWaBtn = document.getElementById("orderDirectWaBtn");
      if (directWaBtn) {
        directWaBtn.href = `https://wa.me/${STORE_CONFIG.whatsapp}?text=${encodeURIComponent("Halo Admin Rak Aksara, saya ingin memesan buku.")}`;
      }
      return null;
    }

    let subtotal = 0;
    let totalCopies = 0;
    const cardsHtml = [];
    const miniHtml = [];

    cart.forEach((item) => {
      const b = BOOKS.find((x) => x.id === item.id);
      if (!b) return;
      const p = getEffectivePrice(b);
      const line = p * item.qty;
      subtotal += line;
      totalCopies += item.qty;
      const isDirectBook = directId && b.id === directId;

      cardsHtml.push(`
        <div class="order-book-chip ${isDirectBook ? "is-direct" : ""}">
          <img src="${getBookCoverUrl(b)}" alt="${escapeXml(b.title)}" />
          <div style="min-width:0;">
            <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap;margin-bottom:2px;">
              <span class="book-cat-label">${b.category}</span>
              ${isDirectBook ? `<span class="tag tag-gold" style="font-size:0.68rem;padding:2px 7px;">Dipilih Langsung</span>` : ""}
            </div>
            <div style="font-weight:700;font-size:0.92rem;line-height:1.25;"><a href="detail.html?id=${b.id}">${b.title}</a></div>
            <div style="font-size:0.78rem;color:var(--text-muted);">${b.author} &bull; ${formatRupiah(p)} / eks</div>
          </div>
          <div style="display:flex;flex-direction:column;align-items:flex-end;gap:6px;">
            <strong style="color:var(--gold);font-size:0.92rem;">${formatRupiah(line)}</strong>
            <div style="display:flex;align-items:center;gap:6px;">
              <div class="qty-box" style="transform:scale(0.9);transform-origin:right;">
                <button type="button" onclick="changeOrderItemQty(${b.id}, -1)" aria-label="Kurangi jumlah">-</button>
                <span>${item.qty}</span>
                <button type="button" onclick="changeOrderItemQty(${b.id}, 1)" aria-label="Tambah jumlah">+</button>
              </div>
              <button class="btn btn-outline btn-sm" type="button" style="padding:4px 8px;font-size:0.74rem;" onclick="removeOrderItem(${b.id})">Hapus</button>
            </div>
          </div>
        </div>
      `);

      miniHtml.push(`
        <div class="order-mini-item">
          <img src="${getBookCoverUrl(b)}" alt="${escapeXml(b.title)}" />
          <div style="flex:1;min-width:0;">
            <div style="font-size:0.86rem;font-weight:700;line-height:1.25;">${b.title}</div>
            <div style="font-size:0.76rem;color:var(--text-muted);">${b.author} &times; ${item.qty} eks</div>
          </div>
          <strong style="font-size:0.88rem;white-space:nowrap;">${formatRupiah(line)}</strong>
        </div>
      `);
    });

    if (directWrap) {
      directWrap.innerHTML = `
        <div class="order-books-banner">
          <div style="display:flex;justify-content:space-between;align-items:center;gap:10px;flex-wrap:wrap;">
            <div>
              <div class="section-eyebrow">BUKU YANG AKAN KAMU BELI</div>
              <h2 style="font-family:var(--font-serif);margin:0;font-size:1.2rem;">&#128218; ${cart.length} Judul Buku (${totalCopies} Eksemplar) Siap Dipesan</h2>
            </div>
            <a class="btn btn-outline btn-sm" href="menu.html">+ Cari Buku Lain</a>
          </div>
          <div class="order-books-grid">${cardsHtml.join("")}</div>
        </div>
      `;
    }

    orderItemsEl.innerHTML = miniHtml.join("");

    const voucherStatusEl = document.getElementById("orderVoucherStatus");
    const voucherInfo = evaluateVoucher(voucherInput.value, subtotal);
    const discount = voucherInfo.discount;
    const shipQuote = getShippingQuote();
    const shipFee = shipQuote.ready ? shipQuote.fee : 0;
    const giftFee = giftCheck.checked ? STORE_CONFIG.giftWrapFee : 0;
    const grandTotal = Math.max(0, subtotal - discount + shipFee + giftFee);

    subtotalEl.textContent = formatRupiah(subtotal);
    discountEl.textContent = discount > 0 ? `-${formatRupiah(discount)}` : formatRupiah(0);
    renderShippingStatus(shippingEl, shipHintEl, shipQuote);
    giftEl.textContent = formatRupiah(giftFee);
    totalEl.textContent = formatRupiah(grandTotal);
    const qrisBadge = document.getElementById("orderQrisAmountBadge");
    if (qrisBadge) qrisBadge.textContent = formatRupiah(grandTotal);
    const qrisBox = document.getElementById("orderQrisInlinePreview");
    if (qrisBox) {
      const payVal = form.querySelector('input[name="paymentMethod"]:checked')?.value || "";
      qrisBox.style.display = payVal.includes("QRIS") ? "flex" : "none";
    }
    renderVoucherStatus(voucherStatusEl, voucherInfo);

    const directWaBtn = document.getElementById("orderDirectWaBtn");
    if (directWaBtn) {
      const detailedItems = cart.map((i) => {
        const b = BOOKS.find((x) => x.id === i.id);
        return b ? { id: b.id, title: b.title, qty: i.qty, price: getEffectivePrice(b) } : null;
      }).filter(Boolean);
      const paymentVal = form.querySelector('input[name="paymentMethod"]:checked')?.value || "QRIS (ShopeePay / All Payment)";
      const waText = buildOrderWhatsAppText({
        customerName: document.getElementById("orderName")?.value.trim() || "",
        customerWa: document.getElementById("orderWa")?.value.trim() || "",
        customerAddress: [cityInput?.value.trim(), document.getElementById("orderAddress")?.value.trim()].filter(Boolean).join(" — "),
        courier: courierSelect?.value || "",
        shipReady: shipQuote.ready,
        shipFee: shipQuote.fee,
        shipZone: shipQuote.zoneLabel,
        paymentMethod: paymentVal,
        isGift: Boolean(giftCheck?.checked),
        giftNote: document.getElementById("orderGiftNote")?.value.trim() || "",
        items: detailedItems,
        discount,
        voucherCode: voucherInfo.isValid ? voucherInfo.code : "",
        grandTotal
      }, "Halo Admin Rak Aksara, saya ingin konfirmasi pemesanan buku:");
      directWaBtn.href = `https://wa.me/${STORE_CONFIG.whatsapp}?text=${encodeURIComponent(waText)}`;
    }

    return { cart, subtotal, discount, voucherCode: voucherInfo.isValid ? voucherInfo.code : "", shipReady: shipQuote.ready, shipFee, shipZone: shipQuote.zoneLabel, giftFee, grandTotal };
  }

  window.changeOrderItemQty = function (id, delta) {
    const cart = getCart();
    const item = cart.find((i) => i.id === id);
    if (!item) return;
    item.qty += delta;
    if (item.qty <= 0) saveCart(cart.filter((i) => i.id !== id));
    else saveCart(cart);
    renderOrderSummary();
  };

  window.removeOrderItem = function (id) {
    saveCart(getCart().filter((i) => i.id !== id));
    renderOrderSummary();
  };

  bindVoucherControl(voucherInput, document.getElementById("orderApplyVoucherBtn"), renderOrderSummary);
  [courierSelect, cityInput, giftCheck, document.getElementById("orderName"), document.getElementById("orderWa"), document.getElementById("orderAddress"), document.getElementById("orderGiftNote")].forEach((el) => {
    el?.addEventListener("change", renderOrderSummary);
    el?.addEventListener("input", renderOrderSummary);
  });
  form.querySelectorAll('input[name="paymentMethod"]').forEach((r) => r.addEventListener("change", renderOrderSummary));

  // Live Gift Card Preview & Theme Selector
  const giftComposer = document.getElementById("orderGiftComposer");
  const giftPreviewEl = document.getElementById("orderGiftPreview");
  const giftNoteInput = document.getElementById("orderGiftNote");
  const orderNameInput = document.getElementById("orderName");
  const GIFT_THEME_LABELS = {
    kraft: "Kraft Minimalis",
    espresso: "Espresso Gold",
    floral: "Floral Klasik"
  };
  let activeGiftTheme = "kraft";

  function syncGiftPreview() {
    if (!giftComposer || !giftPreviewEl) return;
    const isChecked = Boolean(giftCheck?.checked);
    giftComposer.style.display = isChecked ? "grid" : "none";
    if (!isChecked) return;

    const toName = (orderNameInput?.value || "").trim() || "Sahabat Literasi";
    const msg = (giftNoteInput?.value || "").trim() || "Semoga setiap halaman buku ini menghadirkan inspirasi dan ketenangan baru untukmu.";
    giftPreviewEl.className = `gift-card-preview theme-${activeGiftTheme}`;
    giftPreviewEl.innerHTML = `
      <div style="font-size:0.7rem;text-transform:uppercase;letter-spacing:0.12em;font-weight:700;opacity:0.82;">KARTU UCAPAN RAK AKSARA &bull; ${GIFT_THEME_LABELS[activeGiftTheme]}</div>
      <div style="margin:6px 0 4px;font-weight:700;font-size:0.9rem;">Untuk: ${escapeXml(toName)}</div>
      <blockquote style="margin:4px 0 8px;font-size:1.05rem;line-height:1.45;">&ldquo;${escapeXml(msg)}&rdquo;</blockquote>
      <div style="font-size:0.76rem;opacity:0.8;">Dibungkus rapi dengan pita &amp; pelindung sudut ganda</div>
    `;
  }

  document.querySelectorAll("#orderGiftThemeRow [data-gift-theme]").forEach((btn) => {
    btn.addEventListener("click", () => {
      document.querySelectorAll("#orderGiftThemeRow [data-gift-theme]").forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      activeGiftTheme = btn.dataset.giftTheme;
      syncGiftPreview();
    });
  });

  giftCheck?.addEventListener("change", syncGiftPreview);
  giftNoteInput?.addEventListener("input", syncGiftPreview);
  orderNameInput?.addEventListener("input", syncGiftPreview);
  syncGiftPreview();

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const calc = renderOrderSummary();
    if (!calc || !calc.cart.length) {
      showToast("Tambahkan minimal 1 buku ke pesanan terlebih dahulu.");
      return;
    }
    if (!calc.shipReady) {
      showToast("Masukkan kota tujuan dan pilih ekspedisi terlebih dahulu agar ongkir dihitung.");
      if (!cityInput?.value.trim()) cityInput?.focus();
      else courierSelect?.focus();
      return;
    }

    const customerName = document.getElementById("orderName").value.trim();
    const customerWa = document.getElementById("orderWa").value.trim();
    const customerCity = cityInput?.value.trim() || "";
    const customerAddress = [customerCity, document.getElementById("orderAddress").value.trim()].filter(Boolean).join(" — ");
    const rawGiftNote = document.getElementById("orderGiftNote").value.trim();
    const giftNote = giftCheck.checked ? `[Tema: ${GIFT_THEME_LABELS[activeGiftTheme]}] ${rawGiftNote || "Kartu ucapan Rak Aksara"}` : "";
    const paymentMethod = form.querySelector('input[name="paymentMethod"]:checked')?.value || "QRIS (ShopeePay / All Payment)";
    const courier = courierSelect.value;

    const orderId = "RA-" + new Date().getFullYear() + "-" + Math.floor(1000 + Math.random() * 9000);
    const resiCode = "RAX" + Math.floor(100000000 + Math.random() * 900000000);
    const createdAt = new Date().toLocaleString("id-ID", { dateStyle: "long", timeStyle: "short" });

    const orderRecord = {
      orderId, invNo: "INV-" + orderId, resiCode, createdAt, customerName, customerWa, customerAddress,
      courier, paymentMethod, isGift: giftCheck.checked, giftNote,
      items: calc.cart.map((i) => {
        const b = BOOKS.find((x) => x.id === i.id);
        return { id: b.id, title: b.title, author: b.author, qty: i.qty, price: getEffectivePrice(b) };
      }),
      ...calc,
      status: "Menunggu Konfirmasi WhatsApp",
      steps: [
        `[Dibuat] Pesanan ${orderId} dicatat sistem Rak Aksara.`,
        `[Menunggu WhatsApp] Pembayaran via ${paymentMethod} dikonfirmasi langsung ke WhatsApp Admin (0851-6978-3314).`
      ]
    };

    const orders = getOrders();
    orders.unshift(orderRecord);
    saveOrders(orders);

    const waSummary = buildOrderWhatsAppText(orderRecord, "Halo Admin Rak Aksara, saya ingin melakukan pembayaran & konfirmasi pesanan:");
    const waUrl = `https://wa.me/${STORE_CONFIG.whatsapp}?text=${encodeURIComponent(waSummary)}`;

    renderInvoice(orderRecord, waUrl);
    renderSavedOrdersWidget("orderHistorySection");
    window.open(waUrl, "_blank", "noopener");
    showToast(`Pesanan ${orderId} dibuat & diarahkan langsung ke WhatsApp Pembayaran!`);
  });

  function renderInvoice(order, waUrlOverride = "") {
    invoiceSection.style.display = "block";
    const waUrl = waUrlOverride || `https://wa.me/${STORE_CONFIG.whatsapp}?text=${encodeURIComponent(buildOrderWhatsAppText(order, "Halo Admin Rak Aksara, saya ingin melakukan pembayaran & konfirmasi pesanan:"))}`;

    invoiceSection.innerHTML = `
      ${buildCuteInvoiceHtml(order, { boxId: "printableInvoice", showTimeline: true })}

      <div class="no-print" style="display:flex;flex-wrap:wrap;gap:10px;margin-top:16px;">
        <a class="btn btn-ember" id="invoiceDirectWaBtn" target="_blank" rel="noopener" href="${waUrl}">Bayar &amp; Konfirmasi ke WhatsApp</a>
        <button class="btn btn-gold" type="button" id="downloadInvoiceBtn">Simpan / Unduh Invoice (PDF)</button>
        <a class="btn btn-outline" href="shipping.html?resi=${encodeURIComponent(order.orderId)}">Lacak Pesanan</a>
      </div>
    `;

    document.getElementById("invoiceDirectWaBtn").addEventListener("click", () => {
      saveCart([]);
      renderOrderSummary();
      showToast("Mengarahkan pembayaran & rincian pesanan ke WhatsApp Admin.");
    });

    document.getElementById("downloadInvoiceBtn").addEventListener("click", () => {
      saveCuteInvoiceAsPdf(order, "printableInvoice");
    });

    invoiceSection.scrollIntoView({ behavior: "smooth" });
  }

  renderOrderSummary();
  renderSavedOrdersWidget("orderHistorySection");
}

/** Mounts a searchable book dropdown with cover thumbnails onto a picker container. */
function createSearchableBookPicker({ pickerId, triggerId, triggerContentId, searchId, listId, hiddenId, placeholder, getCategory, onSelect }) {
  const pickerEl = document.getElementById(pickerId);
  const triggerBtn = document.getElementById(triggerId);
  const triggerContentEl = document.getElementById(triggerContentId);
  const searchEl = document.getElementById(searchId);
  const listEl = document.getElementById(listId);
  const hiddenInput = document.getElementById(hiddenId);
  const menuEl = pickerEl?.querySelector(".complaint-picker-menu");
  if (!pickerEl || !triggerBtn) return null;

  function setOpen(open) {
    pickerEl.classList.toggle("open", open);
    triggerBtn.setAttribute("aria-expanded", open ? "true" : "false");
    if (open) {
      setTimeout(() => {
        searchEl?.focus({ preventScroll: true });
        menuEl?.scrollIntoView({ block: "nearest", behavior: "smooth" });
      }, 20);
    }
  }

  function selectBook(bookId) {
    const book = BOOKS.find((b) => b.id === Number(bookId));
    if (hiddenInput) hiddenInput.value = book ? String(book.id) : "";
    if (triggerContentEl) {
      if (!book) {
        triggerContentEl.className = "complaint-picker-placeholder";
        triggerContentEl.textContent = placeholder;
      } else {
        triggerContentEl.className = "complaint-picker-selected";
        triggerContentEl.innerHTML = `
          <img src="${getBookCoverUrl(book)}" alt="${escapeXml(book.title)}" onerror="fallbackBookCover(this, ${book.id})" />
          <span class="complaint-picker-selected-text">
            <strong>${book.title}</strong>
            <span>${book.category} &bull; ${formatRupiah(getEffectivePrice(book))}</span>
          </span>
        `;
      }
    }
    listEl?.querySelectorAll(".complaint-picker-item").forEach((el) => {
      el.classList.toggle("active", Number(el.dataset.bookId) === Number(bookId));
    });
    if (typeof onSelect === "function") onSelect(book || null);
  }

  function renderList(queryText = "") {
    if (!listEl) return;
    const catFilter = typeof getCategory === "function" ? String(getCategory() || "").trim() : "";
    const baseList = catFilter ? BOOKS.filter((b) => b.category === catFilter) : BOOKS;
    const q = String(queryText || "").trim().toLowerCase();
    const list = q
      ? baseList.filter((b) =>
          (b.title || "").toLowerCase().includes(q) ||
          (b.category || "").toLowerCase().includes(q) ||
          (b.author || "").toLowerCase().includes(q) ||
          (b.isbn || "").toLowerCase().includes(q)
        )
      : baseList;

    if (!list.length) {
      listEl.innerHTML = `<div style="padding:14px;text-align:center;color:var(--text-muted);font-size:0.86rem;">Buku "${escapeXml(queryText || catFilter)}" tidak ditemukan di katalog.</div>`;
      return;
    }

    const curId = Number(hiddenInput?.value || 0);
    listEl.innerHTML = list.slice(0, 80).map((b) => `
      <button type="button" class="complaint-picker-item ${b.id === curId ? "active" : ""}" data-book-id="${b.id}">
        <img src="${getBookCoverUrl(b)}" alt="Sampul ${escapeXml(b.title)}" loading="lazy" onerror="fallbackBookCover(this, ${b.id})" />
        <span class="complaint-picker-item-meta">
          <strong>${b.title}</strong>
          <span>${b.category} &bull; ${formatRupiah(getEffectivePrice(b))} &bull; ${b.author}</span>
        </span>
      </button>
    `).join("");
  }

  renderList("");
  listEl?.addEventListener("click", (e) => {
    const itemBtn = e.target.closest(".complaint-picker-item");
    if (!itemBtn) return;
    selectBook(itemBtn.dataset.bookId);
    setOpen(false);
  });
  triggerBtn.addEventListener("click", (e) => {
    e.stopPropagation();
    setOpen(!pickerEl.classList.contains("open"));
  });
  searchEl?.addEventListener("input", () => renderList(searchEl.value));
  document.addEventListener("click", (e) => {
    if (!pickerEl.contains(e.target)) setOpen(false);
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") setOpen(false);
  });

  return {
    setOpen,
    selectBook,
    refreshList: () => renderList(searchEl?.value || ""),
    reset: () => selectBook("")
  };
}

function initContactPage() {
  const form = document.getElementById("contactForm");
  if (form) {
    const consultKindInput = document.getElementById("contactConsultKind");
    const consultKindBtns = form.querySelectorAll("[data-consult-kind]");
    const consultTopicSelect = document.getElementById("contactTopic");
    const consultBookField = document.getElementById("consultBookField");
    const consultPicker = createSearchableBookPicker({
      pickerId: "consultBookPicker",
      triggerId: "consultBookTrigger",
      triggerContentId: "consultPickerTriggerContent",
      searchId: "consultBookSearch",
      listId: "consultBookList",
      hiddenId: "consultBookId",
      placeholder: "Cari & pilih buku terkait (mis. Laut Bercerita)"
    });
    const CONSULT_TOPICS = {
      product: [
        "Rekomendasi Buku & Pilihan Kategori",
        "Cek Ketersediaan Stok & Detail Edisi",
        "Info Jadwal Pre-Order & Paket Bundling",
        "Pilihan Kemasan Kado & Kartu Ucapan"
      ],
      service: [
        "Panduan Pemesanan, Checkout & Promo AKSARA15",
        "Pembayaran QRIS, Invoice & Konfirmasi Pesanan",
        "Informasi Ongkir, Kurir & Pickup Kampus USH",
        "Pengadaan Koleksi Sekolah / Kampus / Komunitas"
      ]
    };

    function setConsultKind(kind) {
      const mode = kind === "service" ? "service" : "product";
      consultKindBtns.forEach((b) => b.classList.toggle("active", b.dataset.consultKind === mode));
      if (consultKindInput) {
        consultKindInput.value = mode === "service" ? "Konsultasi Layanan" : "Konsultasi Produk";
      }
      if (consultTopicSelect) {
        consultTopicSelect.innerHTML = CONSULT_TOPICS[mode]
          .map((t) => `<option value="${t}">${t}</option>`)
          .join("");
      }
      if (consultBookField) {
        consultBookField.style.display = mode === "product" ? "grid" : "none";
      }
    }

    consultKindBtns.forEach((btn) => {
      btn.addEventListener("click", () => setConsultKind(btn.dataset.consultKind));
    });
    if (consultTopicSelect && consultKindBtns.length) setConsultKind("product");

    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const name = document.getElementById("contactName").value.trim();
      const email = document.getElementById("contactEmail").value.trim();
      const phone = document.getElementById("contactPhone").value.trim();
      const consultKind = consultKindInput?.value || "Konsultasi Produk";
      const topic = document.getElementById("contactTopic").value;
      const pickedBookId = Number(document.getElementById("consultBookId")?.value || 0);
      const pickedBook = consultKind === "Konsultasi Produk" && pickedBookId ? BOOKS.find((b) => b.id === pickedBookId) : null;
      const message = document.getElementById("contactMessage").value.trim();
      const errBox = document.getElementById("contactError");
      const okBox = document.getElementById("contactSuccess");

      errBox.style.display = "none";
      okBox.style.display = "none";

      if (name.length < 3) { errBox.textContent = "Nama lengkap minimal 3 karakter."; errBox.style.display = "block"; return; }
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) { errBox.textContent = "Format alamat email tidak valid."; errBox.style.display = "block"; return; }
      if (!/^[0-9+\-\s]{9,15}$/.test(phone)) { errBox.textContent = "Nomor WhatsApp harus berisi 9-15 digit angka."; errBox.style.display = "block"; return; }
      if (message.length < 10) { errBox.textContent = "Pesan konsultasi minimal 10 karakter agar admin dapat membantu dengan jelas."; errBox.style.display = "block"; return; }

      const bookInfoLine = pickedBook ? `\nProduk/Buku: ${pickedBook.title} (${pickedBook.category} — ${pickedBook.author})` : "";
      const waHref = `https://wa.me/${STORE_CONFIG.whatsapp}?text=${encodeURIComponent(`Halo Admin Rak Aksara (${consultKind} - ${topic}), saya ${name} (${phone}):${bookInfoLine}\n${message}`)}`;
      okBox.innerHTML = `Terima kasih, <strong>${name}</strong>! Pertanyaan <em>${consultKind} (${topic})</em> telah dicatat. <a href="${waHref}" target="_blank" rel="noopener" style="text-decoration:underline;font-weight:700;">Lanjutkan langsung via WhatsApp Layanan &amp; Pemesanan (0851-6978-3314) &rarr;</a>`;
      okBox.style.display = "block";
      form.reset();
      consultPicker?.reset();
      setConsultKind("product");
      showToast("Pesan konsultasi berhasil dikirim!");
    });
  }

  const complaintForm = document.getElementById("bookComplaintForm");
  if (!complaintForm) return;

  const typeInput = document.getElementById("complaintTypeInput");
  const typeBtns = complaintForm.querySelectorAll("[data-complaint-type]");
  const reasonInput = document.getElementById("complaintReasonInput");
  const reasonPillsEl = document.getElementById("complaintReasonPills");
  const solutionSelect = document.getElementById("complaintSolution");
  const categorySelect = document.getElementById("complaintCategory");
  const categoryReqMark = document.getElementById("complaintCategoryReqMark");
  const bookPriceInput = document.getElementById("complaintBookPrice");
  const bookIdInput = document.getElementById("complaintBookId");
  const bookReqMark = document.getElementById("complaintBookReqMark");
  const selectedBookCard = document.getElementById("complaintSelectedBookCard");
  const photoInput = document.getElementById("complaintPhotoInput");
  const photoDropzone = document.getElementById("complaintPhotoDropzone");
  const photoGrid = document.getElementById("complaintPhotoGrid");
  let activeComplaintMode = "product";
  let uploadedPhotos = [];

  if (categorySelect) {
    const categories = [...new Set(BOOKS.map((b) => b.category).filter(Boolean))].sort((a, b) => a.localeCompare(b, "id"));
    categorySelect.innerHTML = `<option value="">Semua Kategori Buku</option>` + categories.map((c) => `<option value="${escapeXml(c)}">${escapeXml(c)}</option>`).join("");
  }

  function formatOrderDateId(isoDate) {
    if (!isoDate) return "-";
    const parts = String(isoDate).split("-");
    if (parts.length !== 3) return isoDate;
    const parsed = new Date(Number(parts[0]), Number(parts[1]) - 1, Number(parts[2]));
    if (Number.isNaN(parsed.getTime())) return isoDate;
    return parsed.toLocaleDateString("id-ID", { day: "2-digit", month: "long", year: "numeric" });
  }

  const COMPLAINT_META = {
    product: {
      label: "Komplain Produk / Buku",
      defaultSolution: "Tukar Buku Baru (Retur)",
      reasons: [
        "Barang Cacat / Halaman Rusak",
        "Salah Kirim Judul / Edisi",
        "Cover Penyok / Kemasan Rusak",
        "Jumlah Buku Kurang",
        "Cetakan Buram / Halaman Hilang"
      ]
    },
    service: {
      label: "Komplain Pelayanan & Pengiriman",
      defaultSolution: "Perbaikan Layanan / Tindak Lanjut Admin",
      reasons: [
        "Paket Terlambat Melebihi Estimasi",
        "Status Resi Tidak Bergerak",
        "Pelayanan Admin / Kurir Kurang Baik",
        "Kemasan Paket Kurang Aman",
        "Permintaan Penukaran / Retur"
      ]
    },
    other: {
      label: "Komplain Lainnya / Pembayaran",
      defaultSolution: "Pengembalian Dana (Refund)",
      reasons: [
        "Kendala Pembayaran QRIS / Transfer",
        "Kode Promo AKSARA15 Bermasalah",
        "Pengembalian Dana (Refund)",
        "Ubah Alamat / Data Pesanan",
        "Keluhan Lainnya"
      ]
    }
  };

  function renderSelectedBookCard(book) {
    if (bookPriceInput) {
      if (!book) {
        bookPriceInput.value = "- (Otomatis muncul saat pilih buku)";
        bookPriceInput.classList.remove("has-price");
      } else {
        const effPrice = getEffectivePrice(book);
        bookPriceInput.value = book.price > effPrice
          ? `${formatRupiah(effPrice)} (Normal ${formatRupiah(book.price)})`
          : formatRupiah(effPrice);
        bookPriceInput.classList.add("has-price");
      }
    }
    if (book && categorySelect && categorySelect.value !== book.category) {
      categorySelect.value = book.category;
    }
    if (!selectedBookCard) return;
    if (!book) {
      selectedBookCard.style.display = "none";
      selectedBookCard.innerHTML = "";
      return;
    }
    const effectivePrice = getEffectivePrice(book);
    const hasDiscount = book.price > effectivePrice;
    selectedBookCard.innerHTML = `
      <img src="${getBookCoverUrl(book)}" alt="Sampul ${escapeXml(book.title)}" onerror="fallbackBookCover(this, ${book.id})" />
      <div class="complaint-selected-meta">
        <span class="complaint-selected-cat">${escapeXml(book.category)}</span>
        <strong>${escapeXml(book.title)}</strong>
        <div style="font-size:0.78rem;color:var(--text-muted);margin-bottom:4px;">${escapeXml(book.author)} &bull; ${escapeXml(book.publisher)}</div>
        <div class="complaint-selected-price">${formatRupiah(effectivePrice)}${hasDiscount ? `<del>${formatRupiah(book.price)}</del>` : ""}</div>
      </div>
      <button type="button" class="btn btn-outline btn-sm" id="clearComplaintBookBtn">Hapus Pilihan</button>
    `;
    selectedBookCard.style.display = "flex";
    document.getElementById("clearComplaintBookBtn")?.addEventListener("click", () => {
      complaintPicker?.reset();
    });
  }

  const complaintPicker = createSearchableBookPicker({
    pickerId: "complaintBookPicker",
    triggerId: "complaintBookTrigger",
    triggerContentId: "complaintPickerTriggerContent",
    searchId: "complaintBookSearch",
    listId: "complaintBookList",
    hiddenId: "complaintBookId",
    placeholder: "Pilih buku yang ingin Anda laporkan (mis. Laut Bercerita)",
    getCategory: () => categorySelect?.value || "",
    onSelect: renderSelectedBookCard
  });

  categorySelect?.addEventListener("change", () => {
    const selectedCat = categorySelect.value;
    const currentBook = BOOKS.find((b) => b.id === Number(bookIdInput?.value));
    if (selectedCat && currentBook && currentBook.category !== selectedCat) {
      complaintPicker?.reset();
    }
    complaintPicker?.refreshList();
  });

  function renderReasonPills(mode) {
    const meta = COMPLAINT_META[mode] || COMPLAINT_META.product;
    const reasons = meta.reasons;
    if (reasonInput) reasonInput.value = reasons[0];
    if (!reasonPillsEl) return;
    reasonPillsEl.innerHTML = reasons
      .map((r, idx) => `<button type="button" class="complaint-reason-pill ${idx === 0 ? "active" : ""}" data-reason="${escapeXml(r)}">${escapeXml(r)}</button>`)
      .join("");
    reasonPillsEl.querySelectorAll(".complaint-reason-pill").forEach((pill) => {
      pill.addEventListener("click", () => {
        reasonPillsEl.querySelectorAll(".complaint-reason-pill").forEach((el) => el.classList.remove("active"));
        pill.classList.add("active");
        if (reasonInput) reasonInput.value = pill.dataset.reason || "";
      });
    });
  }

  function setComplaintMode(mode) {
    activeComplaintMode = COMPLAINT_META[mode] ? mode : "product";
    const meta = COMPLAINT_META[activeComplaintMode];
    typeBtns.forEach((b) => b.classList.toggle("active", b.dataset.complaintType === activeComplaintMode));
    if (typeInput) typeInput.value = meta.label;
    if (solutionSelect) solutionSelect.value = meta.defaultSolution;
    if (bookReqMark) {
      bookReqMark.textContent = activeComplaintMode === "product" ? "*" : "(Opsional)";
      bookReqMark.style.color = activeComplaintMode === "product" ? "var(--ember)" : "var(--text-muted)";
    }
    if (categoryReqMark) {
      categoryReqMark.textContent = activeComplaintMode === "product" ? "*" : "(Opsional)";
      categoryReqMark.style.color = activeComplaintMode === "product" ? "var(--ember)" : "var(--text-muted)";
    }
    renderReasonPills(activeComplaintMode);
  }

  typeBtns.forEach((btn) => {
    btn.addEventListener("click", () => setComplaintMode(btn.dataset.complaintType));
  });
  setComplaintMode("product");

  function renderUploadedPhotos() {
    if (!photoGrid) return;
    photoGrid.innerHTML = uploadedPhotos.map((p, idx) => `
      <div class="complaint-photo-thumb">
        <img src="${p.dataUrl}" alt="${escapeXml(p.name)}" />
        <button type="button" class="complaint-photo-remove" data-remove-photo="${idx}" aria-label="Hapus foto ${escapeXml(p.name)}">&times;</button>
        <div class="complaint-photo-caption" title="${escapeXml(p.name)}">${escapeXml(p.name)}</div>
      </div>
    `).join("");
    photoGrid.querySelectorAll("[data-remove-photo]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const idx = Number(btn.dataset.removePhoto);
        uploadedPhotos.splice(idx, 1);
        renderUploadedPhotos();
      });
    });
  }

  function handlePhotoFiles(fileList) {
    const incoming = Array.from(fileList || []);
    if (!incoming.length) return;
    for (const file of incoming) {
      if (uploadedPhotos.length >= 3) {
        showToast("Maksimal 3 foto bukti yang dapat diunggah.", "error");
        break;
      }
      if (!file.type.startsWith("image/")) {
        showToast(`File ${file.name} bukan gambar (gunakan JPG/PNG/WebP).`, "error");
        continue;
      }
      if (file.size > 5 * 1024 * 1024) {
        showToast(`Ukuran ${file.name} melebihi batas 5 MB.`, "error");
        continue;
      }
      const reader = new FileReader();
      reader.onload = () => {
        if (uploadedPhotos.length < 3) {
          uploadedPhotos.push({ name: file.name, sizeKb: Math.max(1, Math.round(file.size / 1024)), dataUrl: String(reader.result || "") });
          renderUploadedPhotos();
        }
      };
      reader.readAsDataURL(file);
    }
    if (photoInput) photoInput.value = "";
  }

  photoDropzone?.addEventListener("click", () => photoInput?.click());
  photoDropzone?.addEventListener("keydown", (e) => {
    if (e.key === "Enter" || e.key === " ") { e.preventDefault(); photoInput?.click(); }
  });
  photoDropzone?.addEventListener("dragover", (e) => { e.preventDefault(); photoDropzone.classList.add("is-dragover"); });
  photoDropzone?.addEventListener("dragleave", () => photoDropzone.classList.remove("is-dragover"));
  photoDropzone?.addEventListener("drop", (e) => {
    e.preventDefault();
    photoDropzone.classList.remove("is-dragover");
    handlePhotoFiles(e.dataTransfer?.files);
  });
  photoInput?.addEventListener("change", () => handlePhotoFiles(photoInput.files));

  const params = new URLSearchParams(window.location.search);
  const preBookId = Number(params.get("book") || "");
  if (preBookId) complaintPicker?.selectBook(preBookId);

  complaintForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const errBox = document.getElementById("complaintError");
    const okBox = document.getElementById("complaintSuccess");
    errBox.style.display = "none";
    okBox.style.display = "none";

    const selectedBook = BOOKS.find((b) => b.id === Number(bookIdInput?.value));
    const name = document.getElementById("complaintName")?.value.trim() || "";
    const email = document.getElementById("complaintEmail")?.value.trim() || "";
    const whatsapp = document.getElementById("complaintWhatsapp")?.value.trim() || "";
    const orderDate = document.getElementById("complaintOrderDate")?.value.trim() || "";
    const orderNo = document.getElementById("complaintOrderNo")?.value.trim() || "";
    const selectedCategory = categorySelect?.value.trim() || "";
    const complaintType = typeInput?.value || "Komplain Produk / Buku";
    const complaintReason = reasonInput?.value || "";
    const complaintSolution = solutionSelect?.value || "";
    const detail = document.getElementById("complaintDetail")?.value.trim() || "";

    if (name.length < 2) {
      errBox.textContent = "Masukkan nama lengkap Anda terlebih dahulu.";
      errBox.style.display = "block";
      document.getElementById("complaintName")?.focus();
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      errBox.textContent = "Masukkan alamat email yang valid.";
      errBox.style.display = "block";
      document.getElementById("complaintEmail")?.focus();
      return;
    }
    if (!/^[0-9+\-\s]{9,15}$/.test(whatsapp)) {
      errBox.textContent = "Masukkan nomor WhatsApp aktif yang valid (9-15 digit).";
      errBox.style.display = "block";
      document.getElementById("complaintWhatsapp")?.focus();
      return;
    }
    if (!orderDate) {
      errBox.textContent = "Pilih tanggal pemesanan Anda terlebih dahulu.";
      errBox.style.display = "block";
      document.getElementById("complaintOrderDate")?.focus();
      return;
    }
    if (activeComplaintMode === "product" && !selectedBook) {
      errBox.textContent = "Pilih judul buku yang ingin dikomplain terlebih dahulu.";
      errBox.style.display = "block";
      complaintPicker?.setOpen(true);
      return;
    }
    if (detail.length < 5) {
      errBox.textContent = "Tuliskan pesan komplain Anda minimal 5 karakter.";
      errBox.style.display = "block";
      document.getElementById("complaintDetail")?.focus();
      return;
    }

    const effectivePrice = selectedBook ? getEffectivePrice(selectedBook) : 0;
    const categoryLabel = selectedBook ? selectedBook.category : (selectedCategory || "Semua Kategori");
    const titleLabel = selectedBook ? selectedBook.title : "-";
    const priceLine = selectedBook
      ? `${formatRupiah(effectivePrice)}${selectedBook.price > effectivePrice ? ` (Normal ${formatRupiah(selectedBook.price)})` : ""}`
      : "-";
    const photoLine = uploadedPhotos.length
      ? `${uploadedPhotos.length} foto (${uploadedPhotos.map((p) => p.name).join(", ")}) — siap dilampirkan di chat WhatsApp`
      : "Belum ada foto terlampir";

    const lines = [
      "Halo Admin Pengaduan Rak Aksara, saya ingin mengajukan komplain:",
      "",
      `Tanggal Pemesanan: ${formatOrderDateId(orderDate)} (${orderDate})`,
      `Nama: ${name}`,
      `Email: ${email}`,
      `No. WhatsApp: ${whatsapp}`,
      orderNo ? `Order ID / No. Resi: ${orderNo}` : "",
      `Jenis Komplain: ${complaintType}${complaintReason ? ` — ${complaintReason}` : ""}`,
      complaintSolution ? `Solusi yang Diinginkan: ${complaintSolution}` : "",
      `Kategori Buku: ${categoryLabel}`,
      `Judul Buku: ${titleLabel}`,
      `Harga Buku: ${priceLine}`,
      selectedBook ? `Penulis & Penerbit: ${selectedBook.author} — ${selectedBook.publisher}` : "",
      `Foto Produk / Bukti: ${photoLine}`,
      "",
      "Pesan Komplain:",
      detail
    ].filter((line, idx, arr) => line !== "" || (idx > 0 && arr[idx - 1] !== ""));

    const messageText = lines.join("\n");
    const targetWa = STORE_CONFIG.complaintWhatsapp || STORE_CONFIG.whatsapp;
    const waHref = `https://wa.me/${targetWa}?text=${encodeURIComponent(messageText)}`;

    const subjectText = selectedBook ? `buku <strong>${escapeXml(selectedBook.title)}</strong>` : `<strong>${escapeXml(complaintType)}</strong>`;
    okBox.innerHTML = `
      <div>Komplain ${subjectText} siap dikirim! Mengarahkan ke WhatsApp Pengaduan (<code>0895-1014-6753</code>)...</div>
      <div style="margin-top:6px;"><a href="${waHref}" target="_blank" rel="noopener" style="color:var(--ember);font-weight:700;text-decoration:underline;">Klik di sini bila WhatsApp belum terbuka otomatis &rarr;</a></div>
      <div class="complaint-wa-preview">${escapeXml(messageText)}</div>
    `;
    okBox.style.display = "block";
    showToast("Mengarahkan komplain Anda langsung ke WhatsApp Pengaduan!");
    try { window.open(waHref, "_blank", "noopener"); } catch {}
  });
}

function initSmoothScrolling() {
  // Back-to-top button
  let topBtn = document.getElementById("backToTopBtn");
  if (!topBtn) {
    topBtn = document.createElement("button");
    topBtn.id = "backToTopBtn";
    topBtn.className = "back-to-top-btn no-print";
    topBtn.type = "button";
    topBtn.setAttribute("aria-label", "Kembali ke atas");
    topBtn.innerHTML = "&#8593;";
    document.body.appendChild(topBtn);
  }

  let currentY = window.scrollY;
  let targetY = window.scrollY;
  let rafId = null;

  function updateBackToTopVisibility() {
    topBtn.classList.toggle("show", window.scrollY > 360);
  }

  topBtn.addEventListener("click", () => {
    if (rafId) {
      cancelAnimationFrame(rafId);
      rafId = null;
    }
    targetY = 0;
    window.scrollTo({ top: 0, behavior: "smooth" });
  });

  window.addEventListener("scroll", () => {
    updateBackToTopVisibility();
    if (!rafId) {
      currentY = window.scrollY;
      targetY = window.scrollY;
    }
  }, { passive: true });

  updateBackToTopVisibility();

  // Smooth inertial mouse-wheel scrolling (respects reduced motion & inner scrollables)
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

  function stepScroll() {
    const diff = targetY - currentY;
    if (Math.abs(diff) < 0.35) {
      window.scrollTo({ top: targetY, behavior: "instant" });
      currentY = targetY;
      rafId = null;
      return;
    }
    currentY += diff * 0.11;
    window.scrollTo({ top: currentY, behavior: "instant" });
    rafId = requestAnimationFrame(stepScroll);
  }

  window.addEventListener("wheel", (e) => {
    if (e.ctrlKey || e.metaKey || e.shiftKey) return;
    if (e.target.closest(".rak-modal, .store-list-items, .cat-dropdown-menu, .nav-links, textarea, select")) return;
    if (Math.abs(e.deltaX) > Math.abs(e.deltaY)) return;
    if (Math.abs(e.deltaY) < 1) return;

    e.preventDefault();
    if (!rafId) {
      currentY = window.scrollY;
      targetY = window.scrollY;
    }
    const delta = e.deltaMode === 1 ? e.deltaY * 36 : e.deltaY;
    const maxScroll = Math.max(0, document.documentElement.scrollHeight - window.innerHeight);
    targetY = Math.min(maxScroll, Math.max(0, targetY + delta));

    if (!rafId) {
      rafId = requestAnimationFrame(stepScroll);
    }
  }, { passive: false });
}

function initBookQuiz() {
  const host = document.getElementById("homeBookQuiz");
  if (!host) return;

  const QUESTIONS = [
    {
      key: "mood",
      title: "1. Suasana bacaan apa yang paling Anda butuhkan sekarang?",
      options: [
        { val: "fiksi", label: "Cerita & Sastra Menyentuh", desc: "Fiksi & Sastra, Novel", cats: ["Fiksi & Sastra", "Novel"] },
        { val: "growth", label: "Motivasi, Kebiasaan & Karier", desc: "Pengembangan Diri, Bisnis & Ekonomi", cats: ["Pengembangan Diri", "Bisnis & Ekonomi"] },
        { val: "wawasan", label: "Sejarah, Sosial, Sains & Spiritualitas", desc: "Sejarah & Biografi, Agama, Sains, Politik", cats: ["Sejarah & Biografi", "Agama & Spiritualitas", "Sains & Teknologi", "Politik & Sosial", "Pendidikan & Referensi"] },
        { val: "santai", label: "Visual, Kreatif & Bacaan Keluarga", desc: "Komik & Manga, Buku Anak, Seni & Kreativitas", cats: ["Komik & Manga", "Buku Anak", "Seni & Kreativitas"] }
      ]
    },
    {
      key: "length",
      title: "2. Seberapa tebal buku yang nyaman Anda selesaikan?",
      options: [
        { val: "short", label: "Ringan (< 260 halaman)", desc: "Cepat tamat di akhir pekan" },
        { val: "medium", label: "Sedang (260 – 380 halaman)", desc: "Pas untuk teman kopi sore" },
        { val: "deep", label: "Mendalam (> 380 halaman)", desc: "Eksplorasi penuh & berkesan lama" },
        { val: "any", label: "Bebas semua ketebalan", desc: "Tampilkan semua opsi terbaik" }
      ]
    },
    {
      key: "budget",
      title: "3. Rentang anggaran belanja buku Anda?",
      options: [
        { val: "low", label: "Hemat (< Rp 95.000)", desc: "Ramah kantong mahasiswa" },
        { val: "mid", label: "Menengah (Rp 95.000 – Rp 130.000)", desc: "Edisi populer & best seller" },
        { val: "high", label: "Kolektor (> Rp 130.000)", desc: "Edisi tebal / referensi spesial" },
        { val: "all", label: "Semua rentang harga", desc: "Cari kecocokan isi terbaik" }
      ]
    }
  ];

  let step = 0;
  const answers = {};

  function renderQuiz() {
    if (step < QUESTIONS.length) {
      const q = QUESTIONS[step];
      host.innerHTML = `
        <div style="display:flex;justify-content:space-between;align-items:center;gap:10px;flex-wrap:wrap;">
          <div>
            <div class="section-eyebrow">PENCARI BACAAN PINTAR &bull; LANGKAH ${step + 1} DARI ${QUESTIONS.length}</div>
            <h2 style="font-family:var(--font-serif);margin:0 0 4px;">Bingung Mau Baca Apa?</h2>
            <p style="margin:0;color:var(--text-muted);font-size:0.9rem;">${q.title}</p>
          </div>
          ${step > 0 ? `<button class="btn btn-outline btn-sm" type="button" id="quizBackBtn">&larr; Sebelumnya</button>` : `<span class="tag tag-gold">Kuis 15 Detik</span>`}
        </div>
        <div class="quiz-options-grid">
          ${q.options.map((opt) => `
            <button class="quiz-option-btn" type="button" data-quiz-val="${opt.val}">
              <strong>${opt.label}</strong>
              <span>${opt.desc}</span>
            </button>
          `).join("")}
        </div>
      `;

      host.querySelectorAll("[data-quiz-val]").forEach((btn) => {
        btn.addEventListener("click", () => {
          answers[q.key] = btn.dataset.quizVal;
          step += 1;
          renderQuiz();
        });
      });

      document.getElementById("quizBackBtn")?.addEventListener("click", () => {
        step = Math.max(0, step - 1);
        renderQuiz();
      });
      return;
    }

    const moodOpt = QUESTIONS[0].options.find((o) => o.val === answers.mood) || QUESTIONS[0].options[0];
    const scored = BOOKS.map((b) => {
      let score = 0;
      if (moodOpt.cats.includes(b.category)) score += 50;
      const pages = Number(b.pages || 300);
      if (answers.length === "short" && pages < 260) score += 20;
      else if (answers.length === "medium" && pages >= 260 && pages <= 380) score += 20;
      else if (answers.length === "deep" && pages > 380) score += 20;
      else if (answers.length === "any") score += 10;

      const price = getEffectivePrice(b);
      if (answers.budget === "low" && price < 95000) score += 20;
      else if (answers.budget === "mid" && price >= 95000 && price <= 130000) score += 20;
      else if (answers.budget === "high" && price > 130000) score += 20;
      else if (answers.budget === "all") score += 10;

      if (b.isBestSeller) score += 5;
      return { book: b, score };
    })
      .sort((a, b) => b.score - a.score || b.book.soldCount - a.book.soldCount)
      .slice(0, 3)
      .map((x) => x.book);

    host.innerHTML = `
      <div style="display:flex;justify-content:space-between;align-items:flex-end;gap:12px;flex-wrap:wrap;margin-bottom:18px;">
        <div>
          <div class="section-eyebrow">HASIL KURASI RAK AKSARA</div>
          <h2 style="font-family:var(--font-serif);margin:0 0 4px;">3 Rekomendasi Terbaik Untuk Anda</h2>
          <p style="margin:0;color:var(--text-muted);font-size:0.9rem;">Dipilih berdasarkan minat <strong>${moodOpt.label}</strong> yang Anda pilih.</p>
        </div>
        <button class="btn btn-gold btn-sm" type="button" id="quizResetBtn">&#8635; Ulangi Kuis</button>
      </div>
      <div class="book-grid">${scored.map(renderBookCard).join("")}</div>
    `;

    document.getElementById("quizResetBtn")?.addEventListener("click", () => {
      step = 0;
      renderQuiz();
    });
  }

  renderQuiz();
}

function initVisualPolish() {
  // Slim golden top scroll progress bar & sticky header elevation
  let bar = document.getElementById("scrollProgressBar");
  if (!bar) {
    bar = document.createElement("div");
    bar.id = "scrollProgressBar";
    bar.className = "scroll-progress-bar no-print";
    document.body.prepend(bar);
  }
  const header = document.querySelector(".site-header");

  function syncScrollUI() {
    const doc = document.documentElement;
    const maxScroll = Math.max(1, doc.scrollHeight - window.innerHeight);
    const pct = Math.min(100, Math.max(0, (window.scrollY / maxScroll) * 100));
    bar.style.width = `${pct.toFixed(2)}%`;
    if (header) header.classList.toggle("scrolled", window.scrollY > 24);
  }

  window.addEventListener("scroll", syncScrollUI, { passive: true });
  syncScrollUI();

  // Gentle scroll reveal for static cards/panels across all pages
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches || window.location.hash) return;
  if (!("IntersectionObserver" in window)) return;

  const targets = document.querySelectorAll(
    ".section-header, .promo-strip-card, .po-carousel-wrap, .category-card, .quiz-box, .testimonial-card, .bundle-card, .about-story-card, .about-stat-card, .about-timeline-card, .about-vision-card, .about-mission-card, .about-pillar-card, .about-cat-chip, .faq-item, .panel-card, .detail-grid, .content-prose, .promo-banner"
  );

  const revealIfVisible = () => {
    targets.forEach((el) => {
      if (!el.classList.contains("reveal-target") || el.classList.contains("is-visible")) return;
      const rect = el.getBoundingClientRect();
      if (rect.top <= window.innerHeight * 1.15) {
        el.classList.add("is-visible");
      }
    });
  };

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.04, rootMargin: "0px 0px -10px 0px" }
  );

  targets.forEach((el) => {
    const rect = el.getBoundingClientRect();
    if (rect.top < window.innerHeight * 1.05) return;
    el.classList.add("reveal-target");
    observer.observe(el);
  });

  window.addEventListener("scroll", revealIfVisible, { passive: true });
  window.addEventListener("hashchange", revealIfVisible);
  window.addEventListener("load", revealIfVisible);
  setTimeout(revealIfVisible, 180);
  // Guarantee every section becomes visible even if IntersectionObserver skips off-screen jumps
  setTimeout(() => {
    targets.forEach((el) => el.classList.add("is-visible"));
  }, 900);
}

function initAutoplayVideos() {
  const stopAllPageMedia = () => {
    document.querySelectorAll("video, audio").forEach((media) => {
      try {
        media.pause();
        media.muted = true;
      } catch {}
    });
  };

  window.addEventListener("pagehide", stopAllPageMedia);
  window.addEventListener("beforeunload", stopAllPageMedia);
  document.addEventListener("visibilitychange", () => {
    if (document.hidden) stopAllPageMedia();
  });
  document.addEventListener("click", (e) => {
    const link = e.target.closest("a[href]");
    if (!link) return;
    const href = link.getAttribute("href") || "";
    if (!href || href.startsWith("#") || href.startsWith("javascript:")) return;
    stopAllPageMedia();
  });

  // Never let two videos on the same page play at the same time
  document.querySelectorAll("video").forEach((vid) => {
    vid.addEventListener("play", () => {
      document.querySelectorAll("video").forEach((other) => {
        if (other !== vid && !other.paused) {
          other.pause();
        }
      });
    });
  });

  document.querySelectorAll("video[autoplay]").forEach((vid) => {
    if (vid.id === "homePromoVideo" || vid.id === "aboutAnimVideo") return;
    vid.muted = true;
    vid.defaultMuted = true;
    const parentDetails = vid.closest("details");
    const tryPlay = () => {
      if (document.hidden) return;
      if (parentDetails && !parentDetails.open) return;
      if (vid.paused) vid.play().catch(() => {});
    };

    if (parentDetails) {
      parentDetails.addEventListener("toggle", () => {
        if (parentDetails.open) tryPlay();
        else vid.pause();
      });
    }

    if ("IntersectionObserver" in window) {
      const io = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) tryPlay();
            else if (!vid.paused) vid.pause();
          });
        },
        { threshold: 0.1 }
      );
      io.observe(vid);
    }

    tryPlay();
  });

  const setupFullscreenShowcaseVideo = ({ videoId, showcaseId, playBtnId, muteBtnId }) => {
    const promoVideo = document.getElementById(videoId);
    const showcaseEl = document.getElementById(showcaseId);
    const playBtn = document.getElementById(playBtnId);
    const muteBtn = document.getElementById(muteBtnId);
    if (!promoVideo) return;

    let userExplicitlyMuted = false;
    let userExplicitlyPaused = false;
    let awaitingGestureUnmute = false;
    let isShowcaseVisible = false;

    const isShowcaseInView = () => {
      if (!showcaseEl) return false;
      const rect = showcaseEl.getBoundingClientRect();
      const vh = window.innerHeight || document.documentElement.clientHeight || 0;
      if (rect.height <= 0 || vh <= 0) return false;
      const visiblePx = Math.min(rect.bottom, vh) - Math.max(rect.top, 0);
      return visiblePx >= Math.min(rect.height * 0.2, 140);
    };

    const syncButtons = () => {
      if (playBtn) playBtn.innerHTML = promoVideo.paused ? "&#9654; Putar" : "&#10074;&#10074; Jeda";
      if (muteBtn) {
        const muted = promoVideo.muted;
        muteBtn.classList.toggle("is-muted-hint", muted);
        muteBtn.innerHTML = muted ? "&#127925; Nyalakan Lagu" : "&#128266; Lagu Aktif";
      }
    };

    const stopShowcaseMedia = () => {
      awaitingGestureUnmute = false;
      promoVideo.pause();
      promoVideo.muted = true;
      syncButtons();
    };

    const startWithPreferredAudio = () => {
      if (document.hidden || userExplicitlyPaused || !isShowcaseInView()) return;
      if (userExplicitlyMuted) {
        promoVideo.muted = true;
        if (promoVideo.paused) promoVideo.play().catch(() => {});
        syncButtons();
        return;
      }
      promoVideo.muted = false;
      promoVideo.defaultMuted = false;
      promoVideo.volume = 1;
      const playPromise = promoVideo.play();
      if (playPromise && typeof playPromise.then === "function") {
        playPromise
          .then(() => {
            awaitingGestureUnmute = false;
            syncButtons();
          })
          .catch(() => {
            promoVideo.muted = true;
            awaitingGestureUnmute = true;
            promoVideo.play().catch(() => {});
            syncButtons();
          });
      } else {
        syncButtons();
      }
    };

    const handleShowcaseVisibility = () => {
      const nowVisible = !document.hidden && isShowcaseInView();
      if (nowVisible === isShowcaseVisible) return;
      isShowcaseVisible = nowVisible;
      if (nowVisible) {
        if (!userExplicitlyPaused) startWithPreferredAudio();
      } else {
        stopShowcaseMedia();
      }
    };

    document.addEventListener("visibilitychange", () => {
      if (document.hidden) {
        isShowcaseVisible = false;
        stopShowcaseMedia();
      } else {
        handleShowcaseVisibility();
      }
    });

    window.addEventListener("pageshow", handleShowcaseVisibility);

    window.addEventListener("pagehide", () => {
      isShowcaseVisible = false;
      stopShowcaseMedia();
    });

    window.addEventListener("scroll", handleShowcaseVisibility, { passive: true });
    window.addEventListener("resize", handleShowcaseVisibility, { passive: true });

    const unlockAudioOnGesture = (e) => {
      if (document.hidden || userExplicitlyMuted || userExplicitlyPaused) return;
      if (!isShowcaseInView()) return;
      if (!awaitingGestureUnmute && !promoVideo.muted) return;
      const targetEl = e.target && e.target.nodeType === 1 ? e.target : null;
      if (targetEl) {
        if (muteBtn && muteBtn.contains(targetEl)) return;
        if (playBtn && playBtn.contains(targetEl)) return;
        const outgoing = targetEl.closest("a[href]");
        const href = outgoing?.getAttribute("href") || "";
        if (outgoing && href && !href.startsWith("#") && !href.startsWith("javascript:")) return;
      }
      awaitingGestureUnmute = false;
      promoVideo.muted = false;
      promoVideo.volume = 1;
      promoVideo.play().catch(() => {});
      syncButtons();
    };

    document.addEventListener("pointerdown", unlockAudioOnGesture, { passive: true });
    document.addEventListener("touchend", unlockAudioOnGesture, { passive: true });
    document.addEventListener("keydown", unlockAudioOnGesture, { passive: true });

    showcaseEl?.addEventListener("click", (e) => {
      if (e.target.closest("a, button")) return;
      if (promoVideo.muted) {
        userExplicitlyMuted = false;
        userExplicitlyPaused = false;
        awaitingGestureUnmute = false;
        promoVideo.muted = false;
        promoVideo.volume = 1;
        if (promoVideo.paused) promoVideo.play().catch(() => {});
      } else if (promoVideo.paused) {
        userExplicitlyPaused = false;
        promoVideo.play().catch(() => {});
      } else {
        userExplicitlyPaused = true;
        promoVideo.pause();
      }
      syncButtons();
    });

    playBtn?.addEventListener("click", () => {
      if (promoVideo.paused) {
        userExplicitlyPaused = false;
        if (!userExplicitlyMuted) {
          awaitingGestureUnmute = false;
          promoVideo.muted = false;
          promoVideo.volume = 1;
        }
        promoVideo.play().catch(() => {});
      } else {
        userExplicitlyPaused = true;
        promoVideo.pause();
      }
      syncButtons();
    });

    muteBtn?.addEventListener("click", () => {
      if (promoVideo.muted) {
        userExplicitlyMuted = false;
        userExplicitlyPaused = false;
        awaitingGestureUnmute = false;
        promoVideo.muted = false;
        promoVideo.volume = 1;
        if (promoVideo.paused) promoVideo.play().catch(() => {});
      } else {
        userExplicitlyMuted = true;
        awaitingGestureUnmute = false;
        promoVideo.muted = true;
      }
      syncButtons();
    });

    if ("IntersectionObserver" in window && showcaseEl) {
      const io = new IntersectionObserver(handleShowcaseVisibility, { threshold: [0, 0.2, 0.5] });
      io.observe(showcaseEl);
    }

    promoVideo.addEventListener("play", syncButtons);
    promoVideo.addEventListener("pause", syncButtons);
    promoVideo.addEventListener("volumechange", syncButtons);
    if (isShowcaseInView() && !document.hidden) {
      handleShowcaseVisibility();
    } else {
      stopShowcaseMedia();
    }
  };

  setupFullscreenShowcaseVideo({
    videoId: "homePromoVideo",
    showcaseId: "video-showcase",
    playBtnId: "homeVideoPlayBtn",
    muteBtnId: "homeVideoMuteBtn"
  });

  setupFullscreenShowcaseVideo({
    videoId: "aboutAnimVideo",
    showcaseId: "video-animasi",
    playBtnId: "aboutVideoPlayBtn",
    muteBtnId: "aboutVideoMuteBtn"
  });

  const tutBtn = document.getElementById("homeTutorialToggleBtn");
  const tutScreen = document.getElementById("tutorial-video-layar");
  const tutVideo = document.getElementById("homeTutorialVideo");
  if (tutBtn && tutScreen) {
    const stopTutorialVideo = () => {
      if (!tutVideo) return;
      tutVideo.pause();
      tutVideo.muted = true;
    };

    const setTutorialOpen = (open) => {
      tutScreen.hidden = !open;
      tutScreen.style.display = open ? "flex" : "none";
      tutBtn.setAttribute("aria-expanded", open ? "true" : "false");
      tutBtn.innerHTML = open ? "Tutup Video Tutorial &uarr;" : "Tonton Video Tutorial &darr;";
      if (tutVideo) {
        if (open) {
          tutVideo.muted = false;
          tutVideo.volume = 1;
          const p = tutVideo.play();
          if (p && typeof p.catch === "function") {
            p.catch(() => {
              tutVideo.muted = true;
              tutVideo.play().catch(() => {});
            });
          }
        } else {
          stopTutorialVideo();
        }
      }
      if (open) {
        setTimeout(() => {
          tutScreen.scrollIntoView({ behavior: "smooth", block: "start" });
        }, 30);
      }
    };

    tutBtn.addEventListener("click", () => {
      setTutorialOpen(tutScreen.hidden);
    });

    if ("IntersectionObserver" in window && tutVideo) {
      const tutIo = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (!entry.isIntersecting && !tutVideo.paused) {
              stopTutorialVideo();
            }
          });
        },
        { threshold: 0.08 }
      );
      tutIo.observe(tutScreen);
    }
  }
}

document.addEventListener("DOMContentLoaded", () => {
  initLayout();
  initSmoothScrolling();
  initHomePage();
  initBookQuiz();
  initCatalogPage();
  initDetailPage();
  initCartPage();
  initWishlistPage();
  initCategoryPage();
  initCollectionPages();
  initShippingTracker();
  initOrderPage();
  initContactPage();
  initVisualPolish();
  initAutoplayVideos();
});
