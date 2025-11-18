// js/stok-app.js
var app = new Vue({
  el: "#app",
  data: {
    nimAktif: null,
    namaAktif: null,
    upbjjList: ["Jakarta", "Bandung", "Makassar"],
    kategoriList: ["MK Wajib", "MK Pilihan", "Praktikum", "Problem-Based"],
    pengirimanList: [
      { kode: "REG", nama: "Reguler (3-5 hari)" },
      { kode: "EXP", nama: "Ekspres (1-2 hari)" },
    ],
    sortDir: "asc", // ini untuk sort default nya
    stok: [
      {
        kode: "EKMA4116",
        judul: "Pengantar Manajemen",
        kategori: "MK Wajib",
        upbjj: "Jakarta",
        lokasiRak: "R1-A3",
        harga: 65000,
        qty: 28,
        safety: 20,
        catatanHTML:
          "<b><i>Edisi 2024, cetak ulang.</i></b> Stok <strong>aman</strong> untuk awal semester.",
      },
      {
        kode: "EKMA4115",
        judul: "Pengantar Akuntansi",
        kategori: "MK Wajib",
        upbjj: "Jakarta",
        lokasiRak: "R1-A4",
        harga: 60000,
        qty: 7,
        safety: 15,
        catatanHTML:
          "<strong>Cover baru.</strong> <span style='color:red;'>Perlu penambahan stok.</span>",
      },
      {
        kode: "BIOL4201",
        judul: "Biologi Umum (Praktikum)",
        kategori: "Praktikum",
        upbjj: "Bandung",
        lokasiRak: "R3-B2",
        harga: 80000,
        qty: 12,
        safety: 10,
        catatanHTML:
          "Butuh <u>pendingin</u> untuk kit basah. <small>Khusus praktikum lab.</small>",
      },
      {
        kode: "FISIP4001",
        judul: "Dasar-Dasar Sosiologi",
        kategori: "MK Pilihan",
        upbjj: "Makassar",
        lokasiRak: "R2-C1",
        harga: 55000,
        qty: 2,
        safety: 8,
        catatanHTML:
          "<i>Stok sangat menipis</i>, <strong>prioritaskan reorder</strong> sebelum UAS.",
      },
      {
        kode: "SIST4201",
        judul: "Pengantar Sistem Informasi",
        kategori: "MK Wajib",
        upbjj: "Jakarta",
        lokasiRak: "R2-T1",
        harga: 70000,
        qty: 5,
        safety: 8,
        catatanHTML:
          "<mark>Sering dipinjam</mark> oleh mahasiswa SI. Pertimbangkan tambah stok.",
      },
      {
        kode: "SIST4202",
        judul: "Manajemen Basis Data",
        kategori: "MK Pilihan",
        upbjj: "Bandung",
        lokasiRak: "R2-T2",
        harga: 72500,
        qty: 6,
        safety: 9,
        catatanHTML: "Cocok dipaketkan dengan <b>praktikum database</b>.",
      },
      {
        kode: "SIST4203",
        judul: "Analisis dan Perancangan Sistem Informasi",
        kategori: "Praktikum",
        upbjj: "Makassar",
        lokasiRak: "R2-T3",
        harga: 75000,
        qty: 7,
        safety: 10,
        catatanHTML:
          "<em>Disarankan</em> untuk tugas proyek SDLC. Stok <u>cukup</u>.",
      },
      {
        kode: "SIST4204",
        judul: "Arsitektur Komputer",
        kategori: "Problem-Based",
        upbjj: "Jakarta",
        lokasiRak: "R2-T4",
        harga: 77500,
        qty: 8,
        safety: 11,
        catatanHTML:
          "Edisi terbaru. <small>Konten sudah menyesuaikan kurikulum TI.</small>",
      },
      {
        kode: "SIST4205",
        judul: "Sistem Operasi",
        kategori: "MK Wajib",
        upbjj: "Bandung",
        lokasiRak: "R2-T5",
        harga: 80000,
        qty: 9,
        safety: 12,
        catatanHTML: "Lengkap dengan <i>studi kasus Linux & Windows.</i>",
      },
      {
        kode: "SIST4206",
        judul: "Jaringan Komputer Dasar",
        kategori: "MK Pilihan",
        upbjj: "Makassar",
        lokasiRak: "R2-T6",
        harga: 82500,
        qty: 10,
        safety: 8,
        catatanHTML:
          "<strong>Stok aman.</strong> Sering digunakan untuk kelas pengantar jaringan.",
      },
      {
        kode: "SIST4207",
        judul: "Keamanan Informasi",
        kategori: "Praktikum",
        upbjj: "Jakarta",
        lokasiRak: "R2-T7",
        harga: 85000,
        qty: 11,
        safety: 9,
        catatanHTML:
          "Memuat <u>contoh kasus kebocoran data</u>. Cocok untuk praktikum.",
      },
      {
        kode: "SIST4208",
        judul: "Pemrograman Web Dasar",
        kategori: "Problem-Based",
        upbjj: "Bandung",
        lokasiRak: "R2-T8",
        harga: 87500,
        qty: 12,
        safety: 10,
        catatanHTML:
          "<em>Direkomendasikan</em> untuk mahasiswa pemula di pemrograman web.",
      },
      {
        kode: "SIST4209",
        judul: "Pemrograman Web Lanjut",
        kategori: "MK Wajib",
        upbjj: "Makassar",
        lokasiRak: "R2-T9",
        harga: 90000,
        qty: 13,
        safety: 11,
        catatanHTML: "Materi sudah mencakup <strong>REST API</strong> dan SPA.",
      },
      {
        kode: "SIST4210",
        judul: "Rekayasa Perangkat Lunak",
        kategori: "MK Pilihan",
        upbjj: "Jakarta",
        lokasiRak: "R2-T10",
        harga: 92500,
        qty: 14,
        safety: 12,
        catatanHTML:
          "Cocok dipasangkan dengan <i>Manajemen Proyek TI</i> dalam paket.",
      },
      // ... (lanjutan stok kamu IFST, TEKN, MSIM, dst — biarkan sama seperti tadi)
      {
        kode: "CLOUD4902",
        judul: "Manajemen Data Terdistribusi",
        kategori: "MK Pilihan",
        upbjj: "Jakarta",
        lokasiRak: "R6-T6",
        harga: 82500,
        qty: 10,
        safety: 8,
        catatanHTML:
          "Relevan untuk sistem <strong>multi-cabang</strong> seperti klinik dan kampus.",
      },
    ],
  },
  computed: {
    sortedStok() {
      const dir = this.sortDir;
      const items = this.stok.slice();

      items.sort((a, b) => {
        const valA = a.judul.toLowerCase();
        const valB = b.judul.toLowerCase();

        if (valA < valB) return dir === "asc" ? -1 : 1;
        if (valA > valB) return dir === "asc" ? 1 : -1;
        return 0;
      });
      return items;
    },
    sortLabel() {
      return this.sortDir === "asc" ? "↑" : "↓";
    },
  },
  created() {
    // ambil user dari localStorage
    this.nimAktif = localStorage.getItem("nimAktif");
    this.namaAktif = localStorage.getItem("namaAktif");

    // kalau belum login → tendang ke login
    if (!this.nimAktif) {
      window.location.href = "login.html";
    }
  },
  methods: {
    logout() {
      localStorage.removeItem("nimAktif");
      localStorage.removeItem("namaAktif");
      window.location.href = "login.html";
    },
    onCoverError(event) {
      // cegah infinite loop kalau dummy juga error
      event.target.onerror = null;
      event.target.src = "images/cover-buku/dummy.jpg";
    },
    toggleSortJudul() {
      this.sortDir = this.sortDir === "asc" ? "desc" : "asc";
    },
  },
});
