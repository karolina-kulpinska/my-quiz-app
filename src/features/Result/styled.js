import styled, { css } from "styled-components"

export const ResultWrapper = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: ${({ theme }) => theme.spacing(4)};
  background-color: ${({ theme }) => theme.colors.background};

  @media print {
    background: ${({ theme }) => theme.colors.white};
    padding: 0;
  }
`

export const ResultCard = styled.div`
  background: ${({ theme }) => theme.colors.surface};
  padding: ${({ theme }) => theme.spacing(4)};
  border-radius: 24px;
  text-align: center;
  width: 100%;
  max-width: 500px;
  margin-bottom: ${({ theme }) => theme.spacing(2.5)};
  box-shadow: ${({ theme }) => theme.shadows.card};
  border: 1px solid ${({ theme }) => theme.colors.grayLight};

  @media print {
    box-shadow: none;
    &.no-print {
      display: none;
    }
  }
`

export const ScoreCircle = styled.div`
  width: 100px;
  height: 100px;
  border-radius: 50%;
  margin: 0 auto ${({ theme }) => theme.spacing(2)};
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  border: 6px solid
    ${({ $isPassed, theme }) =>
      $isPassed ? theme.colors.success : theme.colors.error};
  color: ${({ $isPassed, theme }) =>
    $isPassed ? theme.colors.successDark : theme.colors.errorDark};
  box-shadow: ${({ $isPassed, theme }) =>
    $isPassed
      ? '0 0 25px rgba(72, 187, 120, 0.3)'
      : '0 0 25px rgba(231, 111, 81, 0.3)'};
`

export const Percentage = styled.span`
  font-size: 1.8rem;
  font-weight: 800;
`

export const Title = styled.h1`
  font-size: 1.5rem;
  margin-bottom: ${({ theme }) => theme.spacing(2.5)};
  color: ${({ theme }) => theme.colors.text};
`

export const ButtonGroup = styled.div`
  display: flex;
  gap: ${({ theme }) => theme.spacing(1.5)};

  @media print {
    display: none;
  }
`

export const ActionButton = styled.button`
  flex: 1;
  background: ${({ theme, $secondary }) =>
    $secondary ? theme.colors.white : theme.colors.primary};
  color: ${({ theme, $secondary }) =>
    $secondary ? theme.colors.primary : theme.colors.white};
  border: 2px solid ${({ theme }) => theme.colors.primary};
  padding: ${({ theme }) => theme.spacing(1.5)};
  border-radius: 12px;
  font-weight: 700;
  cursor: pointer;
  transition: all 0.25s ease;
  box-shadow: ${({ theme, $secondary }) =>
    $secondary ? 'none' : theme.shadows.sm};

  &:hover {
    opacity: 0.95;
    transform: translateY(-2px);
    box-shadow: ${({ theme, $secondary }) =>
      $secondary ? theme.shadows.sm : theme.shadows.glow};
  }
`

export const ReportSection = styled.div`
  width: 100%;
  max-width: 500px;
  text-align: left;
`

export const ReportTitle = styled.h3`
  margin-bottom: ${({ theme }) => theme.spacing(2)};
  color: ${({ theme }) => theme.colors.text};
`

export const ReportFlag = styled.img`
  width: 48px;
  height: 36px;
  object-fit: cover;
  border-radius: 4px;
  margin-bottom: ${({ theme }) => theme.spacing(1)};
  border: 2px solid ${({ theme }) => theme.colors.grayDark};
  box-shadow: 0 1px 4px rgba(38, 70, 83, 0.2);
`

export const ReportItem = styled.div`
  background: ${({ $isCorrect, theme }) =>
    $isCorrect ? theme.colors.successLight : theme.colors.errorLight};
  padding: ${({ theme }) => theme.spacing(1.5)};
  border-radius: 10px;
  margin-bottom: ${({ theme }) => theme.spacing(1.5)};
  border-left: 4px solid
    ${({ $isCorrect, theme }) =>
      $isCorrect ? theme.colors.success : theme.colors.error};
  page-break-inside: avoid;
`

export const ReportQuestion = styled.p`
  font-weight: 700;
  font-size: 0.9rem;
  color: ${({ theme }) => theme.colors.text};
  margin-bottom: ${({ theme }) => theme.spacing(0.5)};
`

export const ReportAnswer = styled.p`
  font-size: 0.8rem;
  color: ${({ theme }) => theme.colors.text};
`

export const CorrectMark = styled.span`
  color: ${({ theme }) => theme.colors.successDark};
  font-weight: 700;
`

export const ReportExplanation = styled.div`
  margin-top: ${({ theme }) => theme.spacing(1)};
  padding: ${({ theme }) => theme.spacing(1)};
  background: rgba(255, 255, 255, 0.4);
  border-radius: 6px;
  font-size: 0.85rem;
  color: ${({ theme }) => theme.colors.text};
  border-top: 1px dashed ${({ theme }) => theme.colors.grayDark};
  line-height: 1.4;
`