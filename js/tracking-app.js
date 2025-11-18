// js/tracking-app.js
var app = new Vue({
  el: "#app",
  data: {
    nimAktif: "",
    namaAktif: "",
    paket: [
      {
        kode: "PAKET-UT-001",
        nim: "111111", // dede
        nama: "PAKET IPS Dasar",
        isi: ["EKMA4116", "EKMA4115"],
        harga: 120000,
        tujuanUpbjj: "Jakarta",
        metodePengiriman: "Reguler (3-5 hari)",
        status: "Diproses",
      },
      {
        kode: "PAKET-UTJ-002",
        nim: "111111", // dede
        nama: "PAKET Programing",
        isi: ["SIST4202", "SIST4201", "SIST4210", "SIST4209", "SIST4208"],
        harga: 325000,
        tujuanUpbjj: "Jakarta",
        metodePengiriman: "Ekspres (1-2 hari)",
        status: "Selesai",
      },
      {
        kode: "PAKET-UT-002",
        nim: "222222", // irvan
        nama: "PAKET TI Dasar",
        isi: ["SIST4201", "IFST4301"],
        harga: 150000,
        tujuanUpbjj: "Bandung",
        metodePengiriman: "Ekspres (1-2 hari)",
        status: "Dikirim",
      },
      {
        kode: "PAKET-UT-003",
        nim: "333333", // setiawan
        nama: "PAKET TI Lanjut",
        isi: ["IFST4305", "TEKN4405"],
        harga: 175000,
        tujuanUpbjj: "Makassar",
        metodePengiriman: "Reguler (3-5 hari)",
        status: "Selesai",
      },
    ],
  },
  created() {
    this.nimAktif = localStorage.getItem("nimAktif");
    this.namaAktif = localStorage.getItem("namaAktif");

    if (!this.nimAktif) {
      window.location.href = "login.html";
    }
  },
  computed: {
    // hanya tampilkan paket milik nim yang sedang login
    filteredPaket() {
      if (!this.nimAktif) return [];
      return this.paket.filter((p) => p.nim === this.nimAktif);
    },
  },
  methods: {
    logout() {
      localStorage.removeItem("nimAktif");
      localStorage.removeItem("namaAktif");
      window.location.href = "login.html";
    },
  },
});
