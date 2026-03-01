import React from "react";
import { useParams, useNavigate } from "react-router-dom";
import { useSelector, useDispatch } from "react-redux";
import { selectCategories, setQuizQuestions } from "../Home/homeSlice";
import { questionsDatabase } from "../../data/index.js";
import * as S from "./styled";
import Subcategories from "../Home/Subcategories";

function CategoryPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const categories = useSelector(selectCategories);
  
  const isAll = id === "all";
  const category = categories.find(c => c.id.toString() === id);

  const handleSubcategorySelect = (subName) => {
    console.log("Wybrano temat:", subName); 
    const subjectData = questionsDatabase[id];
    const fileName = subName.toLowerCase();

    if (subjectData && subjectData[fileName]) {
      dispatch(setQuizQuestions(subjectData[fileName]));
      navigate("/quiz");
    } else {
      console.log("Błąd: Nie znaleziono klucza:", fileName, "w folderze ID:", id);
      alert(`Błąd: Nie znaleziono danych dla "${fileName}"`);
    }
  };

  const startMixQuiz = () => {
    let allAvailable = [];
    Object.values(questionsDatabase).forEach(subjectFolder => {
      Object.values(subjectFolder).forEach(questionsArray => {
        allAvailable = [...allAvailable, ...questionsArray];
      });
    });
    const shuffled = [...allAvailable].sort(() => 0.5 - Math.random());
    dispatch(setQuizQuestions(shuffled.slice(0, 20)));
    navigate("/quiz");
  };

  if (!category && !isAll) return null;

  return (
    <S.PageWrapper>
      <S.BackButton onClick={() => navigate("/")}>← Back to menu</S.BackButton>
      <S.HeaderSection>
        <S.Icon>{isAll ? "🔥" : category?.icon}</S.Icon>
        <S.Title>{isAll ? "All Categories" : category?.name}</S.Title>
      </S.HeaderSection>

      <S.Content>
        {isAll ? (
          <S.AllAction>
            <S.Description>20 random questions from all categories.</S.Description>
            <S.StartBtn onClick={startMixQuiz}>START MIX</S.StartBtn>
          </S.AllAction>
        ) : (
          <>
            <S.SubTitle>Select a topic from {category?.name}:</S.SubTitle>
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