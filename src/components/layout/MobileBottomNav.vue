<template>
  <nav
    class="md:hidden fixed bottom-0 inset-x-0 z-40 bg-white/95 backdrop-blur-md border-t border-slate-200/90 shadow-[0_-6px_24px_-6px_rgba(15,23,42,0.12)] pb-[env(safe-area-inset-bottom)]"
    aria-label="Navigazione principale"
  >
    <div class="grid gap-1 px-2 py-1.5" :class="user ? 'grid-cols-4' : 'grid-cols-3'">
      <button
        type="button"
        @click="$emit('update:activeTab', 'services')"
        class="flex flex-col items-center justify-center gap-0.5 py-1.5 px-1 rounded-2xl transition active:scale-95 cursor-pointer min-w-0"
        :class="activeTab === 'services' ? 'bg-brand-50 text-brand-700' : 'text-slate-500 hover:text-slate-700'"
      >
        <i class="fa-solid fa-layer-group text-lg leading-none"></i>
        <span class="text-[11px] font-bold leading-tight truncate max-w-full px-1">
          {{ t('tab_services') }}
        </span>
      </button>

      <button
        type="button"
        @click="$emit('update:activeTab', 'news')"
        class="relative flex flex-col items-center justify-center gap-0.5 py-1.5 px-1 rounded-2xl transition active:scale-95 cursor-pointer min-w-0"
        :class="activeTab === 'news' ? 'bg-amber-50 text-amber-700' : 'text-slate-500 hover:text-slate-700'"
      >
        <div class="relative inline-flex items-center justify-center">
          <i class="fa-solid fa-bell text-lg leading-none"></i>
          <span
            v-if="hasUnreadNews"
            class="absolute -top-0.5 -right-1.5 w-2.5 h-2.5 rounded-full bg-warm-500 ring-2 ring-white animate-pulse"
          ></span>
        </div>
        <span class="text-[11px] font-bold leading-tight truncate max-w-full px-1">
          {{ t('tab_news') }}
        </span>
      </button>

      <button
        type="button"
        @click="$emit('update:activeTab', 'emergency')"
        class="flex flex-col items-center justify-center gap-0.5 py-1.5 px-1 rounded-2xl transition active:scale-95 cursor-pointer min-w-0"
        :class="activeTab === 'emergency' ? 'bg-red-50 text-red-700' : 'text-slate-500 hover:text-slate-700'"
      >
        <i class="fa-solid fa-triangle-exclamation text-lg leading-none" :class="activeTab === 'emergency' ? 'text-red-600' : 'text-warm-500'"></i>
        <span class="text-[11px] font-bold leading-tight truncate max-w-full px-1">
          {{ t('tab_emergency') }}
        </span>
      </button>

      <button
        v-if="user"
        type="button"
        @click="$emit('update:activeTab', 'admin_dashboard')"
        class="flex flex-col items-center justify-center gap-0.5 py-1.5 px-1 rounded-2xl transition active:scale-95 cursor-pointer min-w-0"
        :class="activeTab === 'admin_dashboard' ? 'bg-emerald-50 text-emerald-700' : 'text-slate-500 hover:text-slate-700'"
      >
        <i class="fa-solid fa-list-check text-lg leading-none"></i>
        <span class="text-[11px] font-bold leading-tight truncate max-w-full px-1">
          Gestione
        </span>
      </button>
    </div>
  </nav>
</template>

<script setup>
defineProps({
  activeTab: String,
  hasUnreadNews: Boolean,
  user: Object,
  t: Function
})

defineEmits(['update:activeTab'])
</script>
