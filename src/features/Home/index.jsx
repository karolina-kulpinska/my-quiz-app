import React, { useEffect } from 'react'
import { useDispatch } from 'react-redux'
import { fetchQuizzes } from './homeSlice'
import Banner from './Banner'
import Categories from './Categories'
import Footer from './Footer'
import * as S from './styled'

function Home() {
  const dispatch = useDispatch()

  useEffect(() => {
    dispatch(fetchQuizzes())
  }, [dispatch])

  return (
    <S.HomeLayout>
      <S.BannerSection>
        <Banner />
      </S.BannerSection>
      <S.ContentSection>
        <S.Title>Wybierz kategorię</S.Title>
        <Categories />
      </S.ContentSection>
      <Footer />
    </S.HomeLayout>
  )
}

export default Home
