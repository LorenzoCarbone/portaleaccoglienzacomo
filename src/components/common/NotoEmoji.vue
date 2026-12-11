<template>
  <img
    v-if="svgUrl && !hasError"
    :src="svgUrl"
    :alt="emoji"
    draggable="false"
    loading="lazy"
    class="inline-block w-[1.2em] h-[1.2em] align-[-0.2em] select-none shrink-0 object-contain"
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
  const rawCodePoints = Array.from(props.emoji)
    .map(ch => ch.codePointAt(0))
    .filter(cp => cp && cp !== 0xfe0f)
  if (rawCodePoints.length === 0) return ''
  // Noto flag SVGs often omit viewBox and clip/distort in square containers; 512.png is uniform 512x512.
  const isFlag =
    rawCodePoints.length === 2 &&
    rawCodePoints.every(cp => cp >= 0x1f1e6 && cp <= 0x1f1ff)
  const hex = rawCodePoints.map(cp => cp.toString(16)).join('_')
  const asset = isFlag ? '512.png' : 'emoji.svg'
  return `https://fonts.gstatic.com/s/e/notoemoji/latest/${hex}/${asset}`
})
</script>
