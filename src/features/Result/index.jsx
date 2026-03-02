import React, { useEffect, useRef } from "react"
import { useLocation, useNavigate } from "react-router-dom"
import { useDispatch } from "react-redux"
import { addQuizResult } from "../Home/homeSlice"
import * as S from "./styled"

function Result() {
  const location = useLocation()
  const navigate = useNavigate()
  const dispatch = useDispatch()
  const savedRef = useRef(false)

  const { score, total, history, categoryLabel } = location.state || { score: 0, total: 0, history: [], categoryLabel: 'Quiz' }

  useEffect(() => {
    if (total > 0 && !savedRef.current) {
      savedRef.current = true
      dispatch(addQuizResult({
        id: `result_${Date.now()}`,
        date: new Date().toISOString(),
        score,
        total,
        history,
        categoryLabel,
      }))
    }
  }, [dispatch, score, total, history, categoryLabel])
  const percent = Math.round((score / total) * 100);
  const isPassed = percent >= 50;

  const handleDownloadPDF = () => {
    window.print();
  };

  return (
    <S.ResultWrapper>
      <S.ResultCard className="no-print">
        <S.ScoreCircle $isPassed={isPassed}>
          <S.Percentage>{percent}%</S.Percentage>
          <span>wynik</span>
        </S.ScoreCircle>
        <S.Title>{isPassed ? "Gratulacje!" : "Spróbuj ponownie!"}</S.Title>
        
        <S.ButtonGroup>
          <S.ActionButton onClick={() => navigate("/")}>Menu Główne</S.ActionButton>
          <S.ActionButton $secondary onClick={handleDownloadPDF}>Pobierz PDF (Drukuj)</S.ActionButton>
        </S.ButtonGroup>
      </S.ResultCard>

      <S.ReportSection>
        <S.ReportTitle>Raport odpowiedzi:</S.ReportTitle>
        {history.map((item, index) => (
          <S.ReportItem key={index} $isCorrect={item.isCorrect}>
            {item.flagCode && (
              <S.ReportFlag
                src={`https://cdn.jsdelivr.net/gh/lipis/flag-icons@6.6.6/flags/4x3/${item.flagCode}.svg`}
                alt=""
              />
            )}
            <S.ReportQuestion>{index + 1}. {item.question}</S.ReportQuestion>
            <S.ReportAnswer>
              Twoja: <strong>{item.userAnswer}</strong> 
              {!item.isCorrect && <> | Poprawna: <S.CorrectMark>{item.correctAnswer}</S.CorrectMark></>}
            </S.ReportAnswer>
            
            {item.explanation && (
              <S.ReportExplanation>
                <strong>Wyjaśnienie:</strong> {item.explanation}
              </S.ReportExplanation>
            )}
          </S.ReportItem>
        ))}
      </S.ReportSection>
    </S.ResultWrapper>
  )
}

export default Result