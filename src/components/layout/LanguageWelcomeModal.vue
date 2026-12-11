<template>
  <div
    v-if="isOpen"
    class="fixed inset-0 z-[60] bg-slate-900/75 backdrop-blur-sm flex items-end sm:items-center justify-center p-0 sm:p-4 animate-fadeIn"
  >
    <div
      class="bg-white w-full max-w-lg rounded-t-3xl sm:rounded-3xl p-5 sm:p-6 shadow-2xl space-y-5 max-h-[90vh] flex flex-col text-slate-800"
    >
      <!-- Intestazione universale -->
      <div class="flex items-center gap-3.5 border-b border-slate-100 pb-4 shrink-0">
        <div class="w-12 h-12 rounded-2xl bg-gradient-to-tr from-brand-700 to-emerald-500 text-white flex items-center justify-center text-2xl shadow-md shrink-0">
          <i class="fa-solid fa-globe"></i>
        </div>
        <div class="min-w-0">
          <h3 class="font-extrabold text-slate-900 text-lg sm:text-xl leading-tight">
            Scegli la tua lingua
          </h3>
          <p class="text-xs sm:text-sm text-slate-500 font-medium mt-0.5">
            Choose your language • Выберите язык • Оберіть мову
          </p>
        </div>
      </div>

      <!-- Suggerimento intelligente basato sulla lingua del dispositivo (se rilevato) -->
      <div
        v-if="suggestedCode && languages[suggestedCode]"
        class="bg-emerald-50 border border-emerald-200 rounded-2xl p-3 flex items-center justify-between gap-3 shrink-0"
      >
        <div class="flex items-center gap-3 min-w-0">
          <NotoEmoji :emoji="languages[suggestedCode].flag" class="text-2xl shrink-0" />
          <div class="min-w-0">
            <span class="text-[10px] uppercase font-bold tracking-wider text-emerald-700 block">
              {{ suggestedLabel }}
            </span>
            <span class="text-sm font-bold text-slate-900 truncate block">
              {{ languages[suggestedCode].name }}
            </span>
          </div>
        </div>
        <button
          type="button"
          @click="$emit('select', suggestedCode)"
          class="bg-emerald-600 hover:bg-emerald-500 text-white font-bold px-4 py-2 rounded-xl text-xs sm:text-sm shadow-sm transition active:scale-95 cursor-pointer shrink-0"
        >
          OK →
        </button>
      </div>

      <!-- Griglia di tutte le lingue -->
      <div class="grid grid-cols-2 gap-2.5 overflow-y-auto no-scrollbar pr-0.5 py-0.5">
        <button
          v-for="(lang, code) in languages"
          :key="code"
          type="button"
          @click="$emit('select', code)"
          class="flex items-center gap-3 p-3 rounded-2xl border text-left transition active:scale-95 cursor-pointer"
          :class="suggestedCode === code
            ? 'bg-brand-50/70 border-brand-300 hover:bg-brand-100/70'
            : 'bg-slate-50 hover:bg-brand-50 border-slate-200 hover:border-brand-300'"
        >
          <NotoEmoji :emoji="lang.flag" class="text-2xl sm:text-3xl shrink-0" />
          <div class="min-w-0 flex-1">
            <span class="text-xs sm:text-sm font-bold text-slate-800 block truncate">
              {{ lang.name }}
            </span>
            <span class="text-[10px] font-semibold text-slate-400 uppercase">
              {{ code }}
            </span>
          </div>
        </button>
      </div>
    </div>
  </div>
</template>

<script setup>
import { computed } from 'vue'
import NotoEmoji from '../common/NotoEmoji.vue'

const props = defineProps({
  isOpen: Boolean,
  languages: Object
})

defineEmits(['select'])

const suggestedCode = computed(() => {
  if (typeof navigator === 'undefined' || !props.languages) return null
  const browserLangs = Array.isArray(navigator.languages) && navigator.languages.length
    ? navigator.languages
    : [navigator.language || '']
  for (const raw of browserLangs) {
    const base = String(raw || '').toLowerCase().split('-')[0]
    if (base && props.languages[base]) {
      return base
    }
  }
  return null
})

const suggestedLabel = computed(() => {
  const map = {
    it: 'Lingua rilevata sul dispositivo',
    en: 'Detected device language',
    fr: 'Langue détectée sur l’appareil',
    es: 'Idioma detectado en el dispositivo',
    ro: 'Limba detectată pe dispozitiv',
    ru: 'Язык вашего устройства',
    uk: 'Мова вашого пристрою',
    ar: 'لغة جهازك المكتشفة',
    ur: 'آپ کے آلے کی زبان',
    fa: 'زبان شناسایی‌شده دستگاه شما',
    hi: 'आपके डिवाइस की भाषा',
    sw: 'Lugha iliyotambuliwa kwenye kifaa',
    so: 'Luqadda qalabkaaga la ogaaday',
    tr: 'Cihazınızda algılanan dil'
  }
  return map[suggestedCode.value] || 'Suggested'
})
</script>
