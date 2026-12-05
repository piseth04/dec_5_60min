<script setup>
import { ref } from 'vue'
import { cambodiaMinute, createBooking } from '../booking.js'
import { formatUSD } from '../pricing.js'

const props = defineProps({
  places: { type: Array, required: true },
  travelers: { type: [Number, String], required: true },
  total: { type: Number, default: null },
})
const dialog = ref(null)
const mode = ref('form')
const start = ref('')
const earliest = ref('')
const saved = ref([])
const error = ref('')
const prefix = 'cambodia-field-guide.booking.'

function open(modeName) {
  mode.value = modeName
  error.value = ''
  earliest.value = cambodiaMinute()
  start.value = earliest.value
  if (modeName === 'saved') {
    saved.value = []
    try {
      for (const key of Object.keys(localStorage).filter(key => key.startsWith(prefix)).sort().reverse()) {
        saved.value.push(JSON.parse(localStorage.getItem(key)))
      }
    } catch {
      error.value = 'Some saved bookings could not be loaded from this browser.'
    }
  }
  dialog.value.showModal()
}

function confirm() {
  error.value = ''
  let booking
  try {
    booking = createBooking(props.places, props.travelers, start.value)
  } catch (err) {
    error.value = err.message
    earliest.value = cambodiaMinute()
    return
  }
  try {
    localStorage.setItem(prefix + new Date().toISOString() + '.' + crypto.randomUUID(), JSON.stringify(booking))
  } catch {
    error.value = 'This browser could not save your booking. Check site storage and try again.'
    return
  }
  saved.value = [booking]
  mode.value = 'confirmed'
  dialog.value.querySelector('h2').focus()
}
</script>

<template>
  <span class="booking-actions">
    <button type="button" @click="open('form')">Book plan</button>
    <button type="button" class="secondary" @click="open('saved')">My bookings</button>
  </span>
  <Teleport to="body">
    <dialog ref="dialog" aria-labelledby="booking-heading">
      <h2 id="booking-heading" tabindex="-1">{{ mode === 'form' ? 'Where to book' : mode === 'confirmed' ? 'Demo booking saved' : 'My bookings' }}</h2>
      <p v-if="mode === 'form'" class="note">
        <a href="https://www.booking.com/things-to-do/city/kh/siemreab/tours.html">Book Siem Reap tours on Booking.com</a>
      </p>
      <p class="note">Demo bookings stay in this browser.</p>
      <form v-if="mode === 'form' && places.length && total !== null" @submit.prevent="confirm">
        <p>{{ places.map(p => p.name).join(' · ') }}</p>
        <strong>{{ travelers }} {{ travelers === 1 ? 'traveler' : 'travelers' }} · {{ formatUSD(total) }} total</strong>
        <label>Preferred start in Cambodia (UTC+7)
          <input v-model="start" type="datetime-local" :min="earliest" required>
        </label>
        <button>Confirm demo booking</button>
      </form>
      <p v-else-if="mode === 'form'">To try a demo booking, select an outing and enter a valid traveler count in the plan calculator.</p>
      <template v-else>
        <p v-if="!saved.length && !error">Your saved bookings will appear here.</p>
        <article v-for="(booking, index) in saved" :key="index">
          <strong>{{ booking.outings.join(' · ') }}</strong>
          <p>{{ booking.start.replace('T', ' ') }} (Cambodia time)</p>
          <p>{{ booking.travelers }} {{ booking.travelers === 1 ? 'traveler' : 'travelers' }} · {{ formatUSD(booking.totalCents) }} total</p>
        </article>
      </template>
      <p v-if="error" role="alert">{{ error }}</p>
      <button type="button" class="secondary close" @click="dialog.close()">Close</button>
    </dialog>
  </Teleport>
</template>

<style scoped>
.booking-actions { display: inline-flex; align-items: center; flex-wrap: wrap; gap: .5rem; }
button { border: 0; border-radius: .55rem; padding: .6rem .85rem; background: var(--forest); color: white; font: inherit; font-weight: 650; cursor: pointer; }
button:disabled { background: #d1d8ca; color: #4c5f50; cursor: default; }
.secondary { color: var(--forest); background: transparent; text-decoration: underline; }
dialog { width: min(29rem, calc(100% - 2rem)); max-height: 85dvh; padding: 1.5rem; border: 1px solid var(--line); border-radius: 1rem; background: #fffdf7; color: var(--forest); }
dialog::backdrop { background: #183c32aa; }
h2 { font-size: 2rem; }
.note { margin: .8rem 0 1.3rem; font-size: .9rem; color: var(--muted); }
form, label { display: grid; gap: .55rem; }
label { margin-block: .6rem; }
input { min-width: 0; width: 100%; padding: .6rem; font: inherit; border: 1px solid #758474; border-radius: .4rem; }
article { padding-block: .8rem; border-top: 1px solid var(--line); }
.close { margin-top: .8rem; }
[role=alert] { margin-top: .8rem; color: #943423; }
</style>
