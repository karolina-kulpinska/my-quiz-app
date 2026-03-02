import styled from 'styled-components'

export const PageWrapper = styled.div`
  background-color: ${({ theme }) => theme.colors.background};
  min-height: 100vh;
  padding: ${({ theme }) => theme.spacing(4)};
  display: flex;
  flex-direction: column;
  align-items: center;

  @media (max-width: ${({ theme }) => theme.breakpoints.sm}) {
    padding: ${({ theme }) => theme.spacing(2)};
  }
`

export const BackButton = styled.button`
  align-self: flex-start;
  background: none;
  border: none;
  color: ${({ theme }) => theme.colors.primary};
  font-size: 1.1rem;
  font-weight: 700;
  cursor: pointer;
  margin-bottom: ${({ theme }) => theme.spacing(4)};
  transition: opacity 0.2s;

  &:hover {
    opacity: 0.7;
  }
`

export const HeaderSection = styled.header`
  text-align: center;
  margin-bottom: ${({ theme }) => theme.spacing(5)};
`

export const Icon = styled.div`
  font-size: 4rem;
  margin-bottom: ${({ theme }) => theme.spacing(2)};
`

export const Title = styled.h1`
  font-size: 2.2rem;
  color: ${({ theme }) => theme.colors.text};
  margin: 0 0 ${({ theme }) => theme.spacing(2)};

  @media (max-width: ${({ theme }) => theme.breakpoints.sm}) {
    font-size: 1.6rem;
  }
`

export const Description = styled.p`
  font-size: 1rem;
  color: ${({ theme }) => theme.colors.gray};
  max-width: 480px;
  margin: 0 auto;
  line-height: 1.5;
`

export const StatsSection = styled.section`
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: ${({ theme }) => theme.spacing(3)};
  width: 100%;
  max-width: ${({ theme }) => theme.breakpoints.tv};
  margin-bottom: ${({ theme }) => theme.spacing(5)};

  @media (max-width: ${({ theme }) => theme.breakpoints.sm}) {
    grid-template-columns: 1fr;
  }
`

export const StatCard = styled.div`
  background: ${({ theme }) => theme.colors.surface};
  padding: ${({ theme }) => theme.spacing(4)};
  border-radius: 16px;
  text-align: center;
  box-shadow: ${({ theme }) => theme.shadows.sm};
  border: 1px solid ${({ theme }) => theme.colors.grayLight};
`

export const StatValue = styled.div`
  font-size: 1.8rem;
  font-weight: 800;
  color: ${({ theme }) => theme.colors.primary};
  margin-bottom: ${({ theme }) => theme.spacing(1)};
`

export const StatLabel = styled.div`
  font-size: 0.9rem;
  color: ${({ theme }) => theme.colors.gray};
`

export const ResultsSection = styled.section`
  width: 100%;
  max-width: ${({ theme }) => theme.breakpoints.tv};
`

export const SectionLabel = styled.h3`
  font-size: 1.1rem;
  font-weight: 700;
  color: ${({ theme }) => theme.colors.text};
  margin: 0 0 ${({ theme }) => theme.spacing(3)};
`

export const ResultsList = styled.div`
  display: flex;
  flex-direction: column;
  gap: ${({ theme }) => theme.spacing(2)};
`

export const ResultCard = styled.div`
  display: flex;
  flex-direction: column;
  padding: ${({ theme }) => theme.spacing(3)};
  background: ${({ theme }) => theme.colors.surface};
  border-radius: 12px;
  border: 1px solid ${({ theme }) => theme.colors.grayLight};
  border-left: 4px solid ${({ $isPassed, theme }) => $isPassed ? theme.colors.primary : '#e53e3e'};
  cursor: pointer;
  transition: box-shadow 0.2s;

  &:hover {
    box-shadow: 0 4px 12px rgba(0, 0, 0, 0.08);
  }
`

export const ResultCardHeader = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
`

export const ResultLeft = styled.div``

export const ResultCategory = styled.div`
  font-weight: 600;
  color: ${({ theme }) => theme.colors.text};
  margin-bottom: ${({ theme }) => theme.spacing(0.5)};
`

export const ResultDate = styled.div`
  font-size: 0.85rem;
  color: ${({ theme }) => theme.colors.gray};
`

export const ResultScore = styled.div`
  text-align: right;
`

export const ResultPercent = styled.div`
  font-size: 1.5rem;
  font-weight: 800;
  color: ${({ $isPassed }) => $isPassed ? '#2d7a3e' : '#e53e3e'};
`

export const ResultDetail = styled.div`
  font-size: 0.9rem;
  color: ${({ theme }) => theme.colors.gray};
`

export const EmptyState = styled.div`
  text-align: center;
  padding: ${({ theme }) => theme.spacing(6)};
`

export const EmptyIcon = styled.div`
  font-size: 4rem;
  margin-bottom: ${({ theme }) => theme.spacing(2)};
  opacity: 0.6;
`

export const EmptyText = styled.p`
  font-size: 1.2rem;
  font-weight: 600;
  color: ${({ theme }) => theme.colors.text};
  margin: 0 0 ${({ theme }) => theme.spacing(1)};
`

export const EmptyHint = styled.p`
  font-size: 0.95rem;
  color: ${({ theme }) => theme.colors.gray};
  margin: 0 0 ${({ theme }) => theme.spacing(4)};
`

export const StartBtn = styled.button`
  background: ${({ theme }) => theme.colors.primary};
  color: ${({ theme }) => theme.colors.white};
  border: none;
  padding: ${({ theme }) => theme.spacing(2)} ${({ theme }) => theme.spacing(6)};
  border-radius: 50px;
  font-size: 1rem;
  font-weight: 700;
  cursor: pointer;
  transition: all 0.2s;

  &:hover {
    transform: scale(1.05);
  }
`

export const ResetSection = styled.div`
  width: 100%;
  max-width: ${({ theme }) => theme.breakpoints.tv};
  margin-bottom: ${({ theme }) => theme.spacing(4)};
  text-align: right;
`

export const ResetBtn = styled.button`
  background: transparent;
  color: #e53e3e;
  border: 2px solid #e53e3e;
  padding: ${({ theme }) => theme.spacing(1.5)} ${({ theme }) => theme.spacing(4)};
  border-radius: 12px;
  font-size: 0.95rem;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.2s;

  &:hover {
    background: #e53e3e;
    color: white;
  }
`

export const ModalOverlay = styled.div`
  position: fixed;
  inset: 0;
  background: rgba(0, 0, 0, 0.5);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 1000;
  padding: ${({ theme }) => theme.spacing(2)};
`

export const ModalContent = styled.div`
  background: white;
  border-radius: 16px;
  padding: ${({ theme }) => theme.spacing(4)};
  max-width: 400px;
  width: 100%;
  box-shadow: 0 20px 40px rgba(0, 0, 0, 0.2);
`

export const ModalTitle = styled.h3`
  margin: 0 0 ${({ theme }) => theme.spacing(2)};
  color: ${({ theme }) => theme.colors.text};
  font-size: 1.2rem;
`

export const ModalText = styled.p`
  margin: 0 0 ${({ theme }) => theme.spacing(4)};
  color: ${({ theme }) => theme.colors.gray};
  line-height: 1.5;
`

export const ModalButtons = styled.div`
  display: flex;
  gap: ${({ theme }) => theme.spacing(2)};
  justify-content: flex-end;
`

export const ModalBtn = styled.button`
  padding: ${({ theme }) => theme.spacing(1.5)} ${({ theme }) => theme.spacing(4)};
  border-radius: 12px;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.2s;

  ${({ $danger }) =>
    $danger
      ? `
    background: #e53e3e;
    color: white;
    border: none;
    &:hover { background: #c53030; }
  `
      : `
    background: #e2e8f0;
    color: #4a5568;
    border: none;
    &:hover { background: #cbd5e0; }
  `}
`

export const ReportExpand = styled.div`
  margin-top: ${({ theme }) => theme.spacing(3)};
  padding-top: ${({ theme }) => theme.spacing(3)};
  border-top: 1px solid ${({ theme }) => theme.colors.grayLight};
`

export const ReportExpandTitle = styled.div`
  font-size: 0.9rem;
  font-weight: 700;
  color: ${({ theme }) => theme.colors.text};
  margin-bottom: ${({ theme }) => theme.spacing(2)};
`

export const ReportItem = styled.div`
  background: ${({ $isCorrect, theme }) =>
    $isCorrect ? 'rgba(72, 187, 120, 0.15)' : 'rgba(229, 62, 62, 0.15)'};
  padding: ${({ theme }) => theme.spacing(1.5)};
  border-radius: 10px;
  margin-bottom: ${({ theme }) => theme.spacing(1.5)};
  border-left: 4px solid ${({ $isCorrect }) => ($isCorrect ? '#2d7a3e' : '#e53e3e')};
`

export const ReportQuestion = styled.p`
  font-weight: 600;
  font-size: 0.9rem;
  color: ${({ theme }) => theme.colors.text};
  margin: 0 0 ${({ theme }) => theme.spacing(0.5)};
`

export const ReportAnswer = styled.p`
  font-size: 0.85rem;
  color: ${({ theme }) => theme.colors.gray};
  margin: 0;
`

export const ReportFlag = styled.img`
  width: 48px;
  height: 36px;
  object-fit: cover;
  border-radius: 4px;
  margin-bottom: ${({ theme }) => theme.spacing(1)};
  border: 2px solid ${({ theme }) => theme.colors.grayLight};
`

export const ExpandHint = styled.span`
  font-size: 0.8rem;
  color: ${({ theme }) => theme.colors.gray};
  margin-top: ${({ theme }) => theme.spacing(1)};
  display: block;
`
