<script setup>
defineProps({
  places: { type: Array, required: true },
})
</script>

<template>
  <main class="discovery">
    <h1>Choose an outing</h1>
    <p class="demo">Demo only · Fictional places, prices, and directions</p>
    <ul class="places">
      <li v-for="place in places" :key="place.id" class="card">
        <h2>{{ place.name }}</h2>
        <p class="activity">{{ place.activity }}</p>
        <p class="meta">{{ place.totalTime }} · {{ place.totalCost }} per person</p>
        <a :href="`#/places/${place.id}`" :aria-label="`View guide for ${place.name}`">View guide</a>
      </li>
    </ul>
  </main>
</template>

<style scoped>
.discovery {
  box-sizing: border-box;
  padding: 24px 16px 40px;
  text-align: left;
}

h1 {
  margin: 0 0 8px;
  font-size: 28px;
}

.demo {
  margin: 0 0 24px;
  font-size: 14px;
}

.places {
  display: grid;
  gap: 16px;
  margin: 0;
  padding: 0;
  list-style: none;
}

.card {
  min-width: 0;
  padding: 16px;
  border: 1px solid var(--border);
  border-radius: 12px;
}

.activity {
  margin: 0 0 12px;
}

.meta {
  margin: 0 0 12px;
  color: var(--text-h);
  font-weight: 500;
}

a {
  /* --accent (#aa3bff) is 4.39:1 on white; violet-700 reaches 6.9:1. */
  color: #6d28d9;
  font-weight: 500;
}

@media (prefers-color-scheme: dark) {
  a {
    color: var(--accent);
  }
}

a:focus-visible {
  outline: 2px solid var(--accent);
  outline-offset: 2px;
}
</style>