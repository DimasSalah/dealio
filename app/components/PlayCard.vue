<script setup lang="ts">
import type { Question, VibeData } from '~/data/questions'

const props = withDefaults(
  defineProps<{
    vibe: VibeData
    question?: Question
    index?: number
    isEnd?: boolean
  }>(),
  {
    question: undefined,
    index: 0,
    isEnd: false
  }
)

const cardStyle = computed(() => {
  if (props.isEnd) {
    return {
      backgroundColor: '#1a1a1a',
      color: '#f5f0e8',
      borderColor: props.vibe.color
    }
  }

  return {
    backgroundColor: props.vibe.color,
    color: props.vibe.textColor,
    borderColor: '#000000'
  }
})

const formattedQuestionText = computed(() => {
  const text = props.question?.text || ''
  return text.replace(/\*(.*?)\*/g, '<span class="highlight">$1</span>')
})

const textLengthClass = computed(() => {
  const length = props.question?.text?.length || 0
  if (length > 150) {
    return 'play-card__question-text--long'
  } else if (length > 90) {
    return 'play-card__question-text--medium'
  }
  return 'play-card__question-text--short'
})
</script>

<template>
  <article class="play-card" :class="{ 'play-card--end': isEnd }" :style="cardStyle">
    <div class="play-card__corner">
      <span>{{ vibe.suit }}</span>
      <span>{{ String(index + 1).padStart(2, '0') }}</span>
    </div>

    <div class="play-card__question">
      <template v-if="isEnd">
        <h2>Deck habis! 🎴</h2>
        <p>Mau main lagi?</p>
      </template>
      <p v-else :class="textLengthClass" v-html="formattedQuestionText"></p>
    </div>

    <div class="play-card__corner play-card__corner--mirror">
      <span>{{ vibe.suit }}</span>
      <span>{{ String(index + 1).padStart(2, '0') }}</span>
    </div>
  </article>
</template>
