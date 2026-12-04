<template>
  <div
    v-if="news"
    @click.self="$emit('close')"
    class="fixed inset-0 z-[55] bg-slate-900/75 backdrop-blur-sm flex items-end sm:items-center justify-center p-0 sm:p-4 animate-fadeIn"
  >
    <div
      class="bg-white w-full max-w-lg rounded-t-3xl sm:rounded-3xl overflow-hidden shadow-2xl border-2 border-red-500/80 text-slate-800"
      :class="{'text-right': isRTL}"
    >
      <!-- Barra superiore rossa di emergenza -->
      <div class="bg-gradient-to-r from-red-600 to-rose-600 px-5 py-4 text-white flex items-center justify-between gap-3">
        <div class="flex items-center gap-3 min-w-0">
          <div class="w-10 h-10 rounded-xl bg-white/20 flex items-center justify-center text-xl shrink-0">
            <i class="fa-solid fa-triangle-exclamation animate-pulse"></i>
          </div>
          <div class="min-w-0">
            <span class="text-[11px] uppercase tracking-wider font-extrabold text-red-100 block">
              {{ t('type_emergency') }}
            </span>
            <span class="text-xs text-white/90 font-medium flex items-center gap-1">
              <i class="fa-regular fa-clock text-[10px]"></i>
              <span>{{ formatNewsDate(news.created_at) }}</span>
            </span>
          </div>
        </div>
        <button
          type="button"
          @click="$emit('close')"
          class="w-8 h-8 rounded-full bg-white/20 hover:bg-white/30 text-white flex items-center justify-center transition cursor-pointer shrink-0"
          :title="t('close')"
        >
          <i class="fa-solid fa-xmark"></i>
        </button>
      </div>

      <!-- Contenuto cliccabile per aprire la notizia completa -->
      <div
        @click="$emit('open-news', news)"
        class="p-5 sm:p-6 space-y-4 cursor-pointer hover:bg-red-50/30 transition"
      >
        <div class="space-y-2">
          <h3 class="text-lg sm:text-xl font-extrabold text-slate-900 leading-snug">
            {{ translateField(news, 'title') }}
          </h3>
          <p class="text-sm text-slate-600 leading-relaxed line-clamp-4 whitespace-pre-line">
            {{ translateField(news, 'content') }}
          </p>
        </div>

        <div
          v-if="news.related_service_id"
          class="inline-flex items-center gap-2 px-3 py-1.5 rounded-xl bg-slate-100 border border-slate-200 text-xs font-bold text-slate-700"
        >
          <i class="fa-solid fa-building text-brand-600"></i>
          <span>{{ getServiceName(news.related_service_id) }}</span>
        </div>
      </div>

      <!-- Azioni -->
      <div class="px-5 sm:px-6 pb-5 sm:pb-6 pt-1 flex flex-col sm:flex-row gap-2.5">
        <button
          type="button"
          @click="$emit('open-news', news)"
          class="flex-1 bg-red-600 hover:bg-red-700 text-white font-bold py-3.5 px-4 rounded-2xl text-sm flex items-center justify-center gap-2 shadow-lg shadow-red-600/25 active:scale-95 transition cursor-pointer"
        >
          <span>{{ t('emergency_modal_btn') }}</span>
          <i class="fa-solid fa-arrow-right text-xs" :class="{'rtl-flip': isRTL}"></i>
        </button>
        <button
          type="button"
          @click="$emit('close')"
          class="py-3 px-4 rounded-2xl bg-slate-100 hover:bg-slate-200 text-slate-600 font-bold text-xs sm:text-sm transition cursor-pointer"
        >
          {{ t('close') }}
        </button>
      </div>
    </div>
  </div>
</template>

<script setup>
defineProps({
  news: Object,
  isRTL: Boolean,
  t: Function,
  translateField: Function,
  formatNewsDate: Function,
  getServiceName: Function
})

defineEmits(['close', 'open-news'])
</script>
