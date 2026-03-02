import React, { useEffect, useRef } from 'react'
import { AdMob, BannerAdSize, BannerAdPosition } from '@capacitor-community/admob'
import { Capacitor } from '@capacitor/core'
import { AD_CONFIG } from '../config/ads'
import { useAds } from '../context/AdContext'

function AdBanner() {
  const { isNative, adsReady, isUnlocked } = useAds()
  const shownRef = useRef(false)

  useEffect(() => {
    if (!isNative || !adsReady || isUnlocked) return

    let mounted = true
    ;(async () => {
      try {
        await AdMob.showBanner({
          adId: AD_CONFIG.BANNER_AD_ID,
          adSize: BannerAdSize.ADAPTIVE_BANNER,
          position: BannerAdPosition.TOP_CENTER,
          margin: 0,
          isTesting: AD_CONFIG.IS_TESTING,
        })
        if (mounted) shownRef.current = true
      } catch (e) {
        console.warn('Banner error:', e)
      }
    })()
    return () => {
      if (shownRef.current) {
        shownRef.current = false
        AdMob.removeBanner().catch(() => {})
      }
    }
  }, [isNative, adsReady, isUnlocked])

  return null
}

export default AdBanner
