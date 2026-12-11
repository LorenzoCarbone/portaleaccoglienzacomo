<template>
  <header class="bg-white text-slate-800 shadow-md shadow-slate-900/10 sticky top-0 z-50 border-b-[3px] md:border-b-0 border-brand-700">
    <div class="max-w-[1600px] w-full mx-auto px-3 sm:px-5 lg:px-8 py-2.5 sm:py-3 flex items-center justify-between gap-2 sm:gap-3">
      <!-- Logo e Titolo Proporzionato -->
      <div class="flex items-center gap-2.5 sm:gap-3.5 min-w-0" :class="{'space-x-reverse': isRTL}">
        <img
          v-if="!logoLoadError"
          src="https://www.vicinidistrada.it/wp-content/uploads/ViciniDiStrada_Rett.jpg"
          alt="Vicini di Strada"
          class="h-10 sm:h-12 w-auto max-w-[60px] sm:max-w-[74px] object-contain shrink-0"
          @error="logoLoadError = true"
        >
        <div
          v-else
          class="w-10 h-10 sm:w-11 sm:h-11 rounded-xl bg-brand-900 flex items-center justify-center font-bold text-lg sm:text-xl text-emerald-300 shrink-0 shadow-sm"
        >
          <i class="fa-solid fa-hands-holding-circle"></i>
        </div>
        <div class="hidden sm:flex min-w-0 flex-col justify-center">
          <h1 class="font-extrabold sm:text-xl md:text-2xl leading-[1.15] tracking-wide text-brand-900">
            VICINI DI STRADA
          </h1>
          <p class="text-xs text-slate-500 font-medium truncate leading-tight mt-0.5">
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
            class="flex items-center gap-1.5 h-10 sm:h-11 px-3 sm:px-3.5 rounded-xl text-xs sm:text-sm font-semibold transition active:scale-95 border cursor-pointer bg-emerald-50 hover:bg-emerald-100 text-emerald-700 border-emerald-200 shrink-0"
            :title="isMobileDevice ? 'L\'applicazione è già presente sullo smartphone' : 'L\'applicazione è già installata su questo computer'"
          >
            <i class="fa-solid fa-circle-check text-emerald-600 text-base"></i>
            <span class="hidden sm:inline">{{ t('app_btn_installed') }}</span>
            <span class="sm:hidden">App</span>
          </button>

          <!-- Se l'app non è ancora stata scaricata -->
          <button
            v-else
            @click="$emit('download-click')"
            class="flex items-center gap-1.5 h-10 sm:h-11 px-3 sm:px-4 rounded-xl text-xs sm:text-sm font-bold transition active:scale-95 border cursor-pointer bg-emerald-600 hover:bg-emerald-700 text-white border-emerald-500 shadow-sm shrink-0"
            :title="isMobileDevice ? 'Scarica subito l\'app sul tuo telefono' : 'Installa l\'applicazione sul tuo computer'"
          >
            <i class="fa-solid fa-download text-sm"></i>
            <span>{{ isMobileDevice ? t('app_btn_download') : t('app_btn_install_pc') }}</span>
          </button>
        </template>

        <!-- Tasto Guida / Tour -->
        <button
          type="button"
          @click="$emit('open-tour')"
          class="flex items-center justify-center gap-1.5 w-10 h-10 sm:w-auto sm:px-3 sm:h-11 bg-slate-100 hover:bg-slate-200 rounded-xl text-slate-700 transition border border-slate-200/90 shrink-0 cursor-pointer active:scale-95"
          :title="t('tour_btn_label')"
        >
          <i class="fa-solid fa-circle-question text-base text-brand-700"></i>
          <span class="hidden lg:inline text-sm font-semibold">{{ t('tour_btn_label') }}</span>
        </button>

        <!-- Tasto Opzioni & Accessibilità -->
        <button
          type="button"
          @click="$emit('open-options')"
          class="flex items-center justify-center gap-1.5 h-10 sm:h-11 px-2.5 sm:px-3.5 bg-slate-100 hover:bg-slate-200 rounded-xl text-slate-700 transition border border-slate-200/90 shrink-0 cursor-pointer active:scale-95"
          :title="t('a11y_btn_label')"
        >
          <i class="fa-solid fa-sliders text-base text-brand-700"></i>
          <span class="hidden xs:inline text-xs sm:text-sm font-semibold">{{ t('a11y_btn_label') }}</span>
        </button>

        <!-- Tasto Area Operatori -->
        <button
          @click="$emit('open-admin')"
          class="flex items-center justify-center w-10 h-10 sm:w-11 sm:h-11 rounded-xl transition border shrink-0 cursor-pointer"
          :class="user ? 'bg-emerald-600 hover:bg-emerald-700 text-white border-emerald-500 shadow-sm' : 'bg-slate-100 hover:bg-slate-200 text-slate-700 border-slate-200/90'"
          :title="user ? 'Area Operatori (Accesso Effettuato)' : 'Accesso Area Operatori'"
        >
          <i class="fa-solid text-base transition-transform active:scale-95" :class="user ? 'fa-user-shield' : 'fa-lock text-slate-600'"></i>
        </button>

        <!-- Selettore Lingua -->
        <div class="relative shrink-0" data-tour="lang-btn">
          <button
            @click="showLangMenu = !showLangMenu"
            class="flex items-center gap-1.5 sm:gap-2 h-10 sm:h-11 bg-slate-100 hover:bg-slate-200 px-2.5 sm:px-3.5 rounded-xl text-xs sm:text-sm font-semibold text-slate-800 transition border border-slate-200/90 cursor-pointer"
          >
            <NotoEmoji :emoji="currentLang.flag" class="text-xl sm:text-2xl" />
            <span class="hidden sm:inline">{{ currentLang.name }}</span>
            <i class="fa-solid fa-chevron-down text-[11px] sm:text-xs opacity-70 transition-transform duration-200" :class="{'rotate-180': showLangMenu}"></i>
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
    <div data-tour="desktop-nav" class="hidden md:block bg-brand-900 text-white w-full">
      <div class="max-w-[1600px] w-full mx-auto flex px-2 sm:px-4 lg:px-8 pt-2 gap-1 overflow-x-auto no-scrollbar">
        <button
          @click="$emit('update:activeTab', 'services')"
          class="flex-1 py-2.5 px-3 rounded-t-xl font-medium text-xs sm:text-sm flex items-center justify-center gap-2 whitespace-nowrap transition"
          :class="activeTab === 'services' ? 'bg-slate-50 text-brand-900 font-bold shadow' : 'text-brand-100 hover:bg-brand-800'"
        >
          <i class="fa-solid fa-layer-group"></i>
          <span>{{ t('tab_services') }}</span>
        </button>

        <button
          @click="$emit('update:activeTab', 'news')"
          class="flex-1 py-2.5 px-3 rounded-t-xl font-medium text-xs sm:text-sm flex items-center justify-center whitespace-nowrap transition"
          :class="activeTab === 'news' ? 'bg-slate-50 text-brand-900 font-bold shadow' : 'text-brand-100 hover:bg-brand-800'"
        >
          <div class="flex items-start">
            <div class="flex items-center gap-2">
              <i class="fa-solid fa-bell"></i>
              <span>{{ t('tab_news') }}</span>
            </div>
            <span v-if="hasUnreadNews" class="w-2 h-2 rounded-full bg-warm-500 animate-pulse ms-1.5 mt-0.5"></span>
          </div>
        </button>

        <button
          @click="$emit('update:activeTab', 'emergency')"
          class="flex-1 py-2.5 px-3 rounded-t-xl font-medium text-xs sm:text-sm flex items-center justify-center gap-2 whitespace-nowrap transition"
          :class="activeTab === 'emergency' ? 'bg-slate-50 text-brand-900 font-bold shadow' : 'text-brand-100 hover:bg-brand-800'"
        >
          <i class="fa-solid fa-triangle-exclamation text-warm-500"></i>
          <span>{{ t('tab_emergency') }}</span>
        </button>

        <button
          v-if="user"
          @click="$emit('update:activeTab', 'admin_dashboard')"
          class="flex-1 py-2.5 px-3 rounded-t-xl font-medium text-xs sm:text-sm flex items-center justify-center gap-2 whitespace-nowrap transition bg-emerald-600/30 text-emerald-200 hover:bg-emerald-600/50"
          :class="activeTab === 'admin_dashboard' ? '!bg-emerald-600 !text-white font-bold shadow' : ''"
        >
          <i class="fa-solid fa-list-check"></i>
          <span class="hidden md:inline">Gestione</span>
        </button>
      </div>
    </div>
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
