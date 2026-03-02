import React from "react";
import { useParams, useNavigate } from "react-router-dom";
import { useSelector, useDispatch } from "react-redux";
import { selectCategories, setQuizQuestions, setQuizMeta } from "../Home/homeSlice";
import { questionsDatabase } from "../../data/index.js";
import * as S from "./styled";
import Subcategories from "../Home/Subcategories";

function CategoryPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const categories = useSelector(selectCategories);
  
  const isAll = id === "all";
  const category = categories.find((c) => String(c.id) === id);

  const handleSubcategorySelect = (subKey) => {
    const key = subKey.toLowerCase();
    const category = categories.find((c) => String(c.id) === id);

    if (category?.hasLearningList) {
      navigate(`/category/${id}/${key}`);
    } else {
      const subjectData = questionsDatabase[id];
      if (subjectData && subjectData[key]) {
        const allQuestions = subjectData[key];
        const shuffled = [...allQuestions].sort(() => Math.random() - 0.5);
        dispatch(setQuizQuestions(shuffled.slice(0, 15)));
        const subName = category?.subcategories?.find((s) => s.key === key)?.name || key;
        dispatch(setQuizMeta({ categoryLabel: `${category?.name || id} – ${subName}` }));
        navigate("/quiz");
      } else {
        alert(`Błąd: Nie znaleziono danych dla "${subKey}"`);
      }
    }
  };

  const startMixQuiz = () => {
    let allAvailable = [];
    Object.values(questionsDatabase).forEach((subjectFolder) => {
      if (Array.isArray(subjectFolder)) {
        allAvailable = [...allAvailable, ...subjectFolder];
      } else {
        Object.values(subjectFolder).forEach((questionsArray) => {
          allAvailable = [...allAvailable, ...questionsArray];
        });
      }
    });
    const shuffled = [...allAvailable].sort(() => Math.random() - 0.5);
    dispatch(setQuizQuestions(shuffled.slice(0, 15)));
    dispatch(setQuizMeta({ categoryLabel: 'Mix wszystkich kategorii' }));
    navigate("/quiz");
  };

  if (!category && !isAll) return null;

  return (
    <S.PageWrapper>
      <S.BackButton onClick={() => navigate("/")}>← Wróć</S.BackButton>
      <S.HeaderSection>
        <S.Icon>{isAll ? "🔥" : category?.icon}</S.Icon>
        <S.Title>{isAll ? "Wszystkie kategorie" : category?.name}</S.Title>
      </S.HeaderSection>

      <S.Content>
        {isAll ? (
          <S.AllAction>
            <S.Description>15 losowych pytań ze wszystkich kategorii.</S.Description>
            <S.StartBtn onClick={startMixQuiz}>START MIX</S.StartBtn>
          </S.AllAction>
        ) : (
          <>
            <S.SubTitle>Wybierz temat z {category?.name}:</S.SubTitle>
            <Subcategories 
              subcategories={category.subcategories} 
              onSelect={handleSubcategorySelect} 
            />
          </>
        )}
      </S.Content>
    </S.PageWrapper>
  );
}

export default CategoryPage;