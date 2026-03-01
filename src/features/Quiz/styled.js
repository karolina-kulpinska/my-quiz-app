import styled, { css, keyframes } from 'styled-components'
import { motion } from 'framer-motion'

const shake = keyframes`
  0% { transform: translateX(0); }
  25% { transform: translateX(-5px); }
  50% { transform: translateX(5px); }
  75% { transform: translateX(-5px); }
  100% { transform: translateX(0); }
`

export const QuizWrapper = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: ${({ theme }) => theme.spacing(2)};
  min-height: 100vh;
  background-color: ${({ theme }) => theme.colors.background};
  overflow-x: hidden;
`

export const Header = styled.header`
  width: 100%;
  max-width: 500px;
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-top: ${({ theme }) => theme.spacing(2)};
`

export const HeaderInfo = styled.div`
  display: flex;
  align-items: center;
  gap: 15px;
`

export const ScoreBadge = styled.span`
  background: ${({ theme }) => theme.colors.infoLight};
  color: ${({ theme }) => theme.colors.info};
  padding: 4px 12px;
  border-radius: 20px;
  font-weight: 700;
  font-size: 0.9rem;
`

export const QuitBtn = styled.button`
  background: none;
  border: 1px solid ${({ theme }) => theme.colors.grayDark};
  padding: 6px 12px;
  border-radius: 8px;
  cursor: pointer;
  font-size: 0.8rem;
`

export const ProgressBar = styled.div`
  width: 100%;
  max-width: 500px;
  height: 6px;
  background: ${({ theme }) => theme.colors.grayMedium};
  border-radius: 10px;
  margin: ${({ theme }) => theme.spacing(2)} 0 ${({ theme }) => theme.spacing(3)};
  overflow: hidden;
`

export const ProgressFill = styled(motion.div)`
  height: 100%;
  background: ${({ theme }) => theme.colors.primary};
`

export const AnimationContainer = styled.div`
  width: 100%;
  max-width: 500px;
  position: relative;
`

export const AnimatedCard = styled(motion.div)`
  background: ${({ theme }) => theme.colors.surface};
  padding: ${({ theme }) => theme.spacing(4)};
  border-radius: 20px;
  box-shadow: 0 4px 15px rgba(0, 0, 0, 0.05);
  width: 100%;
`

export const QuestionText = styled.h2`
  font-size: 1.25rem;
  color: ${({ theme }) => theme.colors.text};
  margin-bottom: ${({ theme }) => theme.spacing(4)};
`

export const OptionsGrid = styled.div`
  display: grid;
  gap: ${({ theme }) => theme.spacing(1.5)};
`

export const OptionButton = styled.button`
  background: ${({ theme }) => theme.colors.surface};
  border: 2px solid ${({ theme }) => theme.colors.grayLight};
  padding: ${({ theme }) => theme.spacing(2)};
  border-radius: 12px;
  font-size: 1rem;
  font-weight: 600;
  cursor: pointer;
  text-align: left;
  transition: 0.2s;
  color: ${({ theme }) => theme.colors.text};

  &:disabled {
    cursor: default;
  }

  ${({ $status, theme }) =>
    $status === 'correct' &&
    css`
      background: ${theme.colors.successLight};
      border-color: ${theme.colors.success};
      color: ${theme.colors.successDark};
    `}

  ${({ $status, theme }) =>
    $status === 'wrong' &&
    css`
      background: ${theme.colors.errorLight};
      border-color: ${theme.colors.error};
      color: ${theme.colors.errorDark};
      animation: ${shake} 0.4s linear;
    `}

  ${({ $hasSelected, $status }) =>
    $hasSelected &&
    !$status &&
    css`
      opacity: 0.4;
    `}
`

export const ExplanationWrapper = styled(motion.div)`
  margin-top: ${({ theme }) => theme.spacing(3)};
  padding-top: ${({ theme }) => theme.spacing(2)};
  border-top: 1px solid ${({ theme }) => theme.colors.grayLight};
  overflow: hidden; /* Potrzebne do animacji height */
  text-align: left;
`

export const ExplanationTitle = styled.h4`
  color: ${({ theme }) => theme.colors.primary};
  font-size: 0.9rem;
  margin-bottom: ${({ theme }) => theme.spacing(1)};
  text-transform: uppercase;
  letter-spacing: 1px;
`

export const ExplanationText = styled.p`
  color: ${({ theme }) => theme.colors.text};
  font-size: 0.95rem;
  line-height: 1.5;
  background: ${({ theme }) => theme.colors.background};
  padding: ${({ theme }) => theme.spacing(2)};
  border-radius: 8px;
`