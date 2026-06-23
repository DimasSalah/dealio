import { computed, ref } from 'vue'
import type { Question } from '~/data/questions'

function shuffleQuestions(questions: Question[]) {
  return [...questions]
    .map((question) => ({ question, sort: Math.random() }))
    .sort((a, b) => a.sort - b.sort)
    .map(({ question }) => question)
}

export function useDeck(questions: Question[]) {
  const deck = ref<Question[]>(shuffleQuestions(questions))
  const currentIndex = ref(0)
  const isFlipping = ref(false)
  const isComplete = ref(false)

  const currentCard = computed(() => deck.value[currentIndex.value])
  const total = computed(() => deck.value.length)
  const counter = computed(() => {
    const current = Math.min(currentIndex.value + 1, total.value)

    return `${String(current).padStart(2, '0')} / ${String(total.value).padStart(2, '0')}`
  })
  const isLastCard = computed(() => currentIndex.value >= deck.value.length - 1)

  function completeDeck() {
    isComplete.value = true
  }

  function nextCard() {
    if (isFlipping.value || isComplete.value) {
      return
    }

    if (isLastCard.value) {
      completeDeck()
      return
    }

    currentIndex.value += 1
  }

  function shuffleDeck() {
    deck.value = shuffleQuestions(questions)
    currentIndex.value = 0
    isFlipping.value = false
    isComplete.value = false
  }

  return {
    deck,
    currentCard,
    currentIndex,
    total,
    counter,
    isFlipping,
    isComplete,
    isLastCard,
    completeDeck,
    nextCard,
    shuffleDeck
  }
}
