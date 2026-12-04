import { ref, computed } from 'vue'
import languages from '../config/languages.json'
import daysOfWeek from '../config/daysOfWeek.json'

import it from '../locales/it.json'
import en from '../locales/en.json'
import fr from '../locales/fr.json'
import es from '../locales/es.json'
import ar from '../locales/ar.json'
import ur from '../locales/ur.json'
import hi from '../locales/hi.json'
import sw from '../locales/sw.json'
import tr from '../locales/tr.json'
import ro from '../locales/ro.json'
import ru from '../locales/ru.json'
import uk from '../locales/uk.json'

const locales = { it, en, fr, es, ro, ru, ar, ur, hi, uk, sw, tr }

const hasSavedLanguage = ref(Boolean(localStorage.getItem('vicini_lang')))
const currentLangCode = ref(localStorage.getItem('vicini_lang') || 'it')

/**
 * Normalizza il campo JSONB `hours` di un servizio, supportando sia il formato legacy (array di fasce orarie)
 * sia il formato esteso { mode: 'schedule' | 'continuous' | 'appointment', schedule: [...], access: { type, note } }.
 */
function resolveLocalizedSlotText(val, langCode = 'it') {
  if (!val) return ''
  if (typeof val === 'string') return val.trim()
  if (typeof val === 'object') {
    return String(val[langCode] || val.en || val.it || Object.values(val)[0] || '').trim()
  }
  return ''
}

function isValidScheduleSlot(h) {
  return Boolean(h && typeof h.day === 'number' && ((h.open && h.close) || h.timeText || h.label))
}

export function parseServiceHoursData(hours) {
  if (!hours) {
    return { mode: 'schedule', schedule: [], access: null, customText: null }
  }
  if (Array.isArray(hours)) {
    const valid = hours.filter(isValidScheduleSlot)
    const isAllDay24 = valid.length === 7 && valid.every(h => h.open === '00:00' && (h.close === '24:00' || h.close === '23:59'))
    return {
      mode: isAllDay24 ? 'continuous' : 'schedule',
      schedule: isAllDay24 ? [] : valid,
      access: null,
      customText: null
    }
  }
  if (typeof hours === 'object') {
    if ('schedule' in hours || 'access' in hours || 'mode' in hours || 'customText' in hours) {
      const rawSchedule = Array.isArray(hours.schedule)
        ? hours.schedule.filter(isValidScheduleSlot)
        : []
      const isAllDay24 = rawSchedule.length === 7 && rawSchedule.every(h => h.open === '00:00' && (h.close === '24:00' || h.close === '23:59'))
      const customText = hours.customText || null
      const mode = hours.mode || (isAllDay24 ? 'continuous' : (customText ? 'custom' : 'schedule'))
      return {
        mode,
        schedule: mode === 'continuous' ? [] : rawSchedule,
        access: hours.access && (hours.access.type || hours.access.note) ? hours.access : null,
        customText
      }
    }
  }
  return { mode: 'schedule', schedule: [], access: null, customText: null }
}

export function getStructuredScheduleRows(hours, langCode = 'it') {
  const parsed = parseServiceHoursData(hours)
  if (!parsed.schedule.length) return []

  const today = new Date().getDay()
  const dayMap = new Map()
  parsed.schedule.forEach(h => {
    if (!dayMap.has(h.day)) dayMap.set(h.day, [])
    const time = resolveLocalizedSlotText(h.timeText, langCode) || (h.open && h.close ? `${h.open} – ${h.close}` : '')
    const label = resolveLocalizedSlotText(h.label, langCode)
    const location = resolveLocalizedSlotText(h.location, langCode)
    dayMap.get(h.day).push({ time, label, location })
  })

  const orderedDays = [1, 2, 3, 4, 5, 6, 0]
  const rows = []
  orderedDays.forEach(dayId => {
    if (dayMap.has(dayId)) {
      const dayObj = daysOfWeek.find(d => d.id === dayId)
      const dayName = dayObj ? (dayObj.label[langCode] || dayObj.label.en || dayObj.label.it || '') : ''
      const details = dayMap.get(dayId)
      rows.push({
        dayId,
        dayName,
        slots: details.map(d => d.time).filter(Boolean),
        details,
        hasDetails: details.some(d => d.label || d.location),
        isToday: dayId === today
      })
    }
  })
  return rows
}

export function useI18n() {
  const currentLang = computed(() => languages[currentLangCode.value] || languages.it)
  const isRTL = computed(() => Boolean(currentLang.value?.rtl))

  const selectLanguage = (code) => {
    if (languages[code]) {
      currentLangCode.value = code
      hasSavedLanguage.value = true
      localStorage.setItem('vicini_lang', code)
      if (typeof window !== 'undefined' && window.OneSignalDeferred) {
        window.OneSignalDeferred.push(async function(OneSignal) {
          if (OneSignal.User && OneSignal.User.setLanguage) {
            try {
              await OneSignal.User.setLanguage(code)
            } catch (e) {}
          }
        })
      }
    }
  }

  const t = (key, params = {}, lang = null) => {
    const code = lang || currentLangCode.value
    let text = locales[code]?.[key] || locales.en?.[key] || locales.it?.[key] || key
    if (typeof text === 'string' && Object.keys(params).length > 0) {
      for (const [k, v] of Object.entries(params)) {
        text = text.replace(new RegExp(`{${k}}`, 'g'), v)
      }
    }
    return text
  }

  const extractText = (field, lang = null) => {
    if (!field) return ''
    if (typeof field === 'string') return field
    const targetLang = lang || currentLangCode.value
    return field[targetLang] || field.en || field.it || Object.values(field)[0] || ''
  }

  const translateField = (obj, fieldName) => {
    if (!obj) return ''
    const field = fieldName ? obj[fieldName] : obj
    return extractText(field, currentLangCode.value)
  }

  const formatHours = (hours, langCode = null) => {
    const code = langCode || currentLangCode.value || 'it'
    if (!hours) {
      return locales[code]?.hours_not_available || locales.it?.hours_not_available || 'Orari non inseriti'
    }
    if (typeof hours === 'string' && hours.trim() !== '') {
      return hours
    }
    const parsed = parseServiceHoursData(hours)
    if (parsed.mode === 'continuous') {
      return locales[code]?.hours_continuous || locales.en?.hours_continuous || 'Servizio continuativo H24'
    }
    if (parsed.mode === 'custom' && parsed.customText) {
      const txt = typeof parsed.customText === 'string'
        ? parsed.customText
        : (parsed.customText[code] || parsed.customText.en || parsed.customText.it || Object.values(parsed.customText)[0] || '')
      if (txt && txt.trim() !== '') return txt.trim()
    }
    if (parsed.mode === 'appointment' && !parsed.schedule.length) {
      return locales[code]?.hours_by_appointment || locales.en?.hours_by_appointment || 'Su appuntamento'
    }
    const rows = getStructuredScheduleRows(hours, code)
    if (rows.length > 0) {
      return rows.map(r => {
        if (r.hasDetails) {
          const items = r.details.map(d => {
            const parts = [d.label, d.time].filter(Boolean).join(' ')
            return d.location ? `${parts} (${d.location})` : parts
          })
          return `${r.dayName}: ${items.join(' | ')}`
        }
        return `${r.dayName}: ${r.slots.join(' | ')}`
      }).join('\n')
    }
    // Fallback se hours fosse un oggetto multilingua testuale puro
    if (typeof hours === 'object' && !Array.isArray(hours) && !('schedule' in hours) && !('access' in hours)) {
      const txt = hours[code] || hours.it || hours.en || Object.values(hours)[0]
      if (txt && typeof txt === 'string' && txt.trim() !== '') {
        return txt
      }
    }
    return locales[code]?.hours_not_available || locales.it?.hours_not_available || 'Orari non inseriti'
  }

  const generateTemplateText = (templateId, params, langCode, isTitle = false) => {
    if (!templateId || templateId === 'none' || templateId === 'custom') return ''
    const prefix = isTitle ? 'tpl_title_' : 'tpl_desc_'
    const targetLang = langCode || currentLangCode.value

    let text = locales[targetLang]?.[prefix + templateId] || locales.en?.[prefix + templateId] || locales.it?.[prefix + templateId] || ''

    if (params) {
      for (const key in params) {
        let val = params[key] || `[${key}]`
        if (typeof val === 'string' && val.match(/^\d{4}-\d{2}-\d{2}$/)) {
          const d = new Date(val)
          val = d.toLocaleDateString(targetLang === 'en' ? 'en-GB' : 'it-IT')
        }
        text = text.replace(new RegExp(`{${key}}`, 'g'), val)
      }
    }
    return text
  }

  const buildMultilangObjFromTemplate = (templateId, params, isTitle = false) => {
    const result = {}
    if (!templateId || templateId === 'none' || templateId === 'custom') return result
    for (const langCode in languages) {
      result[langCode] = generateTemplateText(templateId, params, langCode, isTitle)
    }
    return result
  }

  return {
    locales,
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
    daysOfWeek,
    generateTemplateText,
    buildMultilangObjFromTemplate
  }
}
