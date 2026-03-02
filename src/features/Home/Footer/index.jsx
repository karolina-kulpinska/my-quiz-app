import React from "react"
import { useNavigate } from "react-router-dom"
import * as S from "./styled"
import AdUnlock from "./AdUnlock"

function Footer() {
  const navigate = useNavigate()
  const currentYear = new Date().getFullYear()

  return (
    <S.FooterWrapper>
      <S.FooterContent>
        <AdUnlock />
        <S.FooterLinks>
          <S.FooterLink onClick={() => navigate('/progress')}>
            📊 Postępy
          </S.FooterLink>
          <S.FooterLink onClick={() => navigate('/regulamin')}>
            Regulamin
          </S.FooterLink>
          <S.FooterLink onClick={() => navigate('/polityka-prywatnosci')}>
            Polityka prywatności
          </S.FooterLink>
        </S.FooterLinks>
        <S.DeviceStatus>Dane przechowywane lokalnie na urządzeniu</S.DeviceStatus>
        <S.Copyright>
          © {currentYear} EduQuiz. Wszystkie prawa zastrzeżone.
        </S.Copyright>
      </S.FooterContent>
    </S.FooterWrapper>
  )
}

export default Footer