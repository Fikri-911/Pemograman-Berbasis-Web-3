Vue.component("tracking-do", {
  props: ["tracking"],

  methods: {
    getProgress(status) {
      switch (status) {
        case "Sedang Diproses":
          return 25;

        case "Dikemas":
          return 50;

        case "Dalam Perjalanan":
          return 75;

        case "Selesai":
          return 100;

        default:
          return 0;
      }
    },
  },

  template: `

    <div>

        <h2 class="section-title">
            🚚 Tracking Delivery Order
        </h2>

        <div
            class="tracking-card"
            v-for="item in tracking"
            :key="item.no_do">

            <div class="tracking-header">

                <div>

                    <h3>
                        {{ item.no_do }}
                    </h3>

                    <p>
                        {{ item.nama }}
                    </p>

                </div>

                <span class="tracking-badge">

                    {{ item.status }}

                </span>

            </div>

            <div class="tracking-grid">

                <div>
                    <strong>NIM</strong>
                    <p>{{ item.nim }}</p>
                </div>

                <div>
                    <strong>Ekspedisi</strong>
                    <p>{{ item.ekspedisi }}</p>
                </div>

                <div>
                    <strong>Paket</strong>
                    <p>{{ item.paket }}</p>
                </div>

                <div>
                    <strong>Total</strong>
                    <p>Rp {{ item.total }}</p>
                </div>

            </div>

            <div class="progress">

                <div
                    class="progress-fill"
                    :style="{
                        width:
                        getProgress(item.status)
                        + '%'
                    }">
                </div>

            </div>

            <div class="tracking-log">

                <h4>Riwayat Perjalanan</h4>

                <div
                    v-for="log in item.perjalanan">

                    <small>
                        {{ log.waktu }}
                    </small>

                    <p>
                        {{ log.keterangan }}
                    </p>

                </div>

            </div>

        </div>

    </div>

    `,
});
