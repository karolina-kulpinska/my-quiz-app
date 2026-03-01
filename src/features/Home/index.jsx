import React from 'react'
import { useDispatch } from 'react-redux'
import { useNavigate } from 'react-router-dom'
import { setEnglishQuiz } from './homeSlice'
import * as S from './styled'

function Home() {
  const dispatch = useDispatch()
  const navigate = useNavigate()

  const startQuiz = (subCategory) => {
    dispatch(setEnglishQuiz(subCategory))
    navigate('/quiz')
  }

  return (
    <S.HomeWrapper>
      <S.HeroSection>
        <S.Title>Twoja Nauka</S.Title>
        <S.Subtitle>Wybierz kategorię, aby rozpocząć trening</S.Subtitle>
      </S.HeroSection>

      <S.CategoryGrid>
        <S.CategoryCard onClick={() => startQuiz('grammar')}>
          <S.Icon>📝</S.Icon>
          <S.CategoryTitle>Gramatyka</S.CategoryTitle>
          <S.Description>Czasy, tryby i konstrukcje</S.Description>
        </S.CategoryCard>

        <S.CategoryCard onClick={() => startQuiz('vocabulary')}>
          <S.Icon>📚</S.Icon>
          <S.CategoryTitle>Słownictwo</S.CategoryTitle>
          <S.Description>Najważniejsze słowa i zwroty</S.Description>
        </S.CategoryCard>

        <S.CategoryCard onClick={() => startQuiz('all')}>
          <S.Icon>⚡</S.Icon>
          <S.CategoryTitle>English Mix</S.CategoryTitle>
          <S.Description>Wszystkie działy razem</S.Description>
        </S.CategoryCard>
      </S.CategoryGrid>
    </S.HomeWrapper>
  )
}

export default Home