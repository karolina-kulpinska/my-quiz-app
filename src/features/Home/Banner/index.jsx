import React from "react"
import * as S from "./styled"
import Logo from "../Logo"

function Banner() {
  return (
    <S.BannerWrapper>
      <Logo />
      <S.Title>Twoja Wiedza, Twoja Potęga</S.Title>
      <S.Subtitle>
        Odkryj setki interaktywnych quizów, które pomogą Ci opanować dowolny temat.
      </S.Subtitle>
    </S.BannerWrapper>
  )
}

export default Banner