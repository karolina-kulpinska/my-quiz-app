import React from "react"
import { useNavigate } from "react-router-dom"
import { useSelector, useDispatch } from "react-redux"
import { selectCategories, selectCategory } from "../homeSlice"
import * as S from "./styled"

function Categories() {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const categories = useSelector(selectCategories);

  const handleCategoryClick = (id) => {
    dispatch(selectCategory(id)); // Zapisujemy w Reduxie dla Sagi
    navigate(`/category/${id}`);   // Przechodzimy na nową stronę
  };

  return (
    <S.CategoriesGrid>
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