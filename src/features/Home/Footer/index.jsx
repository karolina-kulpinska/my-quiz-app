import React from "react"
import { useNavigate } from "react-router-dom"
import * as S from "./styled"

function Footer() {
  const navigate = useNavigate()
  const currentYear = new Date().getFullYear()

  return (
    <S.FooterWrapper>
      <S.FooterContent>
        <S.FooterLinks>
          <S.FooterLink onClick={() => navigate('/progress')}>
            📊 Postępy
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