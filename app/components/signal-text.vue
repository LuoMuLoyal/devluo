<script setup lang="ts">
import { ref, onMounted } from 'vue'

const props = defineProps({
  text: {
    type: String,
    required: true
  },
  delay: {
    type: Number,
    default: 0
  },
  speed: {
    type: Number,
    default: 40
  }
})

const displayText = ref('')

onMounted(() => {
  const characters = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789@#$%'
  let iterations = 0
  const maxIterations = props.text.length

  setTimeout(() => {
    const interval = setInterval(() => {
      displayText.value = props.text
        .split('')
        .map((letter, index) => {
          if (index < iterations) return props.text[index]
          return characters[Math.floor(Math.random() * characters.length)]
        })
        .join('')

      if (iterations >= maxIterations) clearInterval(interval)
      iterations += 1 / 3 // Smooth revealing effect
    }, props.speed)
  }, props.delay)
})
</script>

<template>
  <span class="signal-text mono-text">{{ displayText || '&nbsp;' }}</span>
</template>

<style scoped>
.signal-text {
  display: inline-block;
  color: var(--color-text-primary);
  text-shadow: 0 0 4px var(--color-accent-glow);
}
</style>
