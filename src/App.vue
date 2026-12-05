<script setup>
import { onMounted, onUnmounted, ref } from 'vue'
import { places } from './data/places.js'
import PlaceList from './components/PlaceList.vue'
import PlaceGuide from './components/PlaceGuide.vue'

function readRoute() {
  const path = window.location.hash.slice(1) || '/'
  const match = path.match(/^\/places\/([^/]+)$/)
  if (!match) return { name: path === '/' ? 'list' : 'unknown' }
  const place = places.find((p) => p.id === match[1])
  return place ? { name: 'guide', place } : { name: 'unknown' }
}

const route = ref(readRoute())

function syncRoute() {
  route.value = readRoute()
}

onMounted(() => window.addEventListener('hashchange', syncRoute))
onUnmounted(() => window.removeEventListener('hashchange', syncRoute))
</script>

<template>
  <header class="masthead">
    <a class="brand" href="#/"><span class="brand-mark" aria-hidden="true">✳</span>Cambodia Field Guide</a>
    <span class="region">Siem Reap</span>
  </header>
  <PlaceList v-if="route.name === 'list'" :places="places" />
  <PlaceGuide v-else-if="route.name === 'guide'" :place="route.place" />
  <main v-else class="not-found">
    <p>We couldn't find that outing.</p>
    <a href="#/">Browse all outings</a>
  </main>
</template>
