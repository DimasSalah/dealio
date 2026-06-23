<script setup lang="ts">
import { useSwipe } from '@vueuse/core'
import gsap from 'gsap'
import type { Question, VibeData } from '~/data/questions'

const props = defineProps<{
  vibe: VibeData
  question?: Question
  index: number
  counter: string
  isComplete: boolean
}>()

const emit = defineEmits<{
  next: []
  shuffle: []
  changeVibe: []
}>()

const stackRef = ref<HTMLElement | null>(null)
const cardInnerRef = ref<HTMLElement | null>(null)
const reduceMotion = ref(false)
const isAnimating = ref(false)
const displayedQuestion = ref<Question | undefined>(props.question)

const canSwipe = computed(() => !isAnimating.value)

watch(
  () => props.question,
  (question) => {
    if (!isAnimating.value) {
      displayedQuestion.value = question
    }
  }
)

watch(
  () => props.index,
  () => {
    if (!stackRef.value || reduceMotion.value) {
      return
    }

    gsap.fromTo(
      stackRef.value.querySelectorAll('.stack-card'),
      { x: 10, y: 10 },
      { x: 0, y: 0, stagger: 0.035, duration: 0.22, ease: 'power2.out' }
    )
  }
)

onMounted(() => {
  reduceMotion.value = window.matchMedia('(prefers-reduced-motion: reduce)').matches
})

useSwipe(stackRef, {
  threshold: 48,
  onSwipeEnd: (_, direction) => {
    if (direction === 'left' && canSwipe.value) {
      handleNext()
    }
  }
})

async function handleNext() {
  if (isAnimating.value) {
    return
  }

  if (reduceMotion.value || !cardInnerRef.value) {
    emit('next')
    await nextTick()
    displayedQuestion.value = props.question
    return
  }

  isAnimating.value = true
  cardInnerRef.value.classList.add('is-flipping')

  window.setTimeout(async () => {
    emit('next')
    await nextTick()
    displayedQuestion.value = props.question

    window.setTimeout(() => {
      cardInnerRef.value?.classList.remove('is-flipping')
      window.setTimeout(() => {
        isAnimating.value = false
      }, 220)
    }, 40)
  }, 200)
}

function handleShuffle() {
  if (isAnimating.value) {
    return
  }

  emit('shuffle')
}
</script>

<template>
  <section ref="stackRef" class="card-stack" aria-live="polite">
    <div class="card-stage">
      <div class="stack-card stack-card--back" :style="{ borderColor: vibe.color }" aria-hidden="true" />
      <div class="stack-card stack-card--middle" :style="{ borderColor: vibe.color }" aria-hidden="true" />

      <div class="card-flip-container">
        <div ref="cardInnerRef" class="card-inner">
          <PlayCard
            :vibe="vibe"
            :question="displayedQuestion"
            :index="index"
            :is-end="isComplete"
          />
        </div>
      </div>
    </div>

    <div v-if="isComplete" class="end-actions">
      <button class="brutal-button brutal-button--yellow" type="button" @click="handleShuffle">
        SHUFFLE LAGI
      </button>
      <button class="brutal-button brutal-button--cream" type="button" @click="emit('changeVibe')">
        GANTI VIBE
      </button>
    </div>

    <template v-else>
      <button
        class="next-button"
        type="button"
        :disabled="isAnimating"
        @click="handleNext"
      >
        NEXT CARD ▶
      </button>

      <p class="deck-counter">{{ counter }}</p>

      <button class="shuffle-link" type="button" @click="handleShuffle">
        ↺ shuffle deck
      </button>
    </template>
  </section>
</template>
