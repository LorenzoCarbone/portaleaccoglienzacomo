<template>
  <nav
    data-tour="bottom-nav"
    class="md:hidden fixed bottom-0 inset-x-0 z-40 bg-brand-900 text-white border-t-2 border-emerald-400/80 shadow-[0_-10px_30px_-5px_rgba(15,23,42,0.4)] pb-[env(safe-area-inset-bottom)]"
    aria-label="Navigazione principale"
  >
    <div class="grid gap-1.5 px-2 py-2" :class="user ? 'grid-cols-4' : 'grid-cols-3'">
      <button
        type="button"
        @click="$emit('update:activeTab', 'services')"
        class="flex flex-col items-center justify-center gap-1 py-2 px-1 rounded-2xl transition active:scale-95 cursor-pointer min-w-0"
        :class="activeTab === 'services'
          ? 'bg-emerald-500 text-white shadow-md shadow-emerald-950/30 ring-1 ring-emerald-300/60'
          : 'text-brand-100/85 hover:text-white hover:bg-brand-800/80'"
      >
        <i class="fa-solid fa-layer-group text-lg leading-none"></i>
        <span class="text-[11px] font-bold leading-tight truncate max-w-full px-1">
          {{ t('tab_services') }}
        </span>
      </button>

      <button
        type="button"
        @click="$emit('update:activeTab', 'news')"
        class="relative flex flex-col items-center justify-center gap-1 py-2 px-1 rounded-2xl transition active:scale-95 cursor-pointer min-w-0"
        :class="activeTab === 'news'
          ? 'bg-amber-500 text-white shadow-md shadow-amber-950/30 ring-1 ring-amber-200/60'
          : 'text-brand-100/85 hover:text-white hover:bg-brand-800/80'"
      >
        <div class="relative inline-flex items-center justify-center">
          <i class="fa-solid fa-bell text-lg leading-none"></i>
          <span
            v-if="hasUnreadNews"
            class="absolute -top-0.5 -right-1.5 w-2.5 h-2.5 rounded-full bg-warm-400 ring-2 ring-brand-900 animate-pulse"
          ></span>
        </div>
        <span class="text-[11px] font-bold leading-tight truncate max-w-full px-1">
          {{ t('tab_news') }}
        </span>
      </button>

      <button
        type="button"
        @click="$emit('update:activeTab', 'emergency')"
        class="flex flex-col items-center justify-center gap-1 py-2 px-1 rounded-2xl transition active:scale-95 cursor-pointer min-w-0"
        :class="activeTab === 'emergency'
          ? 'bg-red-600 text-white shadow-md shadow-red-950/30 ring-1 ring-red-300/60'
          : 'text-brand-100/85 hover:text-white hover:bg-brand-800/80'"
      >
        <i class="fa-solid fa-triangle-exclamation text-lg leading-none" :class="activeTab === 'emergency' ? 'text-white' : 'text-warm-400'"></i>
        <span class="text-[11px] font-bold leading-tight truncate max-w-full px-1">
          {{ t('tab_emergency') }}
        </span>
      </button>

      <button
        v-if="user"
        type="button"
        @click="$emit('update:activeTab', 'admin_dashboard')"
        class="flex flex-col items-center justify-center gap-1 py-2 px-1 rounded-2xl transition active:scale-95 cursor-pointer min-w-0"
        :class="activeTab === 'admin_dashboard'
          ? 'bg-emerald-600 text-white shadow-md ring-1 ring-emerald-300/60'
          : 'text-brand-100/85 hover:text-white hover:bg-brand-800/80'"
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
