import { ref, nextTick } from 'vue'

export function useCounter() {
    const counter = ref(0)
  const increaseCounter = () => {
    counter.value++
    nextTick(()=> {console.log("Do something, when the dom has updated")})
  }
  const decreaseCounter = async () => {
    counter.value--
    await nextTick
    console.log("Do something, when the dom has updated")
  }

  return { counter, increaseCounter, decreaseCounter }
}
