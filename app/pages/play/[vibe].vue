<script setup lang="ts">
import { getVibeById } from '~/data/questions'

const route = useRoute()
const router = useRouter()
const vibeId = computed(() => String(route.params.vibe ?? ''))
const vibe = computed(() => getVibeById(vibeId.value))
const deck = vibe.value ? useDeck(vibe.value.questions) : null
const currentCard = computed(() => deck?.currentCard.value)
const currentIndex = computed(() => deck?.currentIndex.value ?? 0)
const counter = computed(() => deck?.counter.value ?? '00 / 00')
const isComplete = computed(() => deck?.isComplete.value ?? false)

useHead(() => ({
  title: vibe.value ? `${vibe.value.name} | Dealio` : 'Vibe tidak ditemukan | Dealio'
}))

function goHome() {
  router.push('/')
}
</script>

<template>
  <main v-if="vibe && deck" class="play-page">
    <div class="play-shell">
      <nav class="play-topbar" aria-label="Navigasi permainan">
        <NuxtLink class="back-button" to="/">← BACK</NuxtLink>
        <VibeBadge :vibe="vibe" />
      </nav>

      <CardStack
        :vibe="vibe"
        :question="currentCard"
        :index="currentIndex"
        :counter="counter"
        :is-complete="isComplete"
        @next="deck.nextCard"
        @shuffle="deck.shuffleDeck"
        @change-vibe="goHome"
      />
    </div>
  </main>

  <main v-else class="not-found-page">
    <section class="not-found-panel">
      <p class="not-found-kicker">VIBE UNKNOWN</p>
      <h1>Kartu ini belum ada.</h1>
      <NuxtLink class="brutal-button brutal-button--yellow" to="/">PILIH VIBE</NuxtLink>
    </section>
  </main>
</template>
