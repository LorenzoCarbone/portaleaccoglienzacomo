<template>
  <div
    v-if="isOpen"
    @click.self="$emit('close')"
    class="fixed inset-0 z-[65] bg-slate-900/70 backdrop-blur-sm flex items-end sm:items-center justify-center p-0 sm:p-4 animate-fadeIn"
  >
    <div
      class="bg-white w-full max-w-lg rounded-t-3xl sm:rounded-3xl shadow-2xl overflow-hidden text-slate-800 flex flex-col max-h-[90vh]"
      :class="{'text-right': isRTL}"
    >
      <!-- Header Modale -->
      <div class="bg-brand-900 text-white px-5 py-4 flex items-center justify-between gap-3 shrink-0">
        <div class="flex items-center gap-3 min-w-0">
          <div class="w-10 h-10 rounded-xl bg-emerald-500 text-white flex items-center justify-center text-lg shadow-sm shrink-0">
            <i class="fa-solid fa-sliders"></i>
          </div>
          <div class="min-w-0">
            <h3 class="font-extrabold text-base sm:text-lg leading-tight truncate">
              {{ t('a11y_title') }}
            </h3>
            <p class="text-xs text-brand-200 truncate">
              {{ t('a11y_sub') }}
            </p>
          </div>
        </div>
        <button
          type="button"
          @click="$emit('close')"
          class="w-9 h-9 rounded-full bg-white/15 hover:bg-white/25 text-white flex items-center justify-center transition cursor-pointer shrink-0"
          :title="t('close')"
        >
          <i class="fa-solid fa-xmark"></i>
        </button>
      </div>

      <!-- Contenuto Scrollabile -->
      <div class="p-5 space-y-5 overflow-y-auto">
        <!-- 1. Dimensione Testi / Zoom -->
        <div class="space-y-2.5">
          <label class="text-xs font-extrabold uppercase tracking-wider text-slate-500 flex items-center gap-2">
            <i class="fa-solid fa-text-height text-brand-600"></i>
            <span>{{ t('a11y_text_size_label') }}</span>
          </label>
          <div class="grid grid-cols-4 gap-2">
            <button
              v-for="opt in textSizeOptions"
              :key="opt.id"
              type="button"
              @click="prefs.textScale = opt.id"
              class="py-2.5 px-2 rounded-2xl border text-center transition active:scale-95 cursor-pointer flex flex-col items-center justify-center gap-1"
              :class="prefs.textScale === opt.id
                ? 'bg-brand-600 border-brand-600 text-white shadow-md'
                : 'bg-slate-50 hover:bg-slate-100 border-slate-200 text-slate-700'"
            >
              <span class="font-extrabold leading-none" :class="opt.previewClass">A</span>
              <span class="text-[11px] font-bold leading-tight truncate w-full">{{ t(opt.labelKey) }}</span>
            </button>
          </div>
        </div>

        <!-- 2. Modalità Daltonismo -->
        <div class="space-y-2.5">
          <label class="text-xs font-extrabold uppercase tracking-wider text-slate-500 flex items-center gap-2">
            <i class="fa-solid fa-palette text-brand-600"></i>
            <span>{{ t('a11y_colorblind_label') }}</span>
          </label>
          <div class="grid grid-cols-3 gap-2">
            <button
              v-for="mode in colorblindOptions"
              :key="mode.id"
              type="button"
              @click="prefs.colorblindMode = mode.id"
              class="py-2.5 px-2.5 rounded-2xl border text-center transition active:scale-95 cursor-pointer flex flex-col items-center justify-center gap-1.5"
              :class="prefs.colorblindMode === mode.id
                ? 'bg-brand-600 border-brand-600 text-white shadow-md'
                : 'bg-slate-50 hover:bg-slate-100 border-slate-200 text-slate-700'"
            >
              <span class="flex items-center gap-1">
                <span class="w-3 h-3 rounded-full border border-white/60" :style="{ backgroundColor: mode.c1 }"></span>
                <span class="w-3 h-3 rounded-full border border-white/60" :style="{ backgroundColor: mode.c2 }"></span>
              </span>
              <span class="text-[11px] font-bold leading-tight">{{ t(mode.labelKey) }}</span>
            </button>
          </div>
        </div>

        <!-- 3. Interruttori Accessibilità & Notifiche Interne -->
        <div class="space-y-2.5">
          <label class="text-xs font-extrabold uppercase tracking-wider text-slate-500 flex items-center gap-2">
            <i class="fa-solid fa-universal-access text-brand-600"></i>
            <span>{{ t('a11y_other_label') }}</span>
          </label>

          <div class="space-y-2">
            <!-- Alto Contrasto -->
            <button
              type="button"
              @click="prefs.highContrast = !prefs.highContrast"
              class="w-full p-3.5 rounded-2xl border flex items-center justify-between gap-3 transition cursor-pointer text-left"
              :class="prefs.highContrast ? 'bg-brand-50 border-brand-400' : 'bg-slate-50 border-slate-200 hover:bg-slate-100'"
            >
              <div class="flex items-center gap-3 min-w-0">
                <span class="w-9 h-9 rounded-xl bg-slate-900 text-white flex items-center justify-center shrink-0">
                  <i class="fa-solid fa-circle-half-stroke"></i>
                </span>
                <div class="min-w-0">
                  <span class="text-sm font-bold text-slate-900 block leading-snug">{{ t('a11y_high_contrast') }}</span>
                  <span class="text-xs text-slate-500 block leading-snug">{{ t('a11y_high_contrast_sub') }}</span>
                </div>
              </div>
              <span
                class="w-11 h-6 rounded-full p-0.5 transition-colors shrink-0 flex items-center"
                :class="prefs.highContrast ? 'bg-emerald-600 justify-end' : 'bg-slate-300 justify-start'"
              >
                <span class="w-5 h-5 rounded-full bg-white shadow"></span>
              </span>
            </button>

            <!-- Riduci Animazioni -->
            <button
              type="button"
              @click="prefs.reduceMotion = !prefs.reduceMotion"
              class="w-full p-3.5 rounded-2xl border flex items-center justify-between gap-3 transition cursor-pointer text-left"
              :class="prefs.reduceMotion ? 'bg-brand-50 border-brand-400' : 'bg-slate-50 border-slate-200 hover:bg-slate-100'"
            >
              <div class="flex items-center gap-3 min-w-0">
                <span class="w-9 h-9 rounded-xl bg-indigo-600 text-white flex items-center justify-center shrink-0">
                  <i class="fa-solid fa-pause"></i>
                </span>
                <div class="min-w-0">
                  <span class="text-sm font-bold text-slate-900 block leading-snug">{{ t('a11y_reduce_motion') }}</span>
                  <span class="text-xs text-slate-500 block leading-snug">{{ t('a11y_reduce_motion_sub') }}</span>
                </div>
              </div>
              <span
                class="w-11 h-6 rounded-full p-0.5 transition-colors shrink-0 flex items-center"
                :class="prefs.reduceMotion ? 'bg-emerald-600 justify-end' : 'bg-slate-300 justify-start'"
              >
                <span class="w-5 h-5 rounded-full bg-white shadow"></span>
              </span>
            </button>

            <!-- Notifiche Interne d'Emergenza -->
            <button
              type="button"
              @click="prefs.showEmergencyPopup = !prefs.showEmergencyPopup"
              class="w-full p-3.5 rounded-2xl border flex items-center justify-between gap-3 transition cursor-pointer text-left"
              :class="prefs.showEmergencyPopup ? 'bg-amber-50 border-amber-300' : 'bg-slate-50 border-slate-200 hover:bg-slate-100'"
            >
              <div class="flex items-center gap-3 min-w-0">
                <span class="w-9 h-9 rounded-xl bg-amber-500 text-white flex items-center justify-center shrink-0">
                  <i class="fa-solid fa-bell"></i>
                </span>
                <div class="min-w-0">
                  <span class="text-sm font-bold text-slate-900 block leading-snug">{{ t('a11y_internal_alerts') }}</span>
                  <span class="text-xs text-slate-500 block leading-snug">{{ t('a11y_internal_alerts_sub') }}</span>
                </div>
              </div>
              <span
                class="w-11 h-6 rounded-full p-0.5 transition-colors shrink-0 flex items-center"
                :class="prefs.showEmergencyPopup ? 'bg-emerald-600 justify-end' : 'bg-slate-300 justify-start'"
              >
                <span class="w-5 h-5 rounded-full bg-white shadow"></span>
              </span>
            </button>
          </div>
        </div>

        <!-- 4. Azioni Rapide Utili -->
        <div class="grid grid-cols-2 gap-2.5 pt-1">
          <button
            type="button"
            @click="$emit('go-news')"
            class="py-3 px-3 rounded-2xl bg-amber-50 hover:bg-amber-100 border border-amber-200 text-amber-900 font-bold text-xs flex items-center justify-center gap-2 transition active:scale-95 cursor-pointer"
          >
            <i class="fa-solid fa-bell"></i>
            <span>{{ t('tab_news') }}</span>
          </button>
          <button
            type="button"
            @click="$emit('open-tour')"
            class="py-3 px-3 rounded-2xl bg-emerald-50 hover:bg-emerald-100 border border-emerald-200 text-emerald-900 font-bold text-xs flex items-center justify-center gap-2 transition active:scale-95 cursor-pointer"
          >
            <i class="fa-solid fa-circle-question"></i>
            <span>{{ t('tour_btn_label') }}</span>
          </button>
        </div>
      </div>

      <!-- Footer -->
      <div class="px-5 py-3.5 bg-slate-50 border-t border-slate-200 flex items-center justify-between gap-3 shrink-0">
        <button
          type="button"
          @click="$emit('reset')"
          class="text-xs font-bold text-slate-500 hover:text-slate-800 px-3 py-2 rounded-xl hover:bg-slate-200/70 transition cursor-pointer flex items-center gap-1.5"
        >
          <i class="fa-solid fa-rotate-left"></i>
          <span>{{ t('a11y_reset') }}</span>
        </button>
        <button
          type="button"
          @click="$emit('close')"
          class="bg-brand-600 hover:bg-brand-700 text-white font-bold px-5 py-2.5 rounded-xl text-sm shadow-sm transition active:scale-95 cursor-pointer"
        >
          {{ t('close') }}
        </button>
      </div>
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

defineEmits(['close', 'reset', 'open-tour', 'go-news'])

const textSizeOptions = [
  { id: 'compact', labelKey: 'a11y_size_small', previewClass: 'text-xs' },
  { id: 'normal', labelKey: 'a11y_size_normal', previewClass: 'text-sm' },
  { id: 'large', labelKey: 'a11y_size_large', previewClass: 'text-base' },
  { id: 'xlarge', labelKey: 'a11y_size_xlarge', previewClass: 'text-lg' }
]

const colorblindOptions = [
  { id: 'none', labelKey: 'a11y_cb_none', c1: '#10b981', c2: '#ef4444' },
  { id: 'palette', labelKey: 'a11y_cb_palette', c1: '#0369a1', c2: '#c2410c' },
  { id: 'grayscale', labelKey: 'a11y_cb_gray', c1: '#475569', c2: '#94a3b8' }
]
</script>
