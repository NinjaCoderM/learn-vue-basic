import { defineStore, acceptHMRUpdate  } from 'pinia'
import { ref } from 'vue'
import { computed } from 'vue'

export const useCounterStore = defineStore('counter', () => {
  // state
  const count = ref(0)
  const title = ref('My Counter Title from counter.js defineStore')

  // actions
  function increaseCounter(amount) {
    count.value += amount
  }

  function decreaseCounter(amount) {
    count.value -= amount
  }

  // getters
  const oddOrEven = computed(() => {
    return count.value % 2 === 0 ? 'even' : 'odd'
  })

  // alles explizit zurückgeben
  return {
    count,
    title,
    increaseCounter,
    decreaseCounter,
    oddOrEven
  }
})

if (import.meta.hot) {
  import.meta.hot.accept(acceptHMRUpdate(useCounterStore, import.meta.hot))
}