import React, { createContext, useContext, useEffect, useRef, useState, useCallback } from 'react'
import { AdMob } from '@capacitor-community/admob'
import { AD_CONFIG } from '../config/ads'
import {
  isNativePlatform,
  getLastAdTime,
  setLastAdTime,
  isUnlocked,
  setUnlockUntil,
  getAdsWatchedCount,
  incrementAdsWatched,
  resetAdsWatched,
} from '../services/adService'

const AdContext = createContext(null)

export function AdProvider({ children }) {
  const [adsReady, setAdsReady] = useState(false)
  const [adsWatched, setAdsWatched] = useState(0)
  const [unlockedUntil, setUnlockedUntil] = useState(null)
  const timerRef = useRef(null)

  const refreshUnlockState = useCallback(() => {
    const until = localStorage.getItem('quizy_unlock_until')
    setUnlockedUntil(until ? parseInt(until, 10) : null)
    setAdsWatched(getAdsWatchedCount())
  }, [])

  useEffect(() => {
    if (!isNativePlatform()) return

    let mounted = true
    ;(async () => {
      try {
        await AdMob.initialize()
        if (mounted) setAdsReady(true)
      } catch (e) {
        console.warn('AdMob init error:', e)
      }
    })()
    return () => { mounted = false }
  }, [])

  useEffect(() => {
    refreshUnlockState()
  }, [refreshUnlockState])

  const showInterstitial = useCallback(async () => {
    if (!isNativePlatform() || !adsReady || isUnlocked()) return

    const now = Date.now()
    const last = getLastAdTime()
    if (now - last < AD_CONFIG.INTERSTITIAL_INTERVAL_MS) return

    try {
      await AdMob.prepareInterstitial({
        adId: AD_CONFIG.INTERSTITIAL_AD_ID,
        isTesting: AD_CONFIG.IS_TESTING,
      })
      await AdMob.showInterstitial()
      setLastAdTime()
    } catch (e) {
      console.warn('Interstitial error:', e)
    }
  }, [adsReady])

  useEffect(() => {
    if (!isNativePlatform() || !adsReady) return

    const tick = () => {
      if (isUnlocked()) return
      showInterstitial()
    }

    timerRef.current = setInterval(tick, AD_CONFIG.INTERSTITIAL_INTERVAL_MS)
    return () => {
      if (timerRef.current) clearInterval(timerRef.current)
    }
  }, [adsReady, showInterstitial])

  const showRewardedAd = useCallback(async () => {
    if (!isNativePlatform() || !adsReady) return { success: false, count: 0 }

    try {
      await AdMob.prepareRewardVideoAd({
        adId: AD_CONFIG.REWARDED_AD_ID,
        isTesting: AD_CONFIG.IS_TESTING,
      })
      await AdMob.showRewardVideoAd()
      const newCount = incrementAdsWatched()
      refreshUnlockState()

      if (newCount >= AD_CONFIG.UNLOCK_ADS_REQUIRED) {
        setUnlockUntil(AD_CONFIG.UNLOCK_DURATION_MS)
        resetAdsWatched()
        refreshUnlockState()
        return { success: true, count: newCount, unlocked: true }
      }
      return { success: true, count: newCount, unlocked: false }
    } catch (e) {
      console.warn('Rewarded ad error:', e)
      return { success: false, count: getAdsWatchedCount() }
    }
  }, [adsReady, refreshUnlockState])

  const value = {
    isNative: isNativePlatform(),
    adsReady,
    adsWatched,
    unlockedUntil,
    isUnlocked: isUnlocked(),
    showRewardedAd,
    refreshUnlockState,
    adsRequired: AD_CONFIG.UNLOCK_ADS_REQUIRED,
  }

  return <AdContext.Provider value={value}>{children}</AdContext.Provider>
}

export function useAds() {
  const ctx = useContext(AdContext)
  if (!ctx) {
    return {
      isNative: false,
      adsReady: false,
      adsWatched: 0,
      unlockedUntil: null,
      isUnlocked: false,
      showRewardedAd: async () => ({ success: false, count: 0 }),
      refreshUnlockState: () => {},
      adsRequired: 5,
    }
  }
  return ctx
}
