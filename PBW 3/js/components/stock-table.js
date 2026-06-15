Vue.component("stock-table", {
  props: ["stok", "upbjjList", "kategoriList"],

  data() {
    return {
      selectedUpbjj: "",
      selectedKategori: "",
      showWarning: false,
    };
  },

  computed: {
    filteredData() {
      let data = this.stok;

      // Filter UPBJJ
      if (this.selectedUpbjj) {
        data = data.filter((item) => item.upbjj === this.selectedUpbjj);
      }

      // Filter Kategori
      if (this.selectedKategori) {
        data = data.filter((item) => item.kategori === this.selectedKategori);
      }

      // Filter Stok Menipis
      if (this.showWarning) {
        data = data.filter((item) => item.qty < item.safety);
      }

      // Search Judul Mata Kuliah
      if (this.$root.keyword) {
        data = data.filter((item) =>
          item.judul.toLowerCase().includes(this.$root.keyword.toLowerCase()),
        );
      }

      return data;
    },
  },

  template: `

    <div>

        <div class="card">

            <h2>Data Stok Bahan Ajar</h2>

            <br>

            <select
            v-model="selectedUpbjj">

                <option value="">
                    Semua UPBJJ
                </option>

                <option
                v-for="u in upbjjList">

                    {{u}}

                </option>

            </select>

            <select
            v-model="selectedKategori">

                <option value="">
                    Semua Kategori
                </option>

                <option
                v-for="k in kategoriList">

                    {{k}}

                </option>

            </select>

            <label>

                <input
                type="checkbox"
                v-model="showWarning">

                Stok Menipis

            </label>

        </div>

        <br>

        <table>

            <thead>

            <tr>

                <th>Kode</th>
                <th>Judul</th>
                <th>UPBJJ</th>
                <th>Harga</th>
                <th>Qty</th>
                <th>Status</th>

            </tr>

            </thead>

            <tbody>

            <tr
            v-for="item in filteredData">

                <td>{{item.kode}}</td>

                <td>
                    {{item.judul}}
                </td>

                <td>
                    {{item.upbjj}}
                </td>

                <td>
                    Rp {{item.harga}}
                </td>

                <td>
                    {{item.qty}} buah
                </td>

                <td>

                    <status-badge
                    :qty="item.qty"
                    :safety="item.safety">
                    </status-badge>

                </td>

            </tr>

            </tbody>

        </table>

    </div>
    `,
});
