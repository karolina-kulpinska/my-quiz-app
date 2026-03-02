import React from "react"
import * as S from "./styled"

function Subcategories({ subcategories, onSelect }) {
  if (!subcategories || subcategories.length === 0) return null;

  return (
    <S.SubcategoriesGrid>
      {subcategories.map((sub) => (
        <S.SubcategoryButton 
          key={sub.id} 
          onClick={() => onSelect(sub.key ?? sub.name)}
        >
          {sub.name}
        </S.SubcategoryButton>
      ))}
    </S.SubcategoriesGrid>
  )
}

export default Subcategories