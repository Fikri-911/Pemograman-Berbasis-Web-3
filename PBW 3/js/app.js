new Vue({
  el: "#app",

  data: {
    tab: "stok",
    keyword: "",
    currentTime: "",

    stok: [],
    tracking: [],

    upbjjList: [],
    kategoriList: [],
  },

  methods: {
    updateClock() {
      const now = new Date();

      this.currentTime = now.toLocaleString("id-ID", {
        weekday: "long",
        day: "numeric",
        month: "long",
        year: "numeric",
        hour: "2-digit",
        minute: "2-digit",
        second: "2-digit",
      });
    },
  },

  async created() {
    this.updateClock();

    setInterval(() => {
      this.updateClock();
    }, 1000);

    const data = await ApiService.getData();

    this.stok = data.stok;
    this.tracking = data.tracking;
    this.upbjjList = data.upbjjList;
    this.kategoriList = data.kategoriList;
  },

  computed: {
    totalStok() {
      return this.stok.reduce((total, item) => total + item.qty, 0);
    },

    stokMenipis() {
      return this.stok.filter((item) => item.qty < item.safety && item.qty > 0)
        .length;
    },

    stokKosong() {
      return this.stok.filter((item) => item.qty === 0).length;
    },
  },
});
