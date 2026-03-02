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

export const QuestionCountSection = styled.section`
  width: 100%;
  max-width: ${({ theme }) => theme.breakpoints.tv};
  margin-bottom: ${({ theme }) => theme.spacing(5)};
  background: ${({ theme }) => theme.colors.surface};
  padding: ${({ theme }) => theme.spacing(4)};
  border-radius: 16px;
  box-shadow: ${({ theme }) => theme.shadows.sm};
  border: 1px solid ${({ theme }) => theme.colors.grayLight};
`

export const SectionLabel = styled.h3`
  font-size: 1rem;
  font-weight: 700;
  color: ${({ theme }) => theme.colors.text};
  margin: 0 0 ${({ theme }) => theme.spacing(3)};
`

export const CountButtons = styled.div`
  display: flex;
  gap: ${({ theme }) => theme.spacing(2)};
  flex-wrap: wrap;
`

export const CountBtn = styled.button`
  padding: ${({ theme }) => theme.spacing(2)} ${({ theme }) => theme.spacing(4)};
  border-radius: 12px;
  font-size: 1.1rem;
  font-weight: 700;
  cursor: pointer;
  border: 2px solid ${({ theme }) => theme.colors.grayLight};
  background: white;
  color: ${({ theme }) => theme.colors.text};
  transition: all 0.2s;

  &:hover {
    border-color: ${({ theme }) => theme.colors.primary};
    color: ${({ theme }) => theme.colors.primary};
  }

  ${({ $active, theme }) =>
    $active &&
    `
    background: ${theme.colors.primary};
    border-color: ${theme.colors.primary};
    color: white;
  `}
`

export const CategoriesSection = styled.section`
  width: 100%;
  max-width: ${({ theme }) => theme.breakpoints.tv};
  margin-bottom: ${({ theme }) => theme.spacing(5)};
  background: ${({ theme }) => theme.colors.surface};
  padding: ${({ theme }) => theme.spacing(4)};
  border-radius: 16px;
  box-shadow: ${({ theme }) => theme.shadows.sm};
  border: 1px solid ${({ theme }) => theme.colors.grayLight};
`

export const CategoryList = styled.div`
  display: flex;
  flex-direction: column;
  gap: ${({ theme }) => theme.spacing(2)};
`

export const CategoryBlock = styled.div`
  border: 1px solid ${({ theme }) => theme.colors.grayLight};
  border-radius: 12px;
  overflow: hidden;
`

export const CategoryHeader = styled.div`
  display: flex;
  align-items: center;
  gap: ${({ theme }) => theme.spacing(2)};
  padding: ${({ theme }) => theme.spacing(2)} ${({ theme }) => theme.spacing(3)};
  cursor: pointer;
  background: white;
  transition: background 0.2s;

  &:hover {
    background: #f8fafc;
  }
`

export const CategoryCheck = styled.input`
  width: 18px;
  height: 18px;
  cursor: pointer;
`

export const CategoryIcon = styled.span`
  font-size: 1.5rem;
`

export const CategoryName = styled.span`
  font-size: 1.1rem;
  font-weight: 600;
  color: ${({ theme }) => theme.colors.text};
`

export const SubcategoryList = styled.div`
  padding: ${({ theme }) => theme.spacing(2)} ${({ theme }) => theme.spacing(3)};
  padding-left: calc(${({ theme }) => theme.spacing(3)} + 18px + ${({ theme }) => theme.spacing(2)});
  background: #fafafa;
  display: flex;
  flex-direction: column;
  gap: ${({ theme }) => theme.spacing(1)};

  @media (max-width: ${({ theme }) => theme.breakpoints.sm}) {
    padding-left: ${({ theme }) => theme.spacing(2)};
  }
`

export const SubcategoryRow = styled.div`
  display: flex;
  align-items: center;
  gap: ${({ theme }) => theme.spacing(2)};
  padding: ${({ theme }) => theme.spacing(1)} 0;
  cursor: pointer;

  &:hover {
    opacity: 0.9;
  }
`

export const SubCheck = styled.input`
  width: 16px;
  height: 16px;
  cursor: pointer;
`

export const SubLabel = styled.span`
  flex: 1;
  font-size: 0.95rem;
  color: ${({ theme }) => theme.colors.text};
`

export const SubCount = styled.span`
  font-size: 0.85rem;
  color: ${({ theme }) => theme.colors.gray};
`

export const FooterSection = styled.footer`
  width: 100%;
  max-width: ${({ theme }) => theme.breakpoints.tv};
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: ${({ theme }) => theme.spacing(3)};
`

export const Summary = styled.p`
  font-size: 0.95rem;
  color: ${({ theme }) => theme.colors.gray};
  margin: 0;
`

export const StartBtn = styled.button`
  background: ${({ theme }) => theme.colors.primary};
  color: ${({ theme }) => theme.colors.white};
  border: none;
  padding: ${({ theme }) => theme.spacing(2)} ${({ theme }) => theme.spacing(8)};
  border-radius: 50px;
  font-size: 1.2rem;
  font-weight: 800;
  cursor: pointer;
  box-shadow: 0 4px 15px rgba(42, 157, 143, 0.35);
  transition: all 0.25s ease;

  &:hover:not(:disabled) {
    transform: scale(1.05) translateY(-2px);
    box-shadow: 0 6px 20px rgba(42, 157, 143, 0.4);
  }

  &:disabled {
    opacity: 0.5;
    cursor: not-allowed;
  }
`
