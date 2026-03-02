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
  font-size: 1rem;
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
  margin-bottom: ${({ theme }) => theme.spacing(4)};
`

export const Icon = styled.div`
  font-size: 3rem;
  margin-bottom: ${({ theme }) => theme.spacing(2)};
`

export const Title = styled.h1`
  font-size: 1.75rem;
  color: ${({ theme }) => theme.colors.text};
  margin: 0;
`

export const StartSection = styled.div`
  text-align: center;
  margin-bottom: ${({ theme }) => theme.spacing(5)};
`

export const StartBtn = styled.button`
  background: ${({ theme }) => theme.colors.primary};
  color: ${({ theme }) => theme.colors.white};
  border: none;
  padding: ${({ theme }) => theme.spacing(2)} ${({ theme }) => theme.spacing(6)};
  border-radius: 12px;
  font-size: 1.1rem;
  font-weight: 700;
  cursor: pointer;
  box-shadow: ${({ theme }) => theme.shadows.sm};
  transition: all 0.2s;

  &:hover {
    transform: translateY(-2px);
    box-shadow: ${({ theme }) => theme.shadows.glow};
  }
`

export const Hint = styled.p`
  font-size: 0.85rem;
  color: ${({ theme }) => theme.colors.gray};
  margin-top: ${({ theme }) => theme.spacing(1)};
`

export const ListSection = styled.section`
  width: 100%;
  max-width: 800px;
`

export const ListTitle = styled.h2`
  font-size: 1.1rem;
  color: ${({ theme }) => theme.colors.text};
  margin-bottom: ${({ theme }) => theme.spacing(3)};
  text-align: center;
`

export const ItemsGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(110px, 1fr));
  grid-auto-rows: minmax(130px, auto);
  gap: ${({ theme }) => theme.spacing(1)};
  align-items: stretch;
`

export const ItemCard = styled.div`
  background: ${({ theme }) => theme.colors.surface};
  border-radius: 10px;
  padding: ${({ theme }) => theme.spacing(1)};
  display: flex;
  flex-direction: column;
  align-items: center;
  border: 2px solid ${({ $isKnown, theme }) => ($isKnown ? theme.colors.success : theme.colors.grayLight)};
  box-shadow: ${({ theme }) => theme.shadows.sm};
  transition: all 0.2s;
  cursor: pointer;
  position: relative;
  min-height: 130px;

  &:hover {
    box-shadow: ${({ theme }) => theme.shadows.md};
  }
`

export const ItemTopContent = styled.div`
  height: 2.2em;
  min-height: 2.2em;
  display: flex;
  align-items: center;
  justify-content: center;
  width: 100%;
  flex-shrink: 0;
`

export const ItemQuestion = styled.span`
  font-size: 0.8rem;
  color: ${({ theme }) => theme.colors.gray};
  text-align: center;
  line-height: 1.3;
  width: 100%;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
  text-overflow: ellipsis;
`

export const ItemFlag = styled.img`
  width: 48px;
  height: 36px;
  object-fit: cover;
  border-radius: 4px;
  border: 1px solid ${({ theme }) => theme.colors.grayDark};
`

export const ItemAnswerWrapper = styled.div`
  height: 2.2em;
  min-height: 2.2em;
  display: flex;
  align-items: center;
  justify-content: center;
  width: 100%;
  flex-shrink: 0;
  margin-top: 6px;
`

export const ItemAnswer = styled.span`
  font-size: 0.9rem;
  font-weight: 600;
  color: ${({ theme }) => theme.colors.text};
  text-align: center;
  width: 100%;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
  text-overflow: ellipsis;
  line-height: 1.3;
`

export const CheckLabel = styled.label`
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 4px;
  font-size: 0.8rem;
  color: ${({ theme }) => theme.colors.gray};
  cursor: pointer;
  flex-shrink: 0;
  margin-top: auto;
  padding-top: 3px;

  input {
    cursor: pointer;
    width: 22px;
    height: 22px;
    accent-color: ${({ theme }) => theme.colors.primary};
    flex-shrink: 0;
  }
`

export const ModalOverlay = styled.div`
  position: fixed;
  inset: 0;
  background: rgba(38, 70, 83, 0.5);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 1000;
  padding: ${({ theme }) => theme.spacing(2)};
  backdrop-filter: blur(4px);
`

export const ModalContent = styled.div`
  background: ${({ theme }) => theme.colors.surface};
  border-radius: 16px;
  padding: ${({ theme }) => theme.spacing(4)};
  padding-right: ${({ theme }) => theme.spacing(6)};
  max-width: 500px;
  width: 100%;
  max-height: 90vh;
  overflow-y: auto;
  position: relative;
  box-shadow: ${({ theme }) => theme.shadows.xl};
  border: 2px solid ${({ theme }) => theme.colors.grayLight};
`

export const ModalClose = styled.button`
  position: absolute;
  top: ${({ theme }) => theme.spacing(1.5)};
  right: ${({ theme }) => theme.spacing(1.5)};
  background: ${({ theme }) => theme.colors.surface};
  border: 2px solid ${({ theme }) => theme.colors.grayLight};
  font-size: 1.5rem;
  line-height: 1;
  color: ${({ theme }) => theme.colors.gray};
  cursor: pointer;
  padding: 0;
  width: 32px;
  height: 32px;
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: 50%;
  transition: all 0.2s;
  z-index: 1;
  box-shadow: ${({ theme }) => theme.shadows.sm};

  &:hover {
    color: ${({ theme }) => theme.colors.text};
    background: ${({ theme }) => theme.colors.grayLight};
    border-color: ${({ theme }) => theme.colors.grayDark};
  }
`

export const ModalFlag = styled.img`
  width: 120px;
  height: 90px;
  object-fit: cover;
  border-radius: 8px;
  margin: ${({ theme }) => theme.spacing(2)} auto ${({ theme }) => theme.spacing(2)};
  display: block;
  border: 2px solid ${({ theme }) => theme.colors.grayDark};
`

export const ModalQuestion = styled.p`
  font-size: 1.15rem;
  font-weight: 600;
  color: ${({ theme }) => theme.colors.text};
  margin-bottom: ${({ theme }) => theme.spacing(2)};
  margin-top: ${({ theme }) => theme.spacing(1)};
  padding-right: ${({ theme }) => theme.spacing(1)};
  line-height: 1.5;
`

export const ModalAnswer = styled.p`
  font-size: 1rem;
  color: ${({ theme }) => theme.colors.primary};
  font-weight: 700;
  margin-bottom: ${({ theme }) => theme.spacing(1)};
`

export const ModalOptions = styled.p`
  font-size: 0.9rem;
  color: ${({ theme }) => theme.colors.gray};
  line-height: 1.4;
`
