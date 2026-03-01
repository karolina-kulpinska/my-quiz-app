import React from "react"
import * as S from "./styled"

function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <S.FooterWrapper>
      <S.FooterContent>
        <S.DeviceStatus>Dane przechowywane lokalnie na urządzeniu</S.DeviceStatus>
        <S.Copyright>
          © {currentYear} EduQuiz. Wszystkie prawa zastrzeżone.
        </S.Copyright>
      </S.FooterContent>
    </S.FooterWrapper>
  )
}

export default Footer