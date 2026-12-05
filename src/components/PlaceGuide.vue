<script setup>
import { demoLabel, formatRouteCard } from '../routeCard.js'

const props = defineProps({ place: { type: Object, required: true } })

function saveDirections() {
  const file = new Blob([formatRouteCard(props.place)], { type: 'text/plain;charset=utf-8' })
  const link = document.createElement('a')
  link.href = URL.createObjectURL(file)
  link.download = `${props.place.id}.txt`
  link.click()
  setTimeout(() => URL.revokeObjectURL(link.href), 1000)
}
</script>

<template>
  <main class="guide">
    <a href="#/">← All outings</a>
    <header>
      <small>{{ demoLabel }}</small>
      <h1>{{ place.name }}</h1>
      <p>{{ place.activity }}</p>
      <dl class="facts">
        <div><dt>Whole trip</dt><dd>{{ place.totalTime }}</dd></div>
        <div><dt>Total per person</dt><dd>{{ place.totalCost }}</dd></div>
      </dl>
    </header>
    <section aria-labelledby="directions">
      <h2 id="directions">Round-trip directions</h2>
      <dl class="route">
        <dt>Pickup</dt><dd>{{ place.pickup }}</dd>
        <dt>Getting there</dt><dd>{{ place.outboundDirections }}</dd>
        <dt>Getting back</dt><dd>{{ place.returnDirections }}</dd>
      </dl>
      <button type="button" @click="saveDirections">Save directions</button>
    </section>
  </main>
</template>

<style scoped>
.guide {
  box-sizing: border-box;
  width: 100%;
  max-width: 48rem;
  margin: 0 auto;
  padding: clamp(1rem, 5vw, 3rem);
  text-align: start;
  line-height: 1.5;
}
.guide a { color: inherit; text-underline-offset: 0.2em; }
header { margin: 2rem 0; }
h1 { margin: 0.5rem 0; font: 500 clamp(2.2rem, 6vw, 3.8rem)/1.1 Georgia, serif; }
.facts { display: flex; flex-wrap: wrap; gap: 1rem 3rem; margin: 1.25rem 0; }
.facts dt, small { font-size: 0.9rem; }
dd { margin: 0; }
.facts dd, .route dt { font-weight: 600; }
section { border-top: 1px solid var(--border, #aaa); padding-top: 1.5rem; }
.route dt { margin-top: 1rem; }
button {
  margin-top: 0.5rem;
  padding: 0.75rem 1.25rem;
  border: 0;
  border-radius: 0.4rem;
  background: #245440;
  color: white;
  font: inherit;
  cursor: pointer;
}
</style>
