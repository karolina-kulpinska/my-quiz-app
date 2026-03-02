import React from "react"
import * as S from "./styled"

function Logo() {
  return (
    <S.LogoWrapper onClick={() => window.location.hash = "#/"}>
      <S.LogoIcon viewBox="0 0 48 48" fill="none">
        <circle cx="24" cy="24" r="20" stroke="currentColor" strokeWidth="2.5" fill="rgba(255,255,255,0.2)" />
        <path
          d="M16 24l6 6 12-14"
          stroke="currentColor"
          strokeWidth="3"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </S.LogoIcon>
      <S.LogoText>QuizY</S.LogoText>
    </S.LogoWrapper>
  )
}

export default Logo
