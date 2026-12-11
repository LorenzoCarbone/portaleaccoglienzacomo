<template>
  <div :dir="isRTL ? 'rtl' : 'ltr'" class="pb-28 md:pb-24 w-full bg-slate-50 text-slate-800 min-h-screen">
    <!-- Header Globale -->
    <AppHeader
      :user="user"
      :active-tab="activeTab"
      :current-lang="currentLang"
      :current-lang-code="currentLangCode"
      :languages="languages"
      :is-r-t-l="isRTL"
      :has-unread-news="hasUnreadNews"
      :is-installed="isInstalled"
      :has-downloaded="hasDownloaded"
      :is-mobile-device="isMobileDevice"
      :t="t"
      @open-admin="openAdminModal = true"
      @open-tour="showTourModal = true"
      @open-options="showOptionsModal = true"
      @open-app-modal="handleDownloadClick"
      @download-click="handleDownloadClick"
      @select-language="selectLanguage"
      @update:active-tab="handleTabChange"
    />

    <!-- Tab 1: Esplora Servizi -->
    <main v-if="activeTab === 'services'" class="max-w-[1600px] w-full mx-auto px-2.5 sm:px-4 lg:px-8 py-3 sm:py-6 space-y-4 sm:space-y-6 animate-fadeIn">
      <!-- Search & Banner -->
      <SearchBar
        data-tour="search-area"
        v-model="searchQuery"
        :suggestions="searchSuggestions"
        :is-r-t-l="isRTL"
        :t="t"
        @select-suggestion="searchQuery = $event"
      />

      <!-- Banner Compatto & Evidente Condivisione Sito / App -->
      <div data-tour="share-banner" class="bg-gradient-to-r from-emerald-50 via-white to-teal-50 border border-emerald-200/90 rounded-2xl px-3.5 py-3 sm:px-5 sm:py-3 shadow-sm flex flex-col sm:flex-row sm:items-center justify-between gap-2.5 sm:gap-4">
        <div class="flex items-center gap-2.5 sm:gap-3 min-w-0">
          <div class="w-8 h-8 sm:w-9 sm:h-9 rounded-xl bg-emerald-600 text-white flex items-center justify-center text-sm sm:text-base shadow-sm shadow-emerald-600/20 shrink-0">
            <i class="fa-solid fa-share-nodes"></i>
          </div>
          <div class="min-w-0 flex-1">
            <h3 class="font-bold text-slate-900 text-xs sm:text-sm leading-snug">
              {{ t('share_app_banner_title') }}
            </h3>
            <p class="hidden md:block text-xs text-slate-500 truncate mt-0.5">
              {{ t('share_app_sub') }}
            </p>
          </div>
        </div>
        <button
          type="button"
          @click="openAppShareModal(currentLangCode)"
          class="w-full sm:w-auto inline-flex items-center justify-center gap-1.5 bg-emerald-600 hover:bg-emerald-700 text-white font-bold px-4 py-2 sm:py-2.5 rounded-xl text-xs sm:text-sm shadow-sm shadow-emerald-600/25 transition active:scale-95 cursor-pointer shrink-0 whitespace-nowrap"
        >
          <i class="fa-solid fa-paper-plane text-[11px] sm:text-xs"></i>
          <span>{{ t('share_app_btn') }}</span>
        </button>
      </div>

      <!-- Filtro Categorie con scorrimento automatico elegante -->
      <CategoryFilter
        data-tour="category-filter"
        :categories="categories"
        :selected-category="selectedCategory"
        :get-service-count="getServiceCount"
        :t="t"
        @select-category="handleCategorySelect"
      />

      <!-- Loading State -->
      <div v-if="isLoadingServices" class="text-center py-16">
        <i class="fa-solid fa-circle-notch fa-spin text-4xl text-brand-600 mb-4 inline-block"></i>
        <p class="text-sm text-slate-500 font-medium">{{ t('services_loading') }}</p>
      </div>

      <!-- Services Grid / Empty State -->
      <div v-else id="services-list" class="space-y-4 pt-2 scroll-mt-28">
        <div class="flex justify-between items-center text-xs font-semibold text-slate-400 px-1">
          <span>{{ filteredServices.length }} {{ t('services_found') }}</span>
          <span v-if="selectedCategory !== 'all'" class="bg-brand-100 text-brand-800 px-2.5 py-1 rounded-full font-bold">
            {{ t(getCategoryLabelKey(selectedCategory)) }}
          </span>
        </div>

        <div v-if="filteredServices.length === 0" class="text-center py-16 bg-white rounded-3xl border border-slate-200 p-6 shadow-sm">
          <span class="text-6xl block mb-4"><NotoEmoji emoji="🔍" /></span>
          <h4 class="font-bold text-slate-700 text-lg mb-1">{{ t('no_results_title') }}</h4>
          <p class="text-sm text-slate-500 max-w-sm mx-auto mb-6">{{ t('no_results_sub') }}</p>
          <button
            @click="handleCategorySelect('all'); searchQuery = ''"
            class="bg-brand-600 text-white px-6 py-3 rounded-xl text-sm font-semibold shadow hover:bg-brand-700 transition"
          >
            {{ t('reset_filters') }}
          </button>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-4 gap-6">
          <ServiceCard
            v-for="(service, idx) in filteredServices"
            :key="service.id"
            :data-tour="idx === 0 ? 'first-card' : null"
            :is-first-card="idx === 0"
            :service="service"
            :is-hours-expanded="isHoursExpanded(service.id)"
            :is-highlighted="highlightedServiceId === service.id"
            :current-lang-code="currentLangCode"
            :is-r-t-l="isRTL"
            :t="t"
            :translate-field="translateField"
            :format-hours="formatHours"
            :get-category-icon="getCategoryIcon"
            :get-category-label-key="getCategoryLabelKey"
            :has-temp-info="hasTempInfo"
            :get-navigation-url="getNavigationUrl"
            @toggle-hours="toggleHoursExpanded"
            @open-contact="openContactModal"
            @open-share="openShareModal(service, currentLangCode)"
            @go-to-porta-aperta="focusServiceCard()"
          />
        </div>
      </div>
    </main>

    <!-- Tab 2: Notizie & Allerta -->
    <NewsSection
      v-if="activeTab === 'news'"
      :news-list="globalNews"
      :is-loading="isLoadingNews"
      :is-r-t-l="isRTL"
      :t="t"
      :translate-field="translateField"
      :format-news-date="formatNewsDate"
      :get-news-type-style="getNewsTypeStyle"
      :get-service-name="getServiceName"
      @go-to-service="goToService"
    />

    <!-- Tab 3: Emergenze -->
    <EmergencySection
      v-if="activeTab === 'emergency'"
      :t="t"
    />

    <!-- Tab 4: Dashboard Operatori -->
    <AdminDashboard
      v-if="activeTab === 'admin_dashboard' && user"
      :services="services"
      :categories="categories"
      :organizations="organizations"
      :templates="templates"
      :days-of-week="daysOfWeek"
      :editing-service="editingService"
      :edit-form="editForm"
      :selected-services="selectedServices"
      :is-all-selected="isAllSelected"
      :is-deleting="isDeleting"
      :saving-service-id="savingServiceId"
      :uploading-image="uploadingImage"
      :image-upload-error="imageUploadError"
      :global-news="globalNews"
      :is-loading-news="isLoadingNews"
      :editing-news="editingNews"
      :news-form="newsForm"
      :saving-news-id="savingNewsId"
      :available-langs-for-news="availableLangsForNews"
      :active-news-langs="activeNewsLangs"
      :db-tags="dbTags"
      :is-loading-tags="isLoadingTags"
      :editing-tag="editingTag"
      :tag-form="tagForm"
      :saving-tag="savingTag"
      :is-editing-existing-tag="isEditingExistingTag"
      :available-langs-for-tag="availableLangsForTag"
      :import-code="importCode"
      :languages="languages"
      :is-r-t-l="isRTL"
      :t="t"
      :translate-field="translateField"
      :get-category-icon="getCategoryIcon"
      :format-news-date="formatNewsDate"
      :get-news-type-style="getNewsTypeStyle"
      :is-urgency="isUrgency"
      :set-news-urgency="setNewsUrgency"
      :generate-template-text="generateTemplateText"
      @cancel-all="cancelAllEditing"
      @service-start-creating="startCreating"
      @service-start-editing="startEditing"
      @service-cancel="cancelEditing"
      @service-save="saveServiceChanges"
      @service-select-all="selectAllServices"
      @service-toggle-select="toggleServiceSelection"
      @service-delete-selected="deleteSelectedServices"
      @service-delete-single="deleteSingleService"
      @service-toggle-visibility="toggleServiceVisibility"
      @service-upload-image="handleImageUpload"
      @service-paste-image="handlePaste"
      @news-start-creating="startCreatingNews"
      @news-start-editing="startEditingNews"
      @news-cancel="cancelEditingNews"
      @news-save="saveNewsChanges"
      @news-delete="deleteNewsItem"
      @news-delete-multiple="deleteMultipleNews"
      @news-add-lang="addLangToNews"
      @news-delete-lang="deleteLangFromNews"
      @news-preview-snippet="handleNewsPreviewSnippet"
      @news-execute-snippet="handleNewsExecuteSnippet"
      @tag-start-creating="startCreatingTag"
      @tag-start-editing="startEditingTag"
      @tag-cancel="cancelEditingTag"
      @tag-save="saveTagChanges"
      @tag-delete="deleteTagItem"
      @tag-add-lang="addLangToTag"
      @update:import-code="importCode = $event"
      @execute-import="executeImportCode"
    />

    <!-- Modale Contatti -->
    <ContactModal
      :service="activeModalService"
      :is-r-t-l="isRTL"
      :t="t"
      :translate-field="translateField"
      :get-navigation-url="getNavigationUrl"
      @close="activeModalService = null"
    />

    <!-- Modale Condivisione -->
    <ShareModal
      :service="activeShareService"
      :is-app-share="isSharingApp"
      v-model:share-lang="shareLang"
      :languages="languages"
      :is-copied="isCopied"
      :is-r-t-l="isRTL"
      :t="t"
      :translate-field="translateField"
      @close="closeShareModal"
      @share="executeShare"
    />

    <!-- Modale Accesso Operatori -->
    <AdminModal
      :is-open="openAdminModal"
      :user="user"
      :auth-form="authForm"
      :auth-loading="authLoading"
      :auth-error="authError"
      :is-r-t-l="isRTL"
      @close="openAdminModal = false"
      @login="onLoginSubmit"
      @logout="handleLogout"
      @open-dashboard="activeTab = 'admin_dashboard'; openAdminModal = false; cancelAllEditing()"
    />

    <!-- Modale Esplicito Installazione App -->
    <InstallAppModal
      :is-open="openAppModal"
      :is-installed="isInstalled"
      :has-downloaded="hasDownloaded"
      :is-mobile-device="isMobileDevice"
      :is-i-o-s="isIOS"
      :deferred-prompt="deferredPrompt"
      :t="t"
      @close="openAppModal = false"
      @install="installPwa"
      @force-reinstall="forceReinstall"
    />

    <!-- Banner Flottante Installazione PWA -->
    <PwaInstallBanner
      :is-installed="isInstalled"
      :is-i-o-s="isIOS"
      :deferred-prompt="deferredPrompt"
      :t="t"
      @open-modal="openAppModal = true"
      @install="installPwa"
    />

    <!-- Modale Notifica d'Emergenza in Sovraimpressione -->
    <EmergencyAlertModal
      :news="activeEmergencyNews"
      :is-r-t-l="isRTL"
      :t="t"
      :translate-field="translateField"
      :format-news-date="formatNewsDate"
      :get-service-name="getServiceName"
      @close="dismissEmergencyModal"
      @open-news="openEmergencyNewsFromModal"
    />

    <!-- Modale Scelta Lingua al Primo Ingresso -->
    <LanguageWelcomeModal
      :is-open="showLanguageWelcome"
      :languages="languages"
      @select="handleInitialLanguageSelect"
    />

    <!-- Modale Scelta Grandezza Caratteri al Primo Ingresso -->
    <TextSizeWelcomeModal
      :is-open="showTextSizeWelcome"
      :prefs="a11yPrefs"
      :is-r-t-l="isRTL"
      :t="t"
      @confirm="confirmTextSizeWelcome"
    />

    <!-- Tour Guidato Interattivo -->
    <GuidedTourModal
      :is-open="showTourModal"
      :is-r-t-l="isRTL"
      :t="t"
      @prepare-services="activeTab = 'services'; selectedCategory = 'all'; searchQuery = ''"
      @close="closeTourModal"
    />

    <!-- Modale Opzioni & Accessibilità -->
    <AccessibilityModal
      :is-open="showOptionsModal"
      :prefs="a11yPrefs"
      :is-r-t-l="isRTL"
      :t="t"
      @close="showOptionsModal = false"
      @reset="resetAccessibility"
      @open-tour="showOptionsModal = false; showTourModal = true"
      @go-news="showOptionsModal = false; handleTabChange('news')"
    />

    <!-- Barra di Navigazione Fissa in Basso (Solo Mobile) -->
    <MobileBottomNav
      :active-tab="activeTab"
      :has-unread-news="hasUnreadNews"
      :user="user"
      :t="t"
      @update:active-tab="handleTabChange"
    />
  </div>
</template>

<script setup>
import { ref, computed, onMounted, nextTick } from 'vue'

// Configurations
import categories from './config/categories.json'
import organizations from './config/organizations.json'
import templates from './config/templates.json'
import daysOfWeek from './config/daysOfWeek.json'

// Composables
import { useI18n } from './composables/useI18n'
import { useAuth } from './composables/useAuth'
import { useTags } from './composables/useTags'
import { useNews } from './composables/useNews'
import { useServices } from './composables/useServices'
import { useAccessibility } from './composables/useAccessibility'
import { supabase, alertsChannel } from './lib/supabase'

// Components
import AppHeader from './components/layout/AppHeader.vue'
import SearchBar from './components/services/SearchBar.vue'
import CategoryFilter from './components/services/CategoryFilter.vue'
import ServiceCard from './components/services/ServiceCard.vue'
import ContactModal from './components/services/ContactModal.vue'
import ShareModal from './components/services/ShareModal.vue'
import NewsSection from './components/news/NewsSection.vue'
import EmergencySection from './components/emergency/EmergencySection.vue'
import AdminModal from './components/admin/AdminModal.vue'
import AdminDashboard from './components/admin/AdminDashboard.vue'
import InstallAppModal from './components/layout/InstallAppModal.vue'
import PwaInstallBanner from './components/layout/PwaInstallBanner.vue'
import EmergencyAlertModal from './components/news/EmergencyAlertModal.vue'
import LanguageWelcomeModal from './components/layout/LanguageWelcomeModal.vue'
import TextSizeWelcomeModal from './components/layout/TextSizeWelcomeModal.vue'
import GuidedTourModal from './components/layout/GuidedTourModal.vue'
import AccessibilityModal from './components/layout/AccessibilityModal.vue'
import MobileBottomNav from './components/layout/MobileBottomNav.vue'
import NotoEmoji from './components/common/NotoEmoji.vue'

// 1. i18n
const {
  languages,
  currentLangCode,
  currentLang,
  isRTL,
  hasSavedLanguage,
  selectLanguage,
  t,
  extractText,
  translateField,
  formatHours,
  generateTemplateText,
  buildMultilangObjFromTemplate
} = useI18n()

const { a11yPrefs, resetAccessibility } = useAccessibility()
const showOptionsModal = ref(false)

const showLanguageWelcome = ref(!hasSavedLanguage.value)
const showTextSizeWelcome = ref(hasSavedLanguage.value && !localStorage.getItem('vicini_text_size_chosen'))
const showTourModal = ref(
  hasSavedLanguage.value &&
  Boolean(localStorage.getItem('vicini_text_size_chosen')) &&
  !localStorage.getItem('vicini_tour_done')
)

const handleInitialLanguageSelect = (code) => {
  selectLanguage(code)
  showLanguageWelcome.value = false
  if (!localStorage.getItem('vicini_text_size_chosen')) {
    showTextSizeWelcome.value = true
  } else if (!localStorage.getItem('vicini_tour_done')) {
    showTourModal.value = true
  }
}

const confirmTextSizeWelcome = () => {
  localStorage.setItem('vicini_text_size_chosen', 'true')
  showTextSizeWelcome.value = false
  if (!localStorage.getItem('vicini_tour_done')) {
    showTourModal.value = true
  }
}

const closeTourModal = () => {
  showTourModal.value = false
  localStorage.setItem('vicini_tour_done', 'true')
}

// 2. Auth
const {
  user,
  authLoading,
  authError,
  authForm,
  openAdminModal,
  checkAuthSession,
  handleLogin,
  handleLogout
} = useAuth()

// 3. Services
const {
  dbServices,
  services,
  isLoading: isLoadingServices,
  activeTab,
  selectedCategory,
  searchQuery,
  filteredServices,
  getServiceCount,
  getServiceName,
  isServiceExpanded,
  toggleServiceExpanded,
  isHoursExpanded,
  toggleHoursExpanded,
  needsExpansion,
  hasTempInfo,
  getNavigationUrl,
  activeModalService,
  activeShareService,
  isSharingApp,
  shareLang,
  isCopied,
  highlightedServiceId,
  openContactModal,
  goToService,
  focusServiceCard,
  openShareModal,
  openAppShareModal,
  closeShareModal,
  executeShare,
  selectedServices,
  isDeleting,
  toggleServiceSelection,
  selectAllServices,
  isAllSelected,
  deleteSelectedServices,
  deleteSingleService,
  toggleServiceVisibility,
  editingService,
  editForm,
  savingServiceId,
  uploadingImage,
  imageUploadError,
  startEditing,
  startCreating,
  cancelEditing,
  handleImageUpload,
  handlePaste,
  saveServiceChanges,
  fetchServices
} = useServices({
  translateField,
  extractText,
  formatHours,
  t,
  buildMultilangObjFromTemplate
})

// 4. Tags
const {
  dbTags,
  isLoadingTags,
  editingTag,
  tagForm,
  savingTag,
  isEditingExistingTag,
  fetchTags,
  searchSuggestions,
  startCreatingTag,
  startEditingTag,
  cancelEditingTag,
  availableLangsForTag,
  addLangToTag,
  saveTagChanges,
  deleteTagItem
} = useTags(searchQuery, currentLangCode)

// 5. News
const {
  globalNews,
  isLoadingNews,
  editingNews,
  newsForm,
  savingNewsId,
  hasUnreadNews,
  markNewsAsRead,
  getNewsTypeStyle,
  isUrgency,
  setNewsUrgency,
  formatNewsDate,
  fetchNews,
  availableLangsForNews,
  activeNewsLangs,
  addLangToNews,
  deleteLangFromNews,
  startEditingNews,
  startCreatingNews,
  cancelEditingNews,
  saveNewsChanges,
  publishNewsAlert,
  loadNewsSnippetToEditor,
  executeNewsSnippet,
  deleteNewsItem,
  deleteMultipleNews
} = useNews(buildMultilangObjFromTemplate, services)

// PWA State & Installation
const checkIsStandalone = () => {
  if (typeof window === 'undefined') return false
  return (
    window.matchMedia('(display-mode: standalone)').matches ||
    window.navigator.standalone === true ||
    document.referrer.includes('android-app://') ||
    window.location.search.includes('source=pwa')
  )
}

const checkHasDownloaded = () => {
  if (typeof window === 'undefined') return false
  return (
    localStorage.getItem('pwa_is_installed') === 'true' ||
    localStorage.getItem('pwa_downloaded') === 'true'
  )
}

const checkIsMobile = () => {
  if (typeof window === 'undefined') return false
  return /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent)
}

const isInstalled = ref(checkIsStandalone())
const hasDownloaded = ref(checkHasDownloaded())
const isMobileDevice = ref(checkIsMobile())
const isIOS = ref(false)
const deferredPrompt = ref(null)
const openAppModal = ref(false)

// Notifica d'Emergenza in Sovraimpressione (Notifiche in-app)
const dismissedEmergencyIds = ref(new Set())

const activeEmergencyNews = computed(() => {
  if (!a11yPrefs.value.showEmergencyPopup) return null
  if (showLanguageWelcome.value || showTextSizeWelcome.value || showTourModal.value) return null
  if (activeTab.value === 'news' || activeTab.value === 'admin_dashboard') return null
  if (!Array.isArray(globalNews.value) || globalNews.value.length === 0) return null
  return globalNews.value.find(n => n.type === 'emergency' && !dismissedEmergencyIds.value.has(n.id)) || null
})

const dismissEmergencyModal = () => {
  if (activeEmergencyNews.value?.id) {
    const next = new Set(dismissedEmergencyIds.value)
    next.add(activeEmergencyNews.value.id)
    dismissedEmergencyIds.value = next
  }
}

const openEmergencyNewsFromModal = (news) => {
  if (news?.id) {
    const next = new Set(dismissedEmergencyIds.value)
    next.add(news.id)
    dismissedEmergencyIds.value = next
  }
  activeTab.value = 'news'
  markNewsAsRead()
  if (typeof window !== 'undefined') {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }
}

// Aggiornamento Notizie in Tempo Reale
const handleIncomingNewsNotification = () => {
  fetchNews()
}

const installPwa = async () => {
  if (!deferredPrompt.value) return
  try {
    deferredPrompt.value.prompt()
    const { outcome } = await deferredPrompt.value.userChoice
    if (outcome === 'accepted') {
      hasDownloaded.value = true
      localStorage.setItem('pwa_downloaded', 'true')
      localStorage.setItem('pwa_is_installed', 'true')
    }
  } catch (err) {
    console.error('PWA install error:', err)
  }
  deferredPrompt.value = null
  openAppModal.value = false
}

const forceReinstall = async () => {
  hasDownloaded.value = false
  localStorage.removeItem('pwa_downloaded')
  localStorage.removeItem('pwa_is_installed')
  openAppModal.value = false
  if (deferredPrompt.value) {
    await installPwa()
  } else {
    setTimeout(() => {
      openAppModal.value = true
    }, 200)
  }
}

// Click sul pulsante "Scarica" o "App scaricata"
const handleDownloadClick = async () => {
  // Se l'app è già stata scaricata sul telefono o siamo dentro l'app:
  if (isInstalled.value || hasDownloaded.value) {
    openAppModal.value = true
    return
  }

  // Se abbiamo il prompt nativo (Android, Chrome, Edge):
  // SCARICA E INSTALLA SUBITO DIRETTAMENTE A 1 TOCCO!
  if (deferredPrompt.value) {
    await installPwa()
    return
  }

  // Altrimenti (iOS Safari o browser senza prompt automatico), apri la guida
  openAppModal.value = true
}

// Scorrimento fluido ed elegante al click della categoria
const scrollToServices = () => {
  nextTick(() => {
    setTimeout(() => {
      const el = document.getElementById('services-list')
      if (el) {
        const header = document.querySelector('header')
        const headerHeight = header ? header.offsetHeight : 64
        const rect = el.getBoundingClientRect()
        const scrollTop = window.pageYOffset || document.documentElement.scrollTop
        const targetY = rect.top + scrollTop - headerHeight - 16

        window.scrollTo({
          top: Math.max(0, targetY),
          behavior: 'smooth'
        })
      }
    }, 60)
  })
}

const handleCategorySelect = (catId) => {
  selectedCategory.value = catId
  scrollToServices()
}

// Import code state
const importCode = ref('')

const handleNewsPreviewSnippet = async (code, onDone) => {
  try {
    await loadNewsSnippetToEditor(code)
    if (onDone) onDone()
  } catch (e) {
    alert("Errore lettura snippet:\n" + e.message)
  }
}

const handleNewsExecuteSnippet = async (code, onDone) => {
  const ok = await executeNewsSnippet(code)
  if (ok && onDone) onDone()
}

const executeImportCode = async () => {
  if (!importCode.value.trim()) return
  const confirmed = confirm('Vuoi eseguire questo snippet nel database?')
  if (!confirmed) return
  try {
    const AsyncFunction = Object.getPrototypeOf(async function(){}).constructor
    const executor = new AsyncFunction('supabase', 'dbServices', 'fixedOrganizations', 'fetchServices', 'dbTags', 'fetchTags', 'publishNews', 'globalNews', 'fetchNews', importCode.value)
    await executor(supabase, dbServices.value, organizations, fetchServices, dbTags.value, fetchTags, publishNewsAlert, globalNews.value, fetchNews)
    alert('Codice eseguito con successo e dati aggiornati!')
    importCode.value = ''
  } catch (e) {
    alert("Errore durante l'esecuzione:\n" + e.message)
  }
}

const cancelAllEditing = () => {
  cancelEditing()
  cancelEditingNews()
  cancelEditingTag()
}

const handleTabChange = (tab) => {
  activeTab.value = tab
  if (tab === 'news') {
    markNewsAsRead()
  }
  if (tab !== 'admin_dashboard') {
    cancelAllEditing()
  }
}

const onLoginSubmit = async () => {
  const success = await handleLogin()
  if (success) {
    activeTab.value = 'admin_dashboard'
    cancelAllEditing()
  }
}

const getCategoryIcon = (catId) => categories.find(c => c.id === catId)?.icon || '📍'
const getCategoryLabelKey = (catId) => categories.find(c => c.id === catId)?.labelKey || 'cat_all'

onMounted(() => {
  isMobileDevice.value = checkIsMobile()

  // Se l'utente clicca una notifica o link con ?tab=news, apri direttamente la sezione Notizie & Allerta
  const checkTabFromUrl = () => {
    if (typeof window === 'undefined') return
    const urlParams = new URLSearchParams(window.location.search)
    const tabParam = urlParams.get('tab')
    if (tabParam && ['services', 'news', 'emergency'].includes(tabParam)) {
      activeTab.value = tabParam
      if (tabParam === 'news') {
        markNewsAsRead()
      }
    }
  }

  checkTabFromUrl()
  window.addEventListener('focus', checkTabFromUrl)
  window.addEventListener('popstate', checkTabFromUrl)
  document.addEventListener('visibilitychange', () => {
    if (document.visibilityState === 'visible') {
      checkTabFromUrl()
    }
  })

  fetchTags()
  fetchServices()
  fetchNews()
  checkAuthSession()

  // Rileva se l'app è aperta come applicazione autonoma (standalone)
  const isStandalone = window.matchMedia('(display-mode: standalone)').matches || 
                       window.navigator.standalone === true ||
                       document.referrer.includes('android-app://')

  if (isStandalone) {
    isInstalled.value = true
    hasDownloaded.value = true
  }

  // Rileva se il dispositivo è iOS (iPhone/iPad)
  const userAgent = window.navigator.userAgent.toLowerCase()
  isIOS.value = /iphone|ipad|ipod/.test(userAgent)

  // Ascolta l'evento di installazione su Android/Chrome
  window.addEventListener('beforeinstallprompt', (e) => {
    e.preventDefault()
    deferredPrompt.value = e
    if (!isStandalone) {
      isInstalled.value = false
    }
  })

  // Evento app installata con successo
  window.addEventListener('appinstalled', () => {
    isInstalled.value = true
    hasDownloaded.value = true
    deferredPrompt.value = null
    localStorage.setItem('pwa_is_installed', 'true')
    localStorage.setItem('pwa_downloaded', 'true')
  })

  // Se supportato dal browser, controlla se l'app è già presente
  if ('getInstalledRelatedApps' in navigator) {
    navigator.getInstalledRelatedApps().then((apps) => {
      if (apps && apps.length > 0) {
        hasDownloaded.value = true
        localStorage.setItem('pwa_downloaded', 'true')
      }
    }).catch(() => {})
  }

  // Controlla aggiornamenti del Service Worker quando la finestra torna attiva
  window.addEventListener('focus', () => {
    if ('serviceWorker' in navigator) {
      navigator.serviceWorker.ready.then((reg) => {
        reg.update()
      }).catch(() => {})
    }
  })

  // Nota: non mostriamo popup automatici all'avvio per evitare blocchi "Quiet UI" su Chrome/Android.
  // Gli utenti attivano le notifiche volontariamente dalla sezione Notizie & Allerta.

  // Canale Realtime condiviso per ricezione istantanea notizie e notifiche
  alertsChannel.on('broadcast', { event: 'news_published' }, (event) => {
    console.log('[Realtime Push] Notizia ricevuta via broadcast:', event.payload)
    handleIncomingNewsNotification(event.payload)
  })

  if (supabase) {
    supabase
      .channel('public:news')
      .on('postgres_changes', { event: 'INSERT', schema: 'public', table: 'news' }, (event) => {
        handleIncomingNewsNotification(event.new)
      })
      .subscribe()
  }
})
</script>

<style>
html {
  font-size: 14px;
}
@media (min-width: 640px) {
  html {
    font-size: 16px;
  }
}
body {
  font-family: 'Inter', sans-serif;
  -webkit-tap-highlight-color: transparent;
}
.no-scrollbar::-webkit-scrollbar {
  display: none;
}
.no-scrollbar {
  -ms-overflow-style: none;
  scrollbar-width: none;
}
[dir="rtl"] {
  text-align: right;
}
[dir="rtl"] .rtl-flip {
  transform: scaleX(-1);
}
.card-shadow {
  box-shadow: 0 4px 20px -2px rgba(0, 0, 0, 0.08);
}
.flag-emoji {
  font-family: 'Noto Color Emoji', 'Apple Color Emoji', 'Segoe UI Emoji', 'Segoe UI Symbol', sans-serif;
}
</style>
