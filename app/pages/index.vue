<script setup lang="ts">
import { vibes } from '~/data/questions'

useHead({
  title: 'Dealio',
  meta: [
    {
      name: 'description',
      content: 'Shuffle the vibe. Deal the feels.'
    }
  ]
})

const suits = [
  { symbol: '♠', class: 'suit-bg suit-bg--one' },
  { symbol: '♥', class: 'suit-bg suit-bg--two' },
  { symbol: '♦', class: 'suit-bg suit-bg--three' },
  { symbol: '♣', class: 'suit-bg suit-bg--four' },
  { symbol: '♠', class: 'suit-bg suit-bg--five' },
  { symbol: '♥', class: 'suit-bg suit-bg--six' }
]
</script>

<template>
  <main class="home-page">
    <div class="suit-field" aria-hidden="true">
      <span v-for="suit in suits" :key="suit.class" :class="suit.class">
        {{ suit.symbol }}
      </span>
    </div>

    <section class="home-shell">
      <header class="hero-header">
        <h1>DEALIO</h1>
        <p>shuffle the vibe. deal the feels.</p>
      </header>

      <div class="vibe-grid" aria-label="Pilih vibe permainan">
        <VibeCard
          v-for="(vibe, index) in vibes"
          :key="vibe.id"
          :vibe="vibe"
          :index="index"
        />
      </div>

      <footer class="home-footer">made for fun. play together.</footer>
    </section>
  </main>
</template>
