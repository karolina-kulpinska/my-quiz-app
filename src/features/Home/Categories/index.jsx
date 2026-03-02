import React from "react"
import { useNavigate } from "react-router-dom"
import { useSelector, useDispatch } from "react-redux"
import { selectCategories, selectCategory, selectQuizResults } from "../homeSlice"
import * as S from "./styled"

function Categories() {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const categories = useSelector(selectCategories)
  const quizResults = useSelector(selectQuizResults)

  const handleCategoryClick = (id) => {
    dispatch(selectCategory(id));
    navigate(`/category/${id}`);
  };

  const handleCustomQuizClick = () => {
    navigate('/custom-quiz')
  }

  const handleProgressClick = () => {
    navigate('/progress')
  }

  return (
    <S.CategoriesGrid>
      <S.CategoryCard $isCustom onClick={handleCustomQuizClick}>
        <S.CategoryIcon>🎯</S.CategoryIcon>
        <S.CategoryTitle>Quiz własny</S.CategoryTitle>
        <S.CategoryInfo>Wybierz kategorie i liczbę pytań</S.CategoryInfo>
      </S.CategoryCard>
      <S.CategoryCard $isProgress onClick={handleProgressClick}>
        <S.CategoryIcon>📊</S.CategoryIcon>
        <S.CategoryTitle>Postępy</S.CategoryTitle>
        <S.CategoryInfo>
          {quizResults.length > 0
            ? `${quizResults.length} ostatnich wyników`
            : 'Ostatnie wyniki quizów'}
        </S.CategoryInfo>
      </S.CategoryCard>
      {categories.map((category) => (
        <S.CategoryCard 
          key={category.id}
          onClick={() => handleCategoryClick(category.id)}
        >
          <S.CategoryIcon>{category.icon}</S.CategoryIcon>
          <S.CategoryTitle>{category.name}</S.CategoryTitle>
          <S.CategoryInfo>{category.count} pytań</S.CategoryInfo>
        </S.CategoryCard>
      ))}
    </S.CategoriesGrid>
  )
}

export default Categories