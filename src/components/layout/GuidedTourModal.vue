<template>
  <Teleport to="body">
    <div v-if="isOpen" class="fixed inset-0 z-[70] pointer-events-auto">
      <!-- Backdrop cliccabile per bloccare interazioni accidentali fuori dal tour -->
      <div
        class="fixed inset-0"
        :class="spotlightRect ? 'bg-transparent' : 'bg-slate-900/80 backdrop-blur-xs'"
        @click.stop
      ></div>

      <!-- Spotlight luminoso sull'elemento reale della pagina -->
      <div
        v-if="spotlightRect"
        class="fixed rounded-2xl ring-4 ring-emerald-400 pointer-events-none"
        :style="spotlightStyle"
      ></div>

      <!-- Card Guida posizionata vicino all'elemento evidenziato -->
      <div
        class="fixed inset-x-3 sm:inset-x-auto sm:w-[400px] z-[75] transition-all duration-200 ease-out"
        :style="tooltipPositionStyle"
      >
        <div
          class="bg-white rounded-3xl shadow-2xl border border-slate-200 overflow-hidden text-slate-800"
          :class="{'text-right': isRTL}"
        >
          <!-- Barra avanzamento + Salta -->
          <div class="bg-brand-900 text-white px-4 py-3 flex items-center justify-between gap-3">
            <div class="flex items-center gap-2">
              <span class="w-7 h-7 rounded-xl bg-emerald-500 text-white flex items-center justify-center text-xs font-extrabold shadow-xs">
                {{ currentStep + 1 }}/{{ steps.length }}
              </span>
              <div class="flex items-center gap-1">
                <button
                  v-for="(s, idx) in steps"
                  :key="idx"
                  type="button"
                  @click="currentStep = idx"
                  class="h-1.5 rounded-full transition-all cursor-pointer"
                  :class="currentStep === idx ? 'w-5 bg-emerald-400' : (idx < currentStep ? 'w-2 bg-emerald-400/50' : 'w-2 bg-white/25')"
                  :aria-label="`Step ${idx + 1}`"
                ></button>
              </div>
            </div>

            <button
              type="button"
              @click="$emit('close')"
              class="text-xs font-bold text-brand-200 hover:text-white px-2.5 py-1 rounded-lg hover:bg-white/10 transition cursor-pointer"
            >
              {{ t('tour_skip') }}
            </button>
          </div>

          <!-- Testo dello step -->
          <div class="p-4 sm:p-5 space-y-2.5">
            <div class="flex items-start gap-3">
              <div
                class="w-10 h-10 rounded-xl flex items-center justify-center text-lg text-white shrink-0 shadow-sm"
                :class="activeStep.badgeClass"
              >
                <i :class="activeStep.icon"></i>
              </div>
              <div class="min-w-0 flex-1">
                <h3 class="text-base sm:text-lg font-extrabold text-slate-900 leading-snug">
                  {{ t(activeStep.titleKey) }}
                </h3>
                <p class="text-xs sm:text-sm text-slate-600 leading-relaxed mt-1">
                  {{ t(activeStep.descKey) }}
                </p>
              </div>
            </div>

            <div
              v-if="activeStep.tipKey"
              class="bg-emerald-50/80 border border-emerald-200/80 rounded-xl px-3 py-2 text-xs font-medium text-emerald-900 flex items-center gap-2"
            >
              <i class="fa-solid fa-lightbulb text-amber-500 shrink-0"></i>
              <span>{{ t(activeStep.tipKey) }}</span>
            </div>
          </div>

          <!-- Pulsanti navigazione -->
          <div class="px-4 sm:px-5 pb-4 pt-1 flex items-center gap-2">
            <button
              v-if="currentStep > 0"
              type="button"
              @click="currentStep--"
              class="px-3.5 py-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold text-xs sm:text-sm transition active:scale-95 cursor-pointer flex items-center gap-1.5"
            >
              <i class="fa-solid fa-arrow-left text-xs" :class="{'rtl-flip': isRTL}"></i>
              <span>{{ t('tour_prev') }}</span>
            </button>

            <button
              v-if="currentStep < steps.length - 1"
              type="button"
              @click="currentStep++"
              class="flex-1 bg-brand-600 hover:bg-brand-700 text-white font-bold py-2.5 px-4 rounded-xl text-xs sm:text-sm shadow-md shadow-brand-600/20 transition active:scale-95 cursor-pointer flex items-center justify-center gap-2"
            >
              <span>{{ t('tour_next') }}</span>
              <i class="fa-solid fa-arrow-right text-xs" :class="{'rtl-flip': isRTL}"></i>
            </button>

            <button
              v-else
              type="button"
              @click="$emit('close')"
              class="flex-1 bg-emerald-600 hover:bg-emerald-500 text-white font-bold py-2.5 px-4 rounded-xl text-xs sm:text-sm shadow-md shadow-emerald-600/20 transition active:scale-95 cursor-pointer flex items-center justify-center gap-2"
            >
              <i class="fa-solid fa-check"></i>
              <span>{{ t('tour_finish') }}</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  </Teleport>
</template>

<script setup>
import { ref, computed, watch, nextTick, onUnmounted } from 'vue'

const props = defineProps({
  isOpen: Boolean,
  isRTL: Boolean,
  t: Function
})

const emit = defineEmits(['close', 'prepare-services'])

const currentStep = ref(0)
const spotlightRect = ref(null)
let rafId = null
let trackEndTime = 0

const steps = [
  {
    selector: '[data-tour="lang-btn"]',
    fixed: true,
    icon: 'fa-solid fa-globe',
    badgeClass: 'bg-brand-600',
    titleKey: 'tour_step1_title',
    descKey: 'tour_step1_desc',
    tipKey: 'tour_step1_tip1'
  },
  {
    selector: '[data-tour="options-btn"]',
    fixed: true,
    icon: 'fa-solid fa-sliders',
    badgeClass: 'bg-emerald-600',
    titleKey: 'tour_step_options_title',
    descKey: 'tour_step_options_desc',
    tipKey: 'tour_step_options_tip1'
  },
  {
    selector: '[data-tour="search-area"]',
    fixed: false,
    icon: 'fa-solid fa-magnifying-glass',
    badgeClass: 'bg-sky-600',
    titleKey: 'tour_step2_title',
    descKey: 'tour_step2_desc',
    tipKey: 'tour_step2_tip1'
  },
  {
    selector: '[data-tour="first-card-info"]',
    fixed: false,
    icon: 'fa-regular fa-clock',
    badgeClass: 'bg-teal-600',
    titleKey: 'tour_step3_title',
    descKey: 'tour_step3_desc',
    tipKey: 'tour_step3_tip1'
  },
  {
    selector: '[data-tour="first-card-contact"]',
    fixed: false,
    icon: 'fa-solid fa-address-book',
    badgeClass: 'bg-emerald-600',
    titleKey: 'tour_step4_title',
    descKey: 'tour_step4_desc',
    tipKey: 'tour_step4_tip1'
  },
  {
    selector: '[data-tour="first-card-gps-share"]',
    fixed: false,
    icon: 'fa-solid fa-diamond-turn-right',
    badgeClass: 'bg-brand-600',
    titleKey: 'tour_step5_title',
    descKey: 'tour_step5_desc',
    tipKey: 'tour_step5_tip1'
  },
  {
    selector: '[data-tour="bottom-nav"]',
    desktopSelector: '[data-tour="desktop-nav"]',
    fixed: true,
    icon: 'fa-solid fa-compass',
    badgeClass: 'bg-amber-500',
    titleKey: 'tour_step6_title',
    descKey: 'tour_step6_desc',
    tipKey: 'tour_step6_tip1'
  }
]

const activeStep = computed(() => steps[currentStep.value] || steps[0])

const findTargetElement = (step) => {
  if (typeof document === 'undefined') return null
  const primary = document.querySelector(step.selector)
  if (primary) {
    const r = primary.getBoundingClientRect()
    if (r.width > 0 && r.height > 0) return primary
  }
  if (step.desktopSelector) {
    const fallback = document.querySelector(step.desktopSelector)
    if (fallback) {
      const r = fallback.getBoundingClientRect()
      if (r.width > 0 && r.height > 0) return fallback
    }
  }
  return null
}

const measureSpotlight = () => {
  if (!props.isOpen) {
    spotlightRect.value = null
    return
  }
  const el = findTargetElement(activeStep.value)
  if (!el) {
    spotlightRect.value = null
    return
  }
  const r = el.getBoundingClientRect()
  const vw = window.innerWidth
  const vh = window.innerHeight
  const pad = 6
  const top = Math.max(4, r.top - pad)
  const left = Math.max(4, r.left - pad)
  const bottom = Math.min(vh - 4, r.bottom + pad)
  const right = Math.min(vw - 4, r.right + pad)
  spotlightRect.value = {
    top,
    left,
    width: Math.max(24, right - left),
    height: Math.max(24, bottom - top),
    bottom,
    right
  }
}

const startTracking = (durationMs = 750) => {
  if (rafId) cancelAnimationFrame(rafId)
  trackEndTime = performance.now() + durationMs
  const tick = (now) => {
    measureSpotlight()
    if (now < trackEndTime && props.isOpen) {
      rafId = requestAnimationFrame(tick)
    } else {
      rafId = null
    }
  }
  rafId = requestAnimationFrame(tick)
}

const focusCurrentStep = async () => {
  if (!props.isOpen) return
  emit('prepare-services')
  await nextTick()
  const step = activeStep.value
  const el = findTargetElement(step)
  if (!el) {
    spotlightRect.value = null
    return
  }

  if (!step.fixed) {
    const r = el.getBoundingClientRect()
    // Posiziona l'elemento nel terzo superiore/centrale dello schermo, lontano da header e bottom bar
    const desiredTop = Math.max(96, Math.min(window.innerHeight * 0.28, window.innerHeight - 360))
    const targetScrollY = Math.max(0, window.scrollY + r.top - desiredTop)
    window.scrollTo({ top: targetScrollY, behavior: 'smooth' })
  } else if (step.selector === '[data-tour="lang-btn"]' || step.selector === '[data-tour="options-btn"]') {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  startTracking(750)
}

const spotlightStyle = computed(() => {
  if (!spotlightRect.value) return {}
  return {
    top: `${spotlightRect.value.top}px`,
    left: `${spotlightRect.value.left}px`,
    width: `${spotlightRect.value.width}px`,
    height: `${spotlightRect.value.height}px`,
    boxShadow: '0 0 0 9999px rgba(15, 23, 42, 0.78)'
  }
})

const tooltipPositionStyle = computed(() => {
  if (typeof window === 'undefined') return { bottom: '16px', left: '12px', right: '12px' }
  const vh = window.innerHeight
  const vw = window.innerWidth
  const r = spotlightRect.value

  const style = {}
  if (vw >= 640) {
    if (r) {
      const idealLeft = Math.min(Math.max(16, r.left + r.width / 2 - 200), vw - 416)
      style.left = `${idealLeft}px`
    } else {
      style.left = `${(vw - 400) / 2}px`
    }
  }

  if (!r) {
    style.top = '50%'
    style.transform = 'translateY(-50%)'
    return style
  }

  const spaceBelow = vh - r.bottom
  const spaceAbove = r.top

  if (spaceBelow >= 230) {
    style.top = `${r.bottom + 14}px`
  } else if (spaceAbove >= 230) {
    style.bottom = `${vh - r.top + 14}px`
  } else {
    if (spaceAbove > spaceBelow) {
      style.top = '12px'
    } else {
      style.bottom = '12px'
    }
  }
  return style
})

const handleViewportChange = () => {
  if (props.isOpen) measureSpotlight()
}

watch(() => props.isOpen, (open) => {
  if (open) {
    currentStep.value = 0
    window.addEventListener('resize', handleViewportChange, { passive: true })
    window.addEventListener('scroll', handleViewportChange, { passive: true })
    focusCurrentStep()
  } else {
    spotlightRect.value = null
    if (rafId) cancelAnimationFrame(rafId)
    rafId = null
    window.removeEventListener('resize', handleViewportChange)
    window.removeEventListener('scroll', handleViewportChange)
  }
})

watch(currentStep, () => {
  if (props.isOpen) focusCurrentStep()
})

onUnmounted(() => {
  if (rafId) cancelAnimationFrame(rafId)
  if (typeof window !== 'undefined') {
    window.removeEventListener('resize', handleViewportChange)
    window.removeEventListener('scroll', handleViewportChange)
  }
})
</script>
