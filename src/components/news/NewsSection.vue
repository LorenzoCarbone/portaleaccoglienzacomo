<template>
  <main class="px-3.5 py-4 sm:p-6 space-y-4 sm:space-y-6 animate-fadeIn max-w-4xl mx-auto">
    <!-- Hero Sezione Notizie -->
    <div class="bg-gradient-to-r from-amber-500 to-warm-600 rounded-2xl sm:rounded-3xl p-5 sm:p-7 text-white shadow-md">
      <div class="flex items-center gap-2.5 sm:gap-3 mb-1.5">
        <span class="text-2xl sm:text-3xl leading-none"><NotoEmoji emoji="📢" /></span>
        <h2 class="text-xl sm:text-3xl font-bold leading-tight">{{ t('news_page_title') }}</h2>
      </div>
      <p class="text-white/90 text-xs sm:text-base leading-relaxed max-w-xl">{{ t('news_page_sub') }}</p>
    </div>

    <!-- Stato Caricamento -->
    <div v-if="isLoading" class="text-center py-14">
      <i class="fa-solid fa-circle-notch fa-spin text-4xl text-amber-500 mb-3 inline-block"></i>
      <p class="text-sm text-slate-500 font-medium">{{ t('news_loading') }}</p>
    </div>

    <!-- Stato Vuoto -->
    <div v-else-if="newsList.length === 0" class="text-center py-14 bg-white rounded-2xl sm:rounded-3xl border border-slate-200 p-6 shadow-sm">
      <span class="text-5xl block mb-3"><NotoEmoji emoji="📭" /></span>
      <h4 class="font-bold text-slate-700 text-base sm:text-lg mb-1">{{ t('news_empty_title') }}</h4>
      <p class="text-xs sm:text-sm text-slate-500 max-w-sm mx-auto leading-relaxed">{{ t('news_empty_sub') }}</p>
    </div>

    <!-- Lista Schede Avvisi (Mobile-first ordinata) -->
    <div v-else class="space-y-3.5 sm:space-y-4">
      <article
        v-for="news in newsList"
        :key="news.id"
        class="bg-white rounded-2xl sm:rounded-3xl border card-shadow overflow-hidden transition"
        :class="getCardBorderClass(news.type)"
      >
        <!-- Barra superiore colorata per riconoscimento immediato della tipologia -->
        <div class="h-1.5 w-full" :class="getTopBarClass(news.type)"></div>

        <div class="p-4 sm:p-6">
          <!-- Riga 1: Tipologia compatta a sinistra + Data/ora a destra (sempre allineate) -->
          <div class="flex items-center justify-between gap-2 mb-3">
            <span
              class="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] sm:text-xs font-bold border shrink-0"
              :class="getTypeBadgeClass(news.type)"
            >
              <i :class="getNewsTypeStyle(news.type).icon" class="text-[11px]"></i>
              <span>{{ getTypeLabel(news.type) }}</span>
            </span>

            <time class="text-[11px] sm:text-xs text-slate-400 font-medium inline-flex items-center gap-1 shrink-0">
              <i class="fa-regular fa-clock text-[10px]"></i>
              <span>{{ formatNewsDate(news.created_at) }}</span>
            </time>
          </div>

          <!-- Riga 2: Titolo -->
          <h3 class="font-bold text-slate-900 text-base sm:text-lg leading-snug mb-2 break-words">
            {{ translateField(news, 'title') }}
          </h3>

          <!-- Riga 3: Corpo del messaggio -->
          <p class="text-sm text-slate-600 leading-relaxed whitespace-pre-wrap break-words">
            {{ translateField(news, 'content') }}
          </p>

          <!-- Riga 4: Scheda servizio collegata (unica, pulita e facile da toccare su mobile) -->
          <button
            v-if="news.related_service_id"
            type="button"
            @click="$emit('go-to-service', news.related_service_id)"
            class="w-full mt-4 p-3 rounded-xl sm:rounded-2xl bg-slate-50 hover:bg-brand-50/70 border border-slate-200/80 hover:border-brand-200 transition flex items-center justify-between gap-3 text-left group active:scale-[0.99] cursor-pointer"
          >
            <div class="flex items-center gap-2.5 min-w-0 flex-1">
              <div class="w-8 h-8 sm:w-9 sm:h-9 rounded-lg sm:rounded-xl bg-white border border-slate-200 text-brand-600 flex items-center justify-center shrink-0 shadow-xs">
                <i class="fa-solid fa-location-dot text-xs sm:text-sm"></i>
              </div>
              <div class="min-w-0 flex-1">
                <span class="text-[10px] uppercase tracking-wider font-bold text-slate-400 block leading-none mb-1">
                  {{ t('related_service') }}
                </span>
                <span class="text-xs sm:text-sm font-bold text-slate-800 group-hover:text-brand-800 block leading-tight line-clamp-2">
                  {{ getServiceName(news.related_service_id) }}
                </span>
              </div>
            </div>

            <span class="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg sm:rounded-xl bg-white border border-slate-200 group-hover:border-brand-300 group-hover:bg-brand-600 group-hover:text-white text-brand-700 text-[11px] sm:text-xs font-bold shrink-0 transition shadow-xs">
              <span class="hidden sm:inline">{{ t('go_to_card') }}</span>
              <i class="fa-solid fa-arrow-right text-[10px]" :class="{'rtl-flip': isRTL}"></i>
            </span>
          </button>
        </div>
      </article>
    </div>
  </main>
</template>

<script setup>
import NotoEmoji from '../common/NotoEmoji.vue'

const props = defineProps({
  newsList: Array,
  isLoading: Boolean,
  isRTL: Boolean,
  t: Function,
  translateField: Function,
  formatNewsDate: Function,
  getNewsTypeStyle: Function,
  getServiceName: Function
})

defineEmits(['go-to-service'])

const isEmergency = (type) => type === 'emergency'
const isUpdate = (type) => type === 'service_update' || type === 'change'

const getTopBarClass = (type) => {
  if (isEmergency(type)) return 'bg-red-500'
  if (isUpdate(type)) return 'bg-amber-500'
  return 'bg-blue-500'
}

const getCardBorderClass = (type) => {
  if (isEmergency(type)) return 'border-red-200 ring-1 ring-red-100/80'
  if (isUpdate(type)) return 'border-amber-200 ring-1 ring-amber-100/80'
  return 'border-slate-200'
}

const getTypeBadgeClass = (type) => {
  if (isEmergency(type)) return 'bg-red-50 text-red-700 border-red-200'
  if (isUpdate(type)) return 'bg-amber-50 text-amber-800 border-amber-200'
  return 'bg-blue-50 text-blue-700 border-blue-200'
}

const getTypeLabel = (type) => {
  if (isEmergency(type)) return props.t('type_emergency')
  if (isUpdate(type)) return props.t('type_update')
  return props.t('type_general')
}

</script>
