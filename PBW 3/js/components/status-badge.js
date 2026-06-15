Vue.component("status-badge", {

    props: ["qty", "safety"],

    computed: {

        status() {

            if (this.qty === 0) {
                return "Kosong";
            }

            if (this.qty < this.safety) {
                return "Menipis";
            }

            return "Aman";
        }

    },

    template: `

        <span>

            <span
                v-if="status==='Aman'"
                class="badge success">

                Aman

            </span>

            <span
                v-else-if="status==='Menipis'"
                class="badge warning-badge">

                Menipis

            </span>

            <span
                v-else
                class="badge danger-badge">

                Kosong

            </span>

        </span>

    `

});