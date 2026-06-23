<script setup lang="ts">
import type { VibeData } from '~/data/questions'

defineProps<{
  vibe: VibeData
  index: number
}>()
</script>

<template>
  <NuxtLink
    :to="`/play/${vibe.id}`"
    class="vibe-card group"
    :style="{ backgroundColor: vibe.color, color: vibe.textColor }"
    :aria-label="`Pilih vibe ${vibe.name}`"
  >
    <span class="vibe-card__corner">
      {{ vibe.suit }} {{ String(index + 1).padStart(2, '0') }}
    </span>

    <span class="vibe-card__body">
      <span class="vibe-card__emoji" aria-hidden="true">{{ vibe.emoji }}</span>
      <span class="vibe-card__name">{{ vibe.name }}</span>
    </span>

    <span class="vibe-card__corner vibe-card__corner--mirror">
      {{ vibe.suit }} {{ String(index + 1).padStart(2, '0') }}
    </span>
  </NuxtLink>
</template>
