<template>
  <header class="bg-white text-slate-800 sticky top-0 z-50 border-b-[3px] border-brand-700 md:border-b-0 shadow-[0_4px_20px_-4px_rgba(18,77,53,0.12)] md:shadow-md rounded-b-2xl md:rounded-b-none">
    <div class="max-w-[1600px] w-full mx-auto px-3 sm:px-5 lg:px-8 py-2 md:py-3 flex items-center justify-between gap-2 sm:gap-4">
      <!-- Logo e Titolo Proporzionato -->
      <div class="flex items-center gap-3 min-w-0" :class="{'space-x-reverse': isRTL}">
        <img
          v-if="!logoLoadError"
          src="https://www.vicinidistrada.it/wp-content/uploads/ViciniDiStrada_Rett.jpg"
          alt="Vicini di Strada"
          class="h-10 sm:h-12 w-auto max-w-[62px] sm:max-w-[76px] object-contain shrink-0 mix-blend-multiply"
          @error="logoLoadError = true"
        >
        <div
          v-else
          class="w-10 h-10 sm:w-11 sm:h-11 rounded-xl bg-brand-900 flex items-center justify-center font-bold text-lg sm:text-xl text-emerald-300 shrink-0 shadow-sm"
        >
          <i class="fa-solid fa-hands-holding-circle"></i>
        </div>
        <div class="hidden sm:flex min-w-0 flex-col justify-center border-l border-brand-200/80 pl-3.5 rtl:border-l-0 rtl:border-r rtl:pl-0 rtl:pr-3.5">
          <h1 class="font-extrabold sm:text-lg md:text-xl leading-tight tracking-wide text-brand-900">
            VICINI DI STRADA
          </h1>
          <p class="text-[11px] text-slate-500 font-medium truncate leading-tight mt-0.5">
            {{ t('header_subtitle') }}
          </p>
        </div>
      </div>

      <!-- Azioni Header -->
      <div class="flex items-center gap-1.5 sm:gap-2.5 shrink-0">
        <!-- Tasto App (Nascosto se aperta dentro l'app standalone) -->
        <template v-if="!isInstalled">
          <!-- Se l'utente ha già scaricato l'app -->
          <button
            v-if="hasDownloaded"
            @click="$emit('download-click')"
            class="flex items-center gap-1.5 h-10 px-2.5 sm:px-3.5 rounded-2xl text-xs sm:text-sm font-semibold transition active:scale-95 border cursor-pointer bg-emerald-50 hover:bg-emerald-100 text-emerald-700 border-emerald-200/80 shrink-0"
            :title="isMobileDevice ? 'L\'applicazione è già presente sullo smartphone' : 'L\'applicazione è già installata su questo computer'"
          >
            <i class="fa-solid fa-circle-check text-emerald-600 text-sm sm:text-base"></i>
            <span class="hidden sm:inline">{{ t('app_btn_installed') }}</span>
            <span class="sm:hidden">App</span>
          </button>

          <!-- Se l'app non è ancora stata scaricata -->
          <button
            v-else
            @click="$emit('download-click')"
            class="flex items-center gap-1.5 h-10 px-3 sm:px-4 rounded-2xl text-xs sm:text-sm font-bold transition active:scale-95 cursor-pointer bg-brand-600 hover:bg-brand-700 text-white shadow-sm shadow-brand-600/20 shrink-0"
            :title="isMobileDevice ? 'Scarica subito l\'app sul tuo telefono' : 'Installa l\'applicazione sul tuo computer'"
          >
            <i class="fa-solid fa-download text-xs sm:text-sm"></i>
            <span>{{ isMobileDevice ? t('app_btn_download') : t('app_btn_install_pc') }}</span>
          </button>
        </template>

        <!-- Gruppo Strumenti Compatto a Pillola (Guida + Opzioni + Operatori) -->
        <div class="flex items-center gap-0.5 p-1 rounded-2xl bg-brand-50/80 border border-brand-200/70 shrink-0">
          <button
            type="button"
            @click="$emit('open-tour')"
            class="flex items-center justify-center gap-1.5 w-8 h-8 sm:w-auto sm:px-2.5 sm:h-8 rounded-xl text-brand-800 hover:bg-white hover:shadow-2xs transition cursor-pointer active:scale-95"
            :title="t('tour_btn_label')"
          >
            <i class="fa-solid fa-circle-question text-sm sm:text-base text-brand-700"></i>
            <span class="hidden lg:inline text-xs font-bold">{{ t('tour_btn_label') }}</span>
          </button>

          <button
            data-tour="options-btn"
            type="button"
            @click="$emit('open-options')"
            class="flex items-center justify-center gap-1.5 h-8 px-2 sm:px-2.5 rounded-xl text-brand-800 hover:bg-white hover:shadow-2xs transition cursor-pointer active:scale-95"
            :title="t('a11y_btn_label')"
          >
            <i class="fa-solid fa-sliders text-sm sm:text-base text-brand-700"></i>
            <span class="hidden xs:inline text-xs font-bold">{{ t('a11y_btn_label') }}</span>
          </button>

          <button
            @click="$emit('open-admin')"
            class="flex items-center justify-center w-8 h-8 rounded-xl transition cursor-pointer active:scale-95"
            :class="user ? 'bg-emerald-600 text-white shadow-xs' : 'text-slate-600 hover:bg-white hover:text-brand-800 hover:shadow-2xs'"
            :title="user ? 'Area Operatori (Accesso Effettuato)' : 'Accesso Area Operatori'"
          >
            <i class="fa-solid text-sm transition-transform" :class="user ? 'fa-user-shield' : 'fa-lock'"></i>
          </button>
        </div>

        <!-- Selettore Lingua -->
        <div class="relative shrink-0" data-tour="lang-btn">
          <button
            @click="showLangMenu = !showLangMenu"
            class="flex items-center gap-1.5 sm:gap-2 h-10 bg-white hover:bg-brand-50/70 px-2.5 sm:px-3 rounded-2xl text-xs sm:text-sm font-bold text-slate-800 transition border border-brand-200 shadow-2xs cursor-pointer active:scale-95"
          >
            <NotoEmoji :emoji="currentLang.flag" class="text-lg sm:text-xl" />
            <span class="hidden sm:inline">{{ currentLang.name }}</span>
            <i class="fa-solid fa-chevron-down text-[10px] sm:text-xs text-brand-700 opacity-80 transition-transform duration-200" :class="{'rotate-180': showLangMenu}"></i>
          </button>

          <div
            v-if="showLangMenu"
            class="absolute mt-2 w-56 max-w-[calc(100vw-2rem)] bg-white rounded-2xl shadow-2xl border border-slate-100 py-2 z-50 max-h-80 overflow-y-auto no-scrollbar text-slate-800 origin-top-right right-0 rtl:left-0 rtl:right-auto rtl:origin-top-left"
          >
            <div class="px-3 py-1 text-xs font-semibold text-slate-400 uppercase tracking-wider">{{ t('select_language_label') }}</div>
            <button
              v-for="(lang, code) in languages"
              :key="code"
              @click="handleSelectLanguage(code)"
              class="w-full px-4 py-2.5 text-left flex items-center justify-between hover:bg-brand-50 transition"
              :class="{'bg-brand-50/60 font-semibold text-brand-700': currentLangCode === code, 'flex-row-reverse': isRTL}"
            >
              <div class="flex items-center gap-3">
                <NotoEmoji :emoji="lang.flag" class="text-xl" />
                <span class="text-sm">{{ lang.name }}</span>
              </div>
              <span class="text-xs text-slate-400 font-light">{{ code.toUpperCase() }}</span>
            </button>
          </div>
        </div>
      </div>
    </div>

    <!-- Tab navigation (solo desktop/tablet: su mobile sta nella barra fissa in basso) -->
    <nav data-tour="desktop-nav" aria-label="Navigazione principale" class="hidden md:block bg-gradient-to-r from-brand-900 via-brand-800 to-brand-900 text-white border-t border-brand-700/60 w-full">
      <div class="max-w-[1600px] w-full mx-auto flex items-center justify-center px-4 lg:px-8 py-2 gap-2.5 lg:gap-3 overflow-x-auto no-scrollbar">
        <button
          @click="$emit('update:activeTab', 'services')"
          class="min-w-[170px] lg:min-w-[200px] py-2 px-5 rounded-xl font-bold text-sm flex items-center justify-center gap-2.5 whitespace-nowrap transition-all duration-150 cursor-pointer active:scale-[0.98]"
          :class="activeTab === 'services' ? 'bg-white text-brand-900 shadow-sm' : 'text-emerald-50/90 hover:bg-white/15 hover:text-white'"
        >
          <i class="fa-solid fa-layer-group"></i>
          <span>{{ t('tab_services') }}</span>
        </button>

        <button
          @click="$emit('update:activeTab', 'news')"
          class="min-w-[170px] lg:min-w-[200px] py-2 px-5 rounded-xl font-bold text-sm flex items-center justify-center whitespace-nowrap transition-all duration-150 cursor-pointer active:scale-[0.98]"
          :class="activeTab === 'news' ? 'bg-amber-400 text-slate-950 shadow-sm' : 'text-emerald-50/90 hover:bg-white/15 hover:text-amber-200'"
        >
          <div class="flex items-start">
            <div class="flex items-center gap-2.5">
              <i class="fa-solid fa-bell"></i>
              <span>{{ t('tab_news') }}</span>
            </div>
            <span v-if="hasUnreadNews" class="w-2 h-2 rounded-full bg-warm-500 animate-pulse ms-1.5 mt-0.5"></span>
          </div>
        </button>

        <button
          @click="$emit('update:activeTab', 'emergency')"
          class="min-w-[170px] lg:min-w-[200px] py-2 px-5 rounded-xl font-bold text-sm flex items-center justify-center gap-2.5 whitespace-nowrap transition-all duration-150 cursor-pointer active:scale-[0.98]"
          :class="activeTab === 'emergency' ? 'bg-red-600 text-white shadow-sm ring-1 ring-red-400/60' : 'text-emerald-50/90 hover:bg-red-500/25 hover:text-red-100'"
        >
          <i class="fa-solid fa-triangle-exclamation" :class="activeTab === 'emergency' ? 'text-white' : 'text-amber-300'"></i>
          <span>{{ t('tab_emergency') }}</span>
        </button>

        <button
          v-if="user"
          @click="$emit('update:activeTab', 'admin_dashboard')"
          class="min-w-[150px] py-2 px-5 rounded-xl font-bold text-sm flex items-center justify-center gap-2.5 whitespace-nowrap transition-all duration-150 cursor-pointer active:scale-[0.98]"
          :class="activeTab === 'admin_dashboard' ? 'bg-emerald-400 text-slate-950 shadow-sm' : 'bg-white/10 text-emerald-100 hover:bg-white/20'"
        >
          <i class="fa-solid fa-list-check"></i>
          <span>Gestione</span>
        </button>
      </div>
    </nav>
  </header>

  <!-- Backdrop for language menu -->
  <div v-if="showLangMenu" @click="showLangMenu = false" class="fixed inset-0 z-40 bg-black/10 backdrop-blur-[1px]"></div>
</template>

<script setup>
import { ref } from 'vue'
import NotoEmoji from '../common/NotoEmoji.vue'

const props = defineProps({
  user: Object,
  activeTab: String,
  currentLang: Object,
  currentLangCode: String,
  languages: Object,
  isRTL: Boolean,
  hasUnreadNews: Boolean,
  isInstalled: Boolean,
  hasDownloaded: Boolean,
  isMobileDevice: {
    type: Boolean,
    default: true
  },
  t: Function
})

const emit = defineEmits(['open-admin', 'open-app-modal', 'download-click', 'select-language', 'update:activeTab', 'open-tour', 'open-options'])

const showLangMenu = ref(false)
const logoLoadError = ref(false)

const handleSelectLanguage = (code) => {
  emit('select-language', code)
  showLangMenu.value = false
}
</script>
