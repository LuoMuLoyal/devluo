import { ref } from 'vue'
import { defineStore } from 'pinia'

export const useAppStore = defineStore('app', () => {
  const isSystemOnline = ref(true)
  const systemBootTime = ref(Date.now())

  function toggleSystemStatus() {
    isSystemOnline.value = !isSystemOnline.value
  }

  return { isSystemOnline, systemBootTime, toggleSystemStatus }
})
