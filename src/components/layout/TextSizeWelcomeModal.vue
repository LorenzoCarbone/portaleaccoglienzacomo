<template>
  <div
    v-if="isOpen"
    class="fixed inset-0 z-[60] bg-slate-900/75 backdrop-blur-sm flex items-end sm:items-center justify-center p-0 sm:p-4 animate-fadeIn"
  >
    <div
      class="bg-white w-full max-w-md rounded-t-3xl sm:rounded-3xl p-5 sm:p-6 shadow-2xl space-y-5 text-slate-800"
      :class="{'text-right': isRTL}"
    >
      <!-- Intestazione -->
      <div class="flex items-center gap-3.5 border-b border-slate-100 pb-4">
        <div class="w-12 h-12 rounded-2xl bg-gradient-to-tr from-brand-700 to-emerald-500 text-white flex items-center justify-center text-2xl shadow-md shrink-0">
          <i class="fa-solid fa-text-height"></i>
        </div>
        <div class="min-w-0">
          <h3 class="font-extrabold text-slate-900 text-lg leading-tight">
            {{ t('welcome_text_size_title') }}
          </h3>
          <p class="text-xs sm:text-sm text-slate-500 mt-0.5 leading-snug">
            {{ t('welcome_text_size_sub') }}
          </p>
        </div>
      </div>

      <!-- Scelta a 4 bottoni con anteprima dal vivo -->
      <div class="grid grid-cols-2 gap-2.5">
        <button
          v-for="opt in options"
          :key="opt.id"
          type="button"
          @click="prefs.textScale = opt.id"
          class="p-3.5 rounded-2xl border text-center transition active:scale-95 cursor-pointer flex flex-col items-center justify-center gap-1.5"
          :class="prefs.textScale === opt.id
            ? 'bg-brand-600 border-brand-600 text-white shadow-md'
            : 'bg-slate-50 hover:bg-brand-50 border-slate-200 text-slate-800'"
        >
          <span class="font-extrabold leading-none" :class="opt.previewClass">Aa</span>
          <span class="text-xs sm:text-sm font-bold leading-tight">{{ t(opt.labelKey) }}</span>
        </button>
      </div>

      <!-- Box anteprima dal vivo -->
      <div class="bg-slate-50 border border-slate-200 rounded-2xl p-3.5 text-center">
        <p class="text-sm font-semibold text-slate-800 leading-snug">
          {{ t('welcome_text_size_preview') }}
        </p>
      </div>

      <!-- Conferma -->
      <button
        type="button"
        @click="$emit('confirm')"
        class="w-full bg-emerald-600 hover:bg-emerald-500 text-white font-bold py-3.5 px-5 rounded-2xl text-sm sm:text-base shadow-lg shadow-emerald-600/25 transition active:scale-95 cursor-pointer flex items-center justify-center gap-2"
      >
        <span>{{ t('welcome_text_size_btn') }}</span>
        <i class="fa-solid fa-arrow-right text-xs" :class="{'rtl-flip': isRTL}"></i>
      </button>
    </div>
  </div>
</template>

<script setup>
defineProps({
  isOpen: Boolean,
  prefs: Object,
  isRTL: Boolean,
  t: Function
})

defineEmits(['confirm'])

const options = [
  { id: 'compact', labelKey: 'a11y_size_small', previewClass: 'text-base' },
  { id: 'normal', labelKey: 'a11y_size_normal', previewClass: 'text-xl' },
  { id: 'large', labelKey: 'a11y_size_large', previewClass: 'text-2xl' },
  { id: 'xlarge', labelKey: 'a11y_size_xlarge', previewClass: 'text-3xl' }
]
</script>
