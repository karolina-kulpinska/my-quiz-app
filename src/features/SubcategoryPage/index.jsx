import React, { useState, useCallback } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { useDispatch, useSelector } from 'react-redux'
import { setQuizQuestions, setQuizMeta } from '../Home/homeSlice'
import { selectCategories } from '../Home/homeSlice'
import { questionsDatabase } from '../../data/index'
import { getKnownIds, toggleKnown } from '../../utils/knownItems'
import * as S from './styled'

const FLAG_CDN = 'https://cdn.jsdelivr.net/gh/lipis/flag-icons@6.6.6/flags/4x3'

const CATEGORY_ICONS = { flags: '🏳️', historia: '📜', lektury: '📚', jezyk_polski: '✏️', anatomia: '🦴', bezpieczenstwo: '🛡️', granice_panstw: '🗺️', biologia: '🧬', informatyka: '💻', polscy_noblisci: '🏆', wynalazcy: '🔧', angielski: '🇬🇧', hiszpanski: '🇪🇸', fizyka: '⚛️', chemia: '🧪' }

function getItemId(q) {
  return q.id || q.flagCode || q.answer
}

function selectQuizQuestions(questions, knownIds, count = 15) {
  const known = questions.filter((q) => knownIds.has(getItemId(q)))
  const unknown = questions.filter((q) => !knownIds.has(getItemId(q)))

  const pool = []
  const unknownCount = Math.min(unknown.length, Math.ceil(count * 0.7))
  const knownCount = Math.min(known.length, count - unknownCount)

  const shuffledUnknown = [...unknown].sort(() => Math.random() - 0.5)
  const shuffledKnown = [...known].sort(() => Math.random() - 0.5)

  pool.push(...shuffledUnknown.slice(0, unknownCount))
  pool.push(...shuffledKnown.slice(0, knownCount))

  return [...pool].sort(() => Math.random() - 0.5).slice(0, count)
}

function SubcategoryPage() {
  const { id, subKey } = useParams()
  const navigate = useNavigate()
  const dispatch = useDispatch()
  const [knownIds, setKnownIdsState] = useState(() => getKnownIds(id, subKey))
  const [modalQuestion, setModalQuestion] = useState(null)

  const categories = useSelector(selectCategories)
  const category = categories.find((c) => String(c.id) === id)
  const subcategoryMeta = category?.subcategories?.find((s) => s.key === subKey)
  const subcategoryName = subcategoryMeta?.name || subKey

  const subjectData = questionsDatabase[id]
  const questions = subjectData?.[subKey] || []

  const handleToggleKnown = useCallback(
    (itemId) => {
      toggleKnown(id, subKey, itemId)
      setKnownIdsState(getKnownIds(id, subKey))
    },
    [id, subKey]
  )

  const handleStartQuiz = () => {
    const selected = selectQuizQuestions(questions, knownIds)
    if (selected.length === 0) {
      alert('Brak pytań w tej kategorii.')
      return
    }
    dispatch(setQuizQuestions(selected))
    dispatch(setQuizMeta({ categoryLabel: `${category?.name || id} – ${subcategoryName}` }))
    navigate('/quiz')
  }

  if (questions.length === 0) {
    return (
      <S.PageWrapper>
        <S.BackButton onClick={() => navigate(`/category/${id}`)}>← Wróć</S.BackButton>
        <p>Nie znaleziono pytań.</p>
      </S.PageWrapper>
    )
  }

  return (
    <S.PageWrapper>
      <S.BackButton onClick={() => navigate(`/category/${id}`)}>← Wróć</S.BackButton>
      <S.HeaderSection>
        <S.Icon>{CATEGORY_ICONS[id] || '📚'}</S.Icon>
        <S.Title>{subcategoryName}</S.Title>
      </S.HeaderSection>

      <S.StartSection>
        <S.StartBtn onClick={handleStartQuiz}>Start quiz (15 pytań)</S.StartBtn>
        <S.Hint>Zaznaczone pytania pojawiają się rzadziej w quizie.</S.Hint>
      </S.StartSection>

      <S.ListSection>
        <S.ListTitle>Lista nauki – do zaznaczenia</S.ListTitle>
        <S.ItemsGrid>
          {questions.map((q) => {
            const itemId = getItemId(q)
            const isKnown = knownIds.has(itemId)
            return (
              <S.ItemCard
                key={itemId}
                $isKnown={isKnown}
                onClick={() => setModalQuestion(q)}
              >
                <S.ItemTopContent>
                  {q.flagCode ? (
                    <S.ItemFlag src={`${FLAG_CDN}/${q.flagCode}.svg`} alt="" />
                  ) : (
                    <S.ItemQuestion>{q.question}</S.ItemQuestion>
                  )}
                </S.ItemTopContent>
                <S.ItemAnswerWrapper>
                  <S.ItemAnswer>{q.answer}</S.ItemAnswer>
                </S.ItemAnswerWrapper>
                <S.CheckLabel onClick={(e) => e.stopPropagation()}>
                  <input
                    type="checkbox"
                    checked={isKnown}
                    onChange={() => handleToggleKnown(itemId)}
                    title="do zaznaczenia"
                  />
                </S.CheckLabel>
              </S.ItemCard>
            )
          })}
        </S.ItemsGrid>

      {modalQuestion && (
        <S.ModalOverlay onClick={() => setModalQuestion(null)}>
          <S.ModalContent onClick={(e) => e.stopPropagation()}>
            <S.ModalClose onClick={() => setModalQuestion(null)}>×</S.ModalClose>
            {modalQuestion.flagCode && (
              <S.ModalFlag src={`${FLAG_CDN}/${modalQuestion.flagCode}.svg`} alt="" />
            )}
            <S.ModalQuestion>{modalQuestion.question}</S.ModalQuestion>
            <S.ModalAnswer>Odpowiedź: {modalQuestion.answer}</S.ModalAnswer>
            {modalQuestion.options && (
              <S.ModalOptions>
                {modalQuestion.options.map((opt, i) => (
                  <span key={i}>{opt}{i < modalQuestion.options.length - 1 ? ', ' : ''}</span>
                ))}
              </S.ModalOptions>
            )}
          </S.ModalContent>
        </S.ModalOverlay>
      )}
      </S.ListSection>
    </S.PageWrapper>
  )
}

export default SubcategoryPage
