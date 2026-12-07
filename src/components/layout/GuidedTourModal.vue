<template>
  <div
    v-if="isOpen"
    @click.self="$emit('close')"
    class="fixed inset-0 z-[60] bg-slate-900/75 backdrop-blur-sm flex items-end sm:items-center justify-center p-0 sm:p-4 animate-fadeIn"
  >
    <div
      class="bg-white w-full max-w-md rounded-t-3xl sm:rounded-3xl overflow-hidden shadow-2xl text-slate-800 flex flex-col max-h-[90vh]"
      :class="{'text-right': isRTL}"
    >
      <!-- Top Header con barra avanzamento -->
      <div class="px-5 pt-5 pb-3 flex items-center justify-between gap-3 border-b border-slate-100">
        <div class="flex items-center gap-1.5">
          <button
            v-for="(s, idx) in steps"
            :key="idx"
            type="button"
            @click="currentStep = idx"
            class="h-2 rounded-full transition-all cursor-pointer"
            :class="currentStep === idx ? 'w-7 bg-brand-600' : (idx < currentStep ? 'w-2.5 bg-emerald-400' : 'w-2.5 bg-slate-200')"
            :aria-label="`Step ${idx + 1}`"
          ></button>
        </div>

        <button
          type="button"
          @click="$emit('close')"
          class="text-xs font-bold text-slate-400 hover:text-slate-600 px-2.5 py-1 rounded-lg hover:bg-slate-100 transition cursor-pointer"
        >
          {{ t('tour_skip') }}
        </button>
      </div>

      <!-- Contenuto Step -->
      <div class="p-6 space-y-5 overflow-y-auto">
        <div class="flex flex-col items-center text-center space-y-3">
          <div
            class="w-16 h-16 rounded-2xl flex items-center justify-center text-3xl text-white shadow-lg"
            :class="activeStep.badgeClass"
          >
            <i :class="activeStep.icon"></i>
          </div>

          <span class="text-[11px] font-extrabold uppercase tracking-wider text-brand-600 bg-brand-50 px-3 py-1 rounded-full">
            {{ currentStep + 1 }} / {{ steps.length }}
          </span>

          <h3 class="text-xl font-extrabold text-slate-900 leading-snug">
            {{ t(activeStep.titleKey) }}
          </h3>

          <p class="text-sm text-slate-600 leading-relaxed max-w-sm">
            {{ t(activeStep.descKey) }}
          </p>
        </div>

        <!-- Mini box visivo esplicativo -->
        <div
          v-if="activeStep.tips && activeStep.tips.length"
          class="bg-slate-50 border border-slate-200/80 rounded-2xl p-3.5 space-y-2 text-xs text-slate-700"
        >
          <div
            v-for="(tip, tIdx) in activeStep.tips"
            :key="tIdx"
            class="flex items-center gap-2.5"
          >
            <span class="w-6 h-6 rounded-lg bg-white border border-slate-200 flex items-center justify-center text-brand-600 shrink-0 shadow-2xs">
              <i :class="tip.icon"></i>
            </span>
            <span class="font-medium leading-snug">{{ t(tip.textKey) }}</span>
          </div>
        </div>
      </div>

      <!-- Footer Azioni -->
      <div class="px-5 pb-5 pt-2 flex items-center gap-2.5 border-t border-slate-100 bg-slate-50/50">
        <button
          v-if="currentStep > 0"
          type="button"
          @click="currentStep--"
          class="px-4 py-3.5 rounded-2xl bg-white hover:bg-slate-100 border border-slate-200 text-slate-700 font-bold text-sm transition active:scale-95 cursor-pointer flex items-center gap-1.5"
        >
          <i class="fa-solid fa-arrow-left text-xs" :class="{'rtl-flip': isRTL}"></i>
          <span>{{ t('tour_prev') }}</span>
        </button>

        <button
          v-if="currentStep < steps.length - 1"
          type="button"
          @click="currentStep++"
          class="flex-1 bg-brand-600 hover:bg-brand-700 text-white font-bold py-3.5 px-5 rounded-2xl text-sm shadow-md shadow-brand-600/25 transition active:scale-95 cursor-pointer flex items-center justify-center gap-2"
        >
          <span>{{ t('tour_next') }}</span>
          <i class="fa-solid fa-arrow-right text-xs" :class="{'rtl-flip': isRTL}"></i>
        </button>

        <button
          v-else
          type="button"
          @click="$emit('close')"
          class="flex-1 bg-emerald-600 hover:bg-emerald-500 text-white font-bold py-3.5 px-5 rounded-2xl text-sm shadow-md shadow-emerald-600/25 transition active:scale-95 cursor-pointer flex items-center justify-center gap-2"
        >
          <i class="fa-solid fa-check"></i>
          <span>{{ t('tour_finish') }}</span>
        </button>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, watch } from 'vue'

const props = defineProps({
  isOpen: Boolean,
  isRTL: Boolean,
  t: Function
})

defineEmits(['close'])

const currentStep = ref(0)

watch(() => props.isOpen, (open) => {
  if (open) currentStep.value = 0
})

const steps = [
  {
    icon: 'fa-solid fa-hands-holding-circle',
    badgeClass: 'bg-gradient-to-tr from-brand-700 to-emerald-500 shadow-emerald-500/30',
    titleKey: 'tour_step1_title',
    descKey: 'tour_step1_desc',
    tips: [
      { icon: 'fa-solid fa-globe', textKey: 'tour_step1_tip1' }
    ]
  },
  {
    icon: 'fa-solid fa-magnifying-glass',
    badgeClass: 'bg-gradient-to-tr from-sky-600 to-brand-600 shadow-sky-600/30',
    titleKey: 'tour_step2_title',
    descKey: 'tour_step2_desc',
    tips: [
      { icon: 'fa-solid fa-utensils', textKey: 'tour_step2_tip1' }
    ]
  },
  {
    icon: 'fa-solid fa-address-book',
    badgeClass: 'bg-gradient-to-tr from-emerald-600 to-teal-500 shadow-emerald-600/30',
    titleKey: 'tour_step3_title',
    descKey: 'tour_step3_desc',
    tips: [
      { icon: 'fa-solid fa-diamond-turn-right', textKey: 'tour_step3_tip1' }
    ]
  },
  {
    icon: 'fa-solid fa-bell',
    badgeClass: 'bg-gradient-to-tr from-amber-500 to-red-500 shadow-amber-500/30',
    titleKey: 'tour_step4_title',
    descKey: 'tour_step4_desc',
    tips: [
      { icon: 'fa-solid fa-triangle-exclamation', textKey: 'tour_step4_tip1' }
    ]
  },
  {
    icon: 'fa-solid fa-share-nodes',
    badgeClass: 'bg-gradient-to-tr from-emerald-600 to-brand-700 shadow-emerald-600/30',
    titleKey: 'tour_step5_title',
    descKey: 'tour_step5_desc',
    tips: [
      { icon: 'fa-solid fa-circle-question', textKey: 'tour_step5_tip1' }
    ]
  }
]

const activeStep = computed(() => steps[currentStep.value] || steps[0])
</script>
