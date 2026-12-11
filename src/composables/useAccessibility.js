import { ref, watch } from 'vue'

const STORAGE_KEY = 'vicini_a11y_prefs'

const defaultPrefs = {
  textScale: 'normal', // 'compact' | 'normal' | 'large' | 'xlarge'
  highContrast: false,
  colorblindMode: 'none', // 'none' | 'palette' | 'grayscale'
  reduceMotion: false,
  showEmergencyPopup: true
}

function loadPrefs() {
  if (typeof window === 'undefined') return { ...defaultPrefs }
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (!raw) return { ...defaultPrefs }
    return { ...defaultPrefs, ...JSON.parse(raw) }
  } catch {
    return { ...defaultPrefs }
  }
}

const prefs = ref(loadPrefs())

export function applyAccessibilityClasses(current = prefs.value) {
  if (typeof document === 'undefined') return
  const root = document.documentElement

  root.classList.remove(
    'a11y-text-compact',
    'a11y-text-large',
    'a11y-text-xlarge',
    'a11y-high-contrast',
    'a11y-colorblind',
    'a11y-grayscale',
    'a11y-reduce-motion'
  )

  if (current.textScale === 'compact') root.classList.add('a11y-text-compact')
  else if (current.textScale === 'large') root.classList.add('a11y-text-large')
  else if (current.textScale === 'xlarge') root.classList.add('a11y-text-xlarge')

  if (current.highContrast) root.classList.add('a11y-high-contrast')
  if (current.colorblindMode === 'palette') root.classList.add('a11y-colorblind')
  else if (current.colorblindMode === 'grayscale') root.classList.add('a11y-grayscale')
  if (current.reduceMotion) root.classList.add('a11y-reduce-motion')
}

if (typeof window !== 'undefined') {
  applyAccessibilityClasses(prefs.value)
}

watch(
  prefs,
  (val) => {
    if (typeof window !== 'undefined') {
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(val))
      } catch {}
    }
    applyAccessibilityClasses(val)
  },
  { deep: true }
)

export function useAccessibility() {
  const resetAccessibility = () => {
    prefs.value = { ...defaultPrefs }
  }

  return {
    a11yPrefs: prefs,
    resetAccessibility
  }
}
