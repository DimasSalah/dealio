<script setup lang="ts">
import type { VibeData } from '~/data/questions'

defineProps<{
  vibe: VibeData
}>()
</script>

<template>
  <div
    class="vibe-badge"
    :style="{ backgroundColor: vibe.color, color: vibe.textColor }"
  >
    <span aria-hidden="true">{{ vibe.emoji }}</span>
    <span>{{ vibe.name }}</span>
  </div>
</template>
