<script setup>
import { computed, ref } from 'vue'
import landscape from '../assets/landscape.jpg'
import { demoLabel } from '../routeCard.js'
import { formatUSD, groupPrice } from '../pricing.js'
import PlanBooking from './PlanBooking.vue'

const props = defineProps({ places: { type: Array, required: true } })

const selectedIds = ref([])
const travelers = ref(1)
const selected = computed(() => props.places.filter((p) => selectedIds.value.includes(p.id)))
const perPersonCents = computed(() =>
  selected.value.reduce((sum, p) => sum + p.priceCents, 0),
)
const groupTotal = computed(() => groupPrice(perPersonCents.value, travelers.value))
</script>

<template>
  <main>
    <section class="calculator" aria-labelledby="calculator-title">
      <div>
        <h2 id="calculator-title">Plan calculator</h2>
        <p v-if="selected.length">{{ selected.length }} {{ selected.length === 1 ? 'outing' : 'outings' }} · {{ formatUSD(perPersonCents) }} per person</p>
        <p v-else>Select “Add to plan” on an outing below.</p>
      </div>
      <label>Travelers
        <input v-model.number="travelers" type="number" min="1" step="1" required
          :aria-invalid="groupTotal === null" aria-describedby="plan-price">
      </label>
      <div>
        <span>Estimated total</span>
        <output id="plan-price">{{ groupTotal === null ? 'Enter a positive whole number.' : formatUSD(groupTotal) }}</output>
      </div>
      <PlanBooking :places="selected" :travelers="travelers" :total="groupTotal" />
    </section>
    <header class="cover">
      <div class="intro">
        <p class="kicker">Cambodia countryside</p>
        <h1>Beyond<br><em>Siem Reap.</em></h1>
        <p class="summary">Explore village crafts, lotus ponds and Khmer cooking on a half-day outing.</p>
      </div>
      <img :src="landscape" alt="Illustration of sugar palms and a winding path through rice fields" fetchpriority="high">
    </header>

    <section aria-labelledby="outings">
      <div class="section-heading">
        <h2 id="outings">Choose an outing</h2>
        <p class="demo">{{ demoLabel }}</p>
      </div>
      <ul class="places">
        <li v-for="place in places" :key="place.id">
          <div>
            <p class="kicker">{{ place.category }}</p>
            <h3>{{ place.name }}</h3>
            <p class="activity">{{ place.activity }}</p>
          </div>
          <div class="details">
            <p><strong>{{ place.totalTime }}</strong> round trip</p>
            <p><strong>{{ place.totalCost }}</strong> per person</p>
          </div>
          <label class="pick">
            <input
              v-model="selectedIds"
              type="checkbox"
              :value="place.id"
              :aria-label="`Add ${place.name} to your plan`"
            >
            Add to plan
          </label>
          <a :href="`#/places/${place.id}`" :aria-label="`View guide for ${place.name}`">
            View guide <span aria-hidden="true">↗</span>
          </a>
        </li>
      </ul>

      <section v-if="selected.length" class="plan" aria-labelledby="plan-title">
        <div class="plan-heading">
          <h2 id="plan-title">Your plan</h2>
          <button type="button" @click="selectedIds = []; travelers = 1">Clear</button>
        </div>
        <p class="plan-total" role="status">
          {{ selected.length }} {{ selected.length === 1 ? 'outing' : 'outings' }} ·
          <strong>{{ formatUSD(perPersonCents) }}</strong> per person
        </p>
        <div v-for="place in selected" :key="place.id" class="plan-stop">
          <h3>{{ place.name }}</h3>
          <p><strong>Pickup:</strong> {{ place.pickup }}</p>
          <p><strong>Getting there:</strong> {{ place.outboundDirections }}</p>
          <p><strong>Getting back:</strong> {{ place.returnDirections }}</p>
        </div>
        <p class="demo">{{ demoLabel }}</p>
      </section>
    </section>
  </main>
</template>

<style scoped>
.cover { display: grid; grid-template-columns: .88fr 1.12fr; border-radius: 1.2rem; overflow: hidden; background: var(--forest); color: #fff9e8; }
.intro { padding: clamp(2rem, 4.5vw, 4.25rem); align-self: center; }
.intro .kicker { color: #cee1ad; }
h1 { font-size: clamp(3.5rem, 6.6vw, 6rem); letter-spacing: -.055em; line-height: .98; margin: 1.15rem 0; }
h1 em { font-weight: 400; color: #e4eca9; }
.summary { max-width: 28rem; font-size: clamp(1rem, 1.5vw, 1.16rem); }
.cover img { width: 100%; height: 100%; min-height: 0; object-fit: cover; aspect-ratio: 1.75; }
.section-heading { margin: 2.5rem 0 1.15rem; display: flex; align-items: baseline; justify-content: space-between; gap: .5rem 1.5rem; flex-wrap: wrap; }
h2 { font-size: clamp(2rem, 4vw, 3rem); letter-spacing: -.045em; }
.places { margin: 0; padding: 0; display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 1rem; list-style: none; }
li { display: flex; flex-direction: column; align-items: stretch; background: #fffdf7; border: 1px solid var(--line); border-radius: .8rem; padding: clamp(1.2rem, 2.2vw, 2rem); }
li .kicker { color: #626538; }
h3 { font-size: clamp(1.6rem, 2.35vw, 2.2rem); letter-spacing: -.035em; margin: .65rem 0; }
.activity { color: var(--muted); padding-bottom: 1.35rem; }
.details { margin-top: auto; border-top: 1px solid var(--line); padding-top: .85rem; color: var(--muted); font-size: .88rem; }
strong { color: var(--forest); }
.pick { display: flex; align-items: center; gap: .55rem; min-height: 44px; margin-top: 1rem; font-weight: 600; cursor: pointer; }
.pick input { width: 1.15rem; height: 1.15rem; accent-color: var(--forest); }
li a { margin-top: .25rem; display: flex; justify-content: space-between; align-items: center; min-height: 44px; color: var(--forest); text-decoration: none; font-weight: 650; }
li a:hover { text-decoration: underline; }
li a span { border: 1px solid var(--line); border-radius: 50%; width: 2.2rem; height: 2.2rem; display: grid; place-items: center; }
.plan { margin-top: 2.5rem; background: #fffdf7; border: 1px solid var(--line); border-radius: .8rem; padding: clamp(1.2rem, 2.2vw, 2rem); }
.plan-heading { display: flex; align-items: center; justify-content: space-between; gap: 1rem; }
.plan-heading h2 { font-size: clamp(1.8rem, 3vw, 2.4rem); }
.plan-heading button { min-height: 44px; background: none; border: 0; padding: 0; color: var(--forest); font: inherit; font-weight: 650; text-decoration: underline; cursor: pointer; }
.plan-total { margin-top: .35rem; color: var(--muted); }
.calculator { position: sticky; top: 0; z-index: 1; display: flex; align-items: center; flex-wrap: wrap; gap: .5rem 1.5rem; margin-bottom: 1rem; padding: .75rem 1rem; background: #edf2e5; border: 1px solid var(--line); border-radius: .6rem; }
.calculator h2 { font-size: 1.55rem; }
.calculator > div:first-child { margin-right: auto; }
.calculator p, .calculator label, .calculator span { font-size: .86rem; }
.calculator p { color: var(--muted); }
.calculator label, .calculator div { display: grid; gap: .25rem; }
.calculator input { width: 6.5rem; padding: .5rem; border: 1px solid #758474; border-radius: .35rem; font: inherit; }
.calculator output { font-size: 1.35rem; font-weight: 650; }
.plan-stop { margin-top: 1.4rem; border-top: 1px solid var(--line); padding-top: 1rem; }
.plan-stop h3 { font-size: clamp(1.3rem, 2vw, 1.65rem); margin: 0 0 .55rem; letter-spacing: -.03em; }
.plan-stop p + p { margin-top: .3rem; }
.plan .demo { margin-top: 1.4rem; }
@media (max-width: 720px) {
  .calculator > div:first-child { flex-basis: 100%; }
  .calculator { gap: .35rem 1rem; }
  .cover { grid-template-columns: 1fr; }
  .cover img { height: clamp(10rem, 44vw, 15rem); }
  .intro { padding: 1.6rem; }
  .places { grid-template-columns: 1fr; }
  .section-heading { margin-top: 1.7rem; }
  .details { display: flex; flex-wrap: wrap; gap: .4rem 1.15rem; }
}
</style>
