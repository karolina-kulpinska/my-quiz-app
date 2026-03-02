import styled from "styled-components"

export const LogoWrapper = styled.div`
  display: flex;
  align-items: center;
  gap: ${({ theme }) => theme.spacing(1.5)};
  margin-bottom: ${({ theme }) => theme.spacing(1)};
  cursor: pointer;
  transition: transform 0.3s ease;

  &:hover {
    transform: scale(1.03);
  }
`

export const LogoIcon = styled.svg`
  width: 36px;
  height: 36px;
  color: ${({ theme }) => theme.colors.white};
  filter: drop-shadow(0 2px 6px rgba(0, 0, 0, 0.2));
  flex-shrink: 0;
`

export const LogoText = styled.span`
  font-size: 1.35rem;
  font-weight: 800;
  color: ${({ theme }) => theme.colors.white};
  letter-spacing: -0.5px;
  text-shadow: 0 2px 4px rgba(0, 0, 0, 0.2);

  @media (max-width: ${({ theme }) => theme.breakpoints.sm}) {
    font-size: 1.2rem;
  }
`