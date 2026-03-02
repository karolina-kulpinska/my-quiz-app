import styled, { css } from "styled-components"

export const CategoriesGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(260px, 1fr));
  gap: ${({ theme }) => theme.spacing(3)};
  margin: ${({ theme }) => theme.spacing(4)} 0;
  width: 100%;

  @media (max-width: ${({ theme }) => theme.breakpoints.sm}) {
    grid-template-columns: repeat(auto-fill, minmax(140px, 1fr));
    gap: ${({ theme }) => theme.spacing(2)};
  }
`

export const CategoryCard = styled.div`
  background: white;
  border-radius: 20px;
  padding: ${({ theme }) => theme.spacing(4)};
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  text-align: center;
  border: 2px solid #edf2f7;
  box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.1);
  transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
  cursor: pointer;

  &:hover {
    transform: translateY(-5px);
    box-shadow: 0 20px 25px -5px rgba(0, 0, 0, 0.1);
    border-color: ${({ theme }) => theme.colors.primary};
  }

  ${({ $isSelected, theme }) => $isSelected && css`
    border-color: ${theme.colors.primary};
    background: #f0fff0;
    transform: scale(1.02);
  `}

  ${({ $isCustom, theme }) => $isCustom && css`
    border-style: dashed;
    background: linear-gradient(135deg, #f0fff4 0%, #e6fffa 100%);
  `}

  ${({ $isProgress, theme }) => $isProgress && css`
    border-style: dashed;
    background: linear-gradient(135deg, #fef3c7 0%, #fde68a 100%);
  `}

  @media (max-width: ${({ theme }) => theme.breakpoints.sm}) {
    padding: ${({ theme }) => theme.spacing(2)};
    border-radius: 12px;
  }
`

export const CategoryIcon = styled.div`
  font-size: 3.5rem;
  margin-bottom: ${({ theme }) => theme.spacing(2)};

  @media (max-width: ${({ theme }) => theme.breakpoints.sm}) {
    font-size: 2.2rem;
  }
`

export const CategoryTitle = styled.h3`
  font-size: 1.25rem;
  font-weight: 700;
  color: ${({ theme }) => theme.colors.text};
  margin: 0;

  @media (max-width: ${({ theme }) => theme.breakpoints.sm}) {
    font-size: 1rem;
  }
`

export const CategoryInfo = styled.span`
  font-size: 0.875rem;
  color: #718096;
  margin-top: ${({ theme }) => theme.spacing(1)};

  @media (max-width: ${({ theme }) => theme.breakpoints.sm}) {
    font-size: 0.7rem;
  }
`