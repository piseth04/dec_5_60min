<script setup>
import { demoLabel, formatRouteCard } from '../routeCard.js'
import landscape from '../assets/landscape.jpg'
import lotus from '../assets/lotus.jpg'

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
    <a class="back" href="#/">← All outings</a>
    <div class="layout">
      <header class="overview">
        <img :src="place.id === 'lotus-pond' ? lotus : landscape" alt="">
        <div class="intro">
          <p class="kicker">{{ place.category }}</p>
          <h1>{{ place.name }}</h1>
          <p>{{ place.activity }}</p>
          <dl class="facts">
            <div><dt>Whole trip</dt><dd>{{ place.totalTime }}</dd></div>
            <div><dt>Total per person</dt><dd>{{ place.totalCost }}</dd></div>
          </dl>
        </div>
      </header>
      <section aria-labelledby="directions">
        <h2 id="directions">Round-trip directions</h2>
        <dl class="route">
          <div><dt>Pickup</dt><dd>{{ place.pickup }}</dd></div>
          <div><dt>Getting there</dt><dd>{{ place.outboundDirections }}</dd></div>
          <div><dt>Getting back</dt><dd>{{ place.returnDirections }}</dd></div>
        </dl>
        <button type="button" @click="saveDirections">Save directions <span aria-hidden="true">↓</span></button>
        <p class="hint">Download a text file to use offline.</p>
      </section>
    </div>
    <p class="demo">{{ demoLabel }}</p>
  </main>
</template>

<style scoped>
.back { display: inline-flex; align-items: center; min-height: 44px; margin-bottom: .55rem; font-weight: 600; text-decoration: none; }
.back:hover { text-decoration: underline; }
.layout { display: grid; grid-template-columns: 1fr 1fr; gap: clamp(1rem, 3vw, 3rem); align-items: start; }
.overview { background: var(--forest); color: #fff9e8; border-radius: 1rem; overflow: hidden; }
img { display: block; width: 100%; height: clamp(9rem, 21vw, 17rem); object-fit: cover; }
.intro, section { padding: clamp(1.35rem, 3vw, 2.5rem); }
.kicker { color: #dce7aa; }
h1 { font-size: clamp(2.4rem, 4vw, 4rem); letter-spacing: -.045em; margin: .45rem 0 .75rem; }
.facts { display: flex; flex-wrap: wrap; gap: 1rem 2rem; border-top: 1px solid #60796a; margin-top: 1.4rem; padding-top: 1rem; }
.facts dt, .hint { font-size: .87rem; }
.facts dd { font-size: 1.4rem; font-weight: 600; }
section { border: 1px solid var(--line); border-radius: 1rem; background: #fffdf7; }
h2 { font-size: clamp(1.8rem, 3vw, 2.6rem); letter-spacing: -.04em; }
.route { margin: 1.65rem 0; }
.route div { position: relative; margin-left: .35rem; padding: 0 0 1.45rem 1.3rem; border-left: 1px solid #abb8a5; }
.route div::before { content: ''; position: absolute; left: -.3rem; top: .45rem; width: .5rem; height: .5rem; background: #5a7757; border-radius: 50%; }
.route div:last-child { border-color: transparent; padding-bottom: 0; }
.route dt { font-weight: 700; }
.route dd, .hint { color: var(--muted); }
button { background: var(--forest); color: #fff; border: 0; border-radius: 2rem; padding: .78rem 1.3rem; font-family: inherit; font-size: 1rem; font-weight: 600; cursor: pointer; }
button span { margin-left: .8rem; }
button:hover { background: #315945; }
.hint, .demo { margin-top: .65rem; }
@media (max-width: 720px) { .layout { grid-template-columns: 1fr; } }
</style>
