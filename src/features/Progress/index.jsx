import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useSelector, useDispatch } from 'react-redux'
import { selectQuizResults, clearQuizResults } from '../Home/homeSlice'
import * as S from './styled'

const FLAG_CDN = 'https://cdn.jsdelivr.net/gh/lipis/flag-icons@6.6.6/flags/4x3'

function formatDate(isoStr) {
  const d = new Date(isoStr)
  return d.toLocaleDateString('pl-PL', {
    day: '2-digit',
    month: '2-digit',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  })
}

function ProgressPage() {
  const navigate = useNavigate()
  const dispatch = useDispatch()
  const results = useSelector(selectQuizResults)
  const [expandedId, setExpandedId] = useState(null)
  const [showResetModal, setShowResetModal] = useState(false)

  const avgPercent = results.length > 0
    ? Math.round(results.reduce((acc, r) => acc + r.percent, 0) / results.length)
    : 0
  const totalQuizzes = results.length
  const totalCorrect = results.reduce((acc, r) => acc + r.score, 0)
  const totalQuestions = results.reduce((acc, r) => acc + r.total, 0)

  const handleReset = () => {
    dispatch(clearQuizResults())
    setShowResetModal(false)
    setExpandedId(null)
  }

  return (
    <S.PageWrapper>
      <S.BackButton onClick={() => navigate('/')}>← Wróć</S.BackButton>
      <S.HeaderSection>
        <S.Icon>📊</S.Icon>
        <S.Title>Postępy</S.Title>
        <S.Description>
          Twoje wyniki quizów są zapisywane lokalnie na urządzeniu.
        </S.Description>
      </S.HeaderSection>

      {results.length > 0 ? (
        <>
          <S.ResetSection>
            <S.ResetBtn onClick={() => setShowResetModal(true)}>
              🗑️ Resetuj wyniki
            </S.ResetBtn>
          </S.ResetSection>
          <S.StatsSection>
            <S.StatCard>
              <S.StatValue>{totalQuizzes}</S.StatValue>
              <S.StatLabel>Quizów rozwiązano</S.StatLabel>
            </S.StatCard>
            <S.StatCard>
              <S.StatValue>{totalCorrect}/{totalQuestions}</S.StatValue>
              <S.StatLabel>Poprawnych odpowiedzi</S.StatLabel>
            </S.StatCard>
            <S.StatCard>
              <S.StatValue>{avgPercent}%</S.StatValue>
              <S.StatLabel>Średni wynik</S.StatLabel>
            </S.StatCard>
          </S.StatsSection>
          <S.ResultsSection>
            <S.SectionLabel>Historia wyników</S.SectionLabel>
            <S.ResultsList>
              {results.map((r) => (
                <S.ResultCard
                  key={r.id}
                  $isPassed={r.percent >= 50}
                  onClick={() => setExpandedId(expandedId === r.id ? null : r.id)}
                >
                  <S.ResultCardHeader>
                    <S.ResultLeft>
                      <S.ResultCategory>{r.categoryLabel}</S.ResultCategory>
                      <S.ResultDate>{formatDate(r.date)}</S.ResultDate>
                    </S.ResultLeft>
                    <S.ResultScore>
                      <S.ResultPercent $isPassed={r.percent >= 50}>{r.percent}%</S.ResultPercent>
                      <S.ResultDetail>{r.score} / {r.total}</S.ResultDetail>
                    </S.ResultScore>
                  </S.ResultCardHeader>
                  {expandedId === r.id && r.history?.length > 0 && (
                    <S.ReportExpand onClick={(e) => e.stopPropagation()}>
                      <S.ReportExpandTitle>Co było dobrze, co źle:</S.ReportExpandTitle>
                      {r.history.map((item, idx) => (
                        <S.ReportItem key={idx} $isCorrect={item.isCorrect}>
                          {item.flagCode && (
                            <S.ReportFlag
                              src={`${FLAG_CDN}/${item.flagCode}.svg`}
                              alt=""
                            />
                          )}
                          <S.ReportQuestion>{idx + 1}. {item.question}</S.ReportQuestion>
                          <S.ReportAnswer>
                            Twoja: <strong>{item.userAnswer}</strong>
                            {!item.isCorrect && (
                              <> | Poprawna: <strong style={{ color: '#2d7a3e' }}>{item.correctAnswer}</strong></>
                            )}
                          </S.ReportAnswer>
                          {item.explanation && (
                            <S.ReportAnswer style={{ marginTop: 8, fontStyle: 'italic' }}>
                              Wyjaśnienie: {item.explanation}
                            </S.ReportAnswer>
                          )}
                        </S.ReportItem>
                      ))}
                    </S.ReportExpand>
                  )}
                  {expandedId !== r.id && r.history?.length > 0 && (
                    <S.ExpandHint>Kliknij, aby zobaczyć szczegóły</S.ExpandHint>
                  )}
                </S.ResultCard>
              ))}
            </S.ResultsList>
          </S.ResultsSection>
        </>
      ) : (
        <S.EmptyState>
          <S.EmptyIcon>📝</S.EmptyIcon>
          <S.EmptyText>Brak zapisanych wyników</S.EmptyText>
          <S.EmptyHint>Rozwiąż quiz, aby zobaczyć tutaj swoje postępy.</S.EmptyHint>
          <S.StartBtn onClick={() => navigate('/')}>Przejdź do quizów</S.StartBtn>
        </S.EmptyState>
      )}

      {showResetModal && (
        <S.ModalOverlay onClick={() => setShowResetModal(false)}>
          <S.ModalContent onClick={(e) => e.stopPropagation()}>
            <S.ModalTitle>Czy na pewno?</S.ModalTitle>
            <S.ModalText>
              Ta operacja jest nieodwracalna. Wszystkie zapisane wyniki quizów zostaną trwale usunięte.
            </S.ModalText>
            <S.ModalButtons>
              <S.ModalBtn onClick={() => setShowResetModal(false)}>Anuluj</S.ModalBtn>
              <S.ModalBtn $danger onClick={handleReset}>Tak, resetuj</S.ModalBtn>
            </S.ModalButtons>
          </S.ModalContent>
        </S.ModalOverlay>
      )}
    </S.PageWrapper>
  )
}

export default ProgressPage
