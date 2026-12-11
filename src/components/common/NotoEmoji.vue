<template>
  <img
    v-if="svgUrl && !hasError"
    :src="svgUrl"
    :alt="emoji"
    draggable="false"
    loading="lazy"
    class="inline-block w-[1.2em] h-[1.2em] align-[-0.2em] select-none shrink-0"
    @error="hasError = true"
  >
  <span v-else class="flag-emoji leading-none">{{ emoji }}</span>
</template>

<script setup>
import { computed, ref, watch } from 'vue'

const props = defineProps({
  emoji: {
    type: String,
    default: ''
  }
})

const hasError = ref(false)

watch(() => props.emoji, () => {
  hasError.value = false
})

const svgUrl = computed(() => {
  if (!props.emoji) return ''
  const codePoints = Array.from(props.emoji)
    .map(ch => ch.codePointAt(0))
    .filter(cp => cp && cp !== 0xfe0f)
    .map(cp => cp.toString(16))
  if (codePoints.length === 0) return ''
  return `https://fonts.gstatic.com/s/e/notoemoji/latest/${codePoints.join('_')}/emoji.svg`
})
</script>
