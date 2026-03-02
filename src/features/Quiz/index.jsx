import React, { useState } from 'react'
import { useSelector, useDispatch } from 'react-redux'
import { useNavigate } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { selectCurrentQuiz, selectQuizMeta } from '../Home/homeSlice'
import * as S from './styled'

function Quiz() {
  const navigate = useNavigate()
  const questions = useSelector(selectCurrentQuiz)
  const quizMeta = useSelector(selectQuizMeta)

  const [currentIndex, setCurrentIndex] = useState(0)
  const [score, setScore] = useState(0)
  const [selectedAnswer, setSelectedAnswer] = useState(null)
  const [isChecking, setIsChecking] = useState(false)
  const [userAnswers, setUserAnswers] = useState([])

  if (!questions || questions.length === 0) return null

  const currentQuestion = questions[currentIndex]
  const progress = (currentIndex / questions.length) * 100

  const handleAnswer = (option) => {
    if (isChecking) return
    setIsChecking(true)
    setSelectedAnswer(option)

    const isCorrect = option === currentQuestion.answer
    const answerData = {
      question: currentQuestion.question,
      flagCode: currentQuestion.flagCode,
      userAnswer: option,
      correctAnswer: currentQuestion.answer,
      explanation: currentQuestion.explanation,
      isCorrect,
    }

    const newHistory = [...userAnswers, answerData]
    setUserAnswers(newHistory)

    if (isCorrect) setScore((prev) => prev + 1)

    setTimeout(() => {
      if (currentIndex + 1 < questions.length) {
        setCurrentIndex(currentIndex + 1)
        setSelectedAnswer(null)
        setIsChecking(false)
      } else {
        navigate('/result', {
          state: {
            score: isCorrect ? score + 1 : score,
            total: questions.length,
            history: newHistory,
            categoryLabel: quizMeta?.categoryLabel || 'Quiz',
          },
        })
      }
    }, 1000) 
  }

  const getStatus = (option) => {
    if (!selectedAnswer) return null
    if (option === currentQuestion.answer) return 'correct'
    if (option === selectedAnswer && selectedAnswer !== currentQuestion.answer)
      return 'wrong'
    return null
  }

  return (
    <S.QuizWrapper>
      <S.Header>
        <S.HeaderInfo>
          <strong>{currentIndex + 1} / {questions.length}</strong>
          <S.ScoreBadge>Punkty: {score}</S.ScoreBadge>
        </S.HeaderInfo>
        <S.QuitBtn onClick={() => navigate('/')}>Wyjdź</S.QuitBtn>
      </S.Header>

      <S.ProgressBar>
        <S.ProgressFill
          initial={{ width: 0 }}
          animate={{ width: `${progress}%` }}
          transition={{ duration: 0.5 }}
        />
      </S.ProgressBar>

      <S.AnimationContainer>
        <AnimatePresence mode="wait">
          <S.AnimatedCard
            key={currentIndex}
            initial={{ x: 50, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            exit={{ x: -50, opacity: 0 }}
            transition={{ duration: 0.3 }}
          >
            {currentQuestion.flagCode ? (
              <S.FlagQuestionWrapper>
                <S.FlagImage
                  src={`https://cdn.jsdelivr.net/gh/lipis/flag-icons@6.6.6/flags/4x3/${currentQuestion.flagCode}.svg`}
                  alt="Flaga"
                  loading="eager"
                />
                <S.FlagQuestionText>{currentQuestion.question}</S.FlagQuestionText>
              </S.FlagQuestionWrapper>
            ) : (
              <S.QuestionText>{currentQuestion.question}</S.QuestionText>
            )}
            <S.OptionsGrid>
              {currentQuestion.options.map((option, index) => (
                <S.OptionButton
                  key={index}
                  onClick={() => handleAnswer(option)}
                  $status={getStatus(option)}
                  $hasSelected={!!selectedAnswer}
                  disabled={isChecking}
                >
                  {option}
                </S.OptionButton>
              ))}
            </S.OptionsGrid>
          </S.AnimatedCard>
        </AnimatePresence>
      </S.AnimationContainer>
    </S.QuizWrapper>
  )
}

export default Quiz