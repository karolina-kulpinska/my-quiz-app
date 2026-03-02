import React, { useState } from 'react'
import { useAds } from '../../../context/AdContext'
import * as S from './styled'

function AdUnlock() {
  const { isNative, isUnlocked, adsWatched, adsRequired, showRewardedAd, unlockedUntil } = useAds()
  const [loading, setLoading] = useState(false)

  if (!isNative) return null

  const handleWatchAd = async () => {
    setLoading(true)
    try {
      await showRewardedAd()
    } finally {
      setLoading(false)
    }
  }

  if (isUnlocked) {
    const ts = unlockedUntil || parseInt(localStorage.getItem('quizy_unlock_until') || 0, 10)
    const until = new Date(ts)
    return (
      <S.UnlockBadge>
        ✓ Odblokowano do {until.toLocaleDateString('pl-PL')} {until.toLocaleTimeString('pl-PL', { hour: '2-digit', minute: '2-digit' })}
      </S.UnlockBadge>
    )
  }

  return (
    <S.UnlockSection>
      <S.UnlockText>
        Obejrzyj {adsWatched}/{adsRequired} reklam, odblokuj na 24h
      </S.UnlockText>
      <S.UnlockBtn onClick={handleWatchAd} disabled={loading}>
        {loading ? 'Ładowanie…' : 'Obejrzyj reklamę'}
      </S.UnlockBtn>
    </S.UnlockSection>
  )
}

export default AdUnlock
