import React, { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { useDispatch, useSelector } from 'react-redux'
import { setQuizQuestions, setQuizMeta } from '../Home/homeSlice'
import { selectCategories } from '../Home/homeSlice'
import { questionsDatabase } from '../../data/index'
import * as S from './styled'

const QUESTION_COUNTS = [10, 15, 20, 50]
const STORAGE_KEY = 'quizCustomQuizSelection'

function loadSavedSelection() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (!raw) return { subs: {}, count: 15 }
    const parsed = JSON.parse(raw)
    const subs = {}
    if (parsed.subs && typeof parsed.subs === 'object') {
      Object.entries(parsed.subs).forEach(([k, arr]) => {
        subs[k] = new Set(Array.isArray(arr) ? arr : [])
      })
    }
    return { subs, count: [10, 15, 20, 50].includes(parsed.count) ? parsed.count : 15 }
  } catch {
    return { subs: {}, count: 15 }
  }
}

function saveSelection(subs, count) {
  try {
    const toSave = {}
    Object.entries(subs).forEach(([k, set]) => {
      toSave[k] = Array.from(set)
    })
    localStorage.setItem(STORAGE_KEY, JSON.stringify({ subs: toSave, count }))
  } catch (e) {
    console.warn('Nie udało się zapisać wyboru quizu', e)
  }
}

function CustomQuizPage() {
  const navigate = useNavigate()
  const dispatch = useDispatch()
  const categories = useSelector(selectCategories)
  const [selectedSubs, setSelectedSubs] = useState(() => loadSavedSelection().subs)
  const [questionCount, setQuestionCount] = useState(() => loadSavedSelection().count)

  useEffect(() => {
    saveSelection(selectedSubs, questionCount)
  }, [selectedSubs, questionCount])

  const toggleSubcategory = (categoryId, subKey) => {
    setSelectedSubs((prev) => {
      const next = { ...prev }
      const set = new Set(next[categoryId] || [])
      if (set.has(subKey)) set.delete(subKey)
      else set.add(subKey)
      next[categoryId] = set
      return next
    })
  }

  const toggleCategory = (categoryId) => {
    const cat = categories.find((c) => c.id === categoryId)
    if (!cat?.subcategories) return
    const allKeys = cat.subcategories.map((s) => s.key)
    const currentSet = selectedSubs[categoryId] || new Set()
    const allSelected = allKeys.every((k) => currentSet.has(k))
    setSelectedSubs((prev) => {
      const next = { ...prev }
      next[categoryId] = allSelected ? new Set() : new Set(allKeys)
      return next
    })
  }

  const isSubSelected = (categoryId, subKey) => {
    return (selectedSubs[categoryId] || new Set()).has(subKey)
  }

  const isCategoryFullySelected = (categoryId) => {
    const cat = categories.find((c) => c.id === categoryId)
    if (!cat?.subcategories?.length) return false
    const set = selectedSubs[categoryId] || new Set()
    return cat.subcategories.every((s) => set.has(s.key))
  }

  const collectQuestions = () => {
    const all = []
    Object.entries(selectedSubs).forEach(([catId, subKeys]) => {
      const subjectData = questionsDatabase[catId]
      if (!subjectData || typeof subjectData !== 'object') return
      subKeys.forEach((subKey) => {
        const arr = subjectData[subKey]
        if (Array.isArray(arr)) all.push(...arr)
      })
    })
    return all
  }

  const handleStartQuiz = () => {
    const questions = collectQuestions()
    if (questions.length === 0) {
      alert('Zaznacz przynajmniej jedną podkategorię.')
      return
    }
    const shuffled = [...questions].sort(() => Math.random() - 0.5)
    const selected = shuffled.slice(0, Math.min(questionCount, questions.length))
    dispatch(setQuizQuestions(selected))
    dispatch(setQuizMeta({ categoryLabel: 'Quiz własny' }))
    navigate('/quiz')
  }

  const totalSelected = Object.values(selectedSubs).reduce(
    (acc, set) => acc + set.size,
    0
  )
  const totalQuestions = collectQuestions().length

  return (
    <S.PageWrapper>
      <S.BackButton onClick={() => navigate('/')}>← Wróć</S.BackButton>
      <S.HeaderSection>
        <S.Icon>🎯</S.Icon>
        <S.Title>Quiz własny</S.Title>
        <S.Description>
          Zaznacz kategorie i podkategorie, z których chcesz otrzymywać pytania.
        </S.Description>
      </S.HeaderSection>

      <S.QuestionCountSection>
        <S.SectionLabel>Liczba pytań w quizie:</S.SectionLabel>
        <S.CountButtons>
          {QUESTION_COUNTS.map((n) => (
            <S.CountBtn
              key={n}
              $active={questionCount === n}
              onClick={() => setQuestionCount(n)}
            >
              {n}
            </S.CountBtn>
          ))}
        </S.CountButtons>
      </S.QuestionCountSection>

      <S.CategoriesSection>
        <S.SectionLabel>Wybierz kategorie i podkategorie:</S.SectionLabel>
        <S.CategoryList>
          {categories.map((cat) => {
            const subs = cat.subcategories || []
            const hasQuestions = subs.some((s) => {
              const data = questionsDatabase[cat.id]?.[s.key]
              return Array.isArray(data) && data.length > 0
            })
            if (!hasQuestions) return null

            return (
              <S.CategoryBlock key={cat.id}>
                <S.CategoryHeader onClick={() => toggleCategory(cat.id)}>
                  <S.CategoryCheck
                    type="checkbox"
                    checked={isCategoryFullySelected(cat.id)}
                    onChange={() => toggleCategory(cat.id)}
                    onClick={(e) => e.stopPropagation()}
                  />
                  <S.CategoryIcon>{cat.icon}</S.CategoryIcon>
                  <S.CategoryName>{cat.name}</S.CategoryName>
                </S.CategoryHeader>
                <S.SubcategoryList>
                  {subs.map((sub) => {
                    const data = questionsDatabase[cat.id]?.[sub.key]
                    const count = Array.isArray(data) ? data.length : 0
                    if (count === 0) return null
                    return (
                      <S.SubcategoryRow key={sub.key}>
                        <S.SubCheck
                          type="checkbox"
                          checked={isSubSelected(cat.id, sub.key)}
                          onChange={() => toggleSubcategory(cat.id, sub.key)}
                        />
                        <S.SubLabel onClick={() => toggleSubcategory(cat.id, sub.key)}>
                          {sub.name}
                        </S.SubLabel>
                        <S.SubCount>{count} pytań</S.SubCount>
                      </S.SubcategoryRow>
                    )
                  })}
                </S.SubcategoryList>
              </S.CategoryBlock>
            )
          })}
        </S.CategoryList>
      </S.CategoriesSection>

      <S.FooterSection>
        <S.Summary>
          Wybrano {totalSelected} podkategorii • Łącznie {totalQuestions} pytań
        </S.Summary>
        <S.StartBtn onClick={handleStartQuiz} disabled={totalQuestions === 0}>
          Start quiz ({Math.min(questionCount, totalQuestions)} pytań)
        </S.StartBtn>
      </S.FooterSection>
    </S.PageWrapper>
  )
}

export default CustomQuizPage
