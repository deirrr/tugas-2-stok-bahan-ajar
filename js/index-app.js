// js/index-app.js
var app = new Vue({
  el: "#app",
  data: {
    nimAktif: "",
    namaAktif: "",
  },
  created() {
    this.nimAktif = localStorage.getItem("nimAktif");
    this.namaAktif = localStorage.getItem("namaAktif");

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
  },
});
