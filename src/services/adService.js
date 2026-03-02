import { Capacitor } from '@capacitor/core'

const STORAGE_LAST_AD = 'quizy_last_interstitial'
const STORAGE_UNLOCK_UNTIL = 'quizy_unlock_until'
const STORAGE_ADS_WATCHED = 'quizy_ads_watched_for_unlock'

export function isNativePlatform() {
  return Capacitor.isNativePlatform()
}

export function getLastAdTime() {
  const v = localStorage.getItem(STORAGE_LAST_AD)
  return v ? parseInt(v, 10) : 0
}

export function setLastAdTime() {
  localStorage.setItem(STORAGE_LAST_AD, String(Date.now()))
}

export function isUnlocked() {
  const until = localStorage.getItem(STORAGE_UNLOCK_UNTIL)
  if (!until) return false
  return Date.now() < parseInt(until, 10)
}

export function setUnlockUntil(ms) {
  localStorage.setItem(STORAGE_UNLOCK_UNTIL, String(Date.now() + ms))
}

export function getAdsWatchedCount() {
  const until = localStorage.getItem(STORAGE_UNLOCK_UNTIL)
  if (until && Date.now() < parseInt(until, 10)) return 0
  const v = localStorage.getItem(STORAGE_ADS_WATCHED)
  return v ? parseInt(v, 10) : 0
}

export function incrementAdsWatched() {
  const count = getAdsWatchedCount()
  localStorage.setItem(STORAGE_ADS_WATCHED, String(count + 1))
  return count + 1
}

export function resetAdsWatched() {
  localStorage.removeItem(STORAGE_ADS_WATCHED)
}
