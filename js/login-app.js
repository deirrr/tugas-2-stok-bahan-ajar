// js/login-app.js
var app = new Vue({
  el: "#app",
  data: {
    users: [
      { nim: "111111", nama: "dede", password: "123456" },
      { nim: "222222", nama: "irvan", password: "123456" },
      { nim: "333333", nama: "setiawan", password: "123456" },
    ],
    form: {
      nim: "",
      password: "",
    },
    error: "",
  },
  methods: {
    login() {
      this.error = "";

      const { nim, password } = this.form;

      if (!nim || !password) {
        this.error = "NIM dan password wajib diisi.";
        return;
      }

      const user = this.users.find(
        (u) => u.nim === nim && u.password === password
      );

      if (!user) {
        this.error = "NIM atau password salah.";
        return;
      }

      localStorage.setItem("nimAktif", user.nim);
      localStorage.setItem("namaAktif", user.nama);

      window.location.href = "index.html";
    },
  },
});
