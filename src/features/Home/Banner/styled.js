import styled from "styled-components"

export const BannerWrapper = styled.header`
  width: 100%;
  padding: ${({ theme }) => theme.spacing(5)} ${({ theme }) => theme.spacing(4)};
  background: linear-gradient(
    135deg,
    ${({ theme }) => theme.colors.primaryDark} 0%,
    ${({ theme }) => theme.colors.primary} 50%,
    ${({ theme }) => theme.colors.primaryLight} 100%
  );
  color: white;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  text-align: center;
  box-shadow: 0 8px 30px rgba(38, 70, 83, 0.2), 0 0 40px rgba(42, 157, 143, 0.15);
`

export const Title = styled.h1`
  font-size: 1.75rem;
  margin: 0;
  font-weight: 700;
  letter-spacing: -0.5px;

  @media (max-width: ${({ theme }) => theme.breakpoints.md}) {
    font-size: 1.5rem;
  }
`

export const Subtitle = styled.p`
  font-size: 0.95rem;
  margin-top: ${({ theme }) => theme.spacing(1.5)};
  opacity: 0.9;
  max-width: 500px;
`