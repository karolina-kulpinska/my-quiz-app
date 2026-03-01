import styled from "styled-components"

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
  display: flex;
  align-items: center;
  gap: 8px;
  margin-bottom: ${({ theme }) => theme.spacing(4)};
  transition: opacity 0.2s;

  &:hover {
    opacity: 0.7;
  }
`

export const HeaderSection = styled.header`
  text-align: center;
  margin-bottom: ${({ theme }) => theme.spacing(6)};
`

export const Icon = styled.div`
  font-size: 5rem;
  margin-bottom: ${({ theme }) => theme.spacing(2)};
  
  @media (max-width: ${({ theme }) => theme.breakpoints.sm}) {
    font-size: 3.5rem;
  }
`

export const Title = styled.h1`
  font-size: 2.5rem;
  color: ${({ theme }) => theme.colors.text};
  margin: 0;

  @media (max-width: ${({ theme }) => theme.breakpoints.sm}) {
    font-size: 1.8rem;
  }
`

export const SubTitle = styled.h3`
  text-align: center;
  margin-bottom: ${({ theme }) => theme.spacing(3)};
  color: #4a5568;
  font-weight: 600;
`

export const Content = styled.div`
  width: 100%;
  max-width: ${({ theme }) => theme.breakpoints.tv};
`

export const AllAction = styled.div`
  background: white;
  padding: ${({ theme }) => theme.spacing(6)};
  border-radius: 24px;
  text-align: center;
  box-shadow: 0 10px 40px rgba(0, 0, 0, 0.05);
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: ${({ theme }) => theme.spacing(3)};
`

export const StartBtn = styled.button`
  background: ${({ theme }) => theme.colors.primary};
  color: white;
  border: none;
  padding: ${({ theme }) => theme.spacing(2)} ${({ theme }) => theme.spacing(8)};
  border-radius: 50px;
  font-size: 1.3rem;
  font-weight: 800;
  cursor: pointer;
  box-shadow: 0 4px 15px ${({ theme }) => theme.colors.primary}44;
  transition: transform 0.2s;

  &:hover {
    transform: scale(1.05);
  }
`

export const Description = styled.p`
  font-size: 1.1rem;
  color: #4a5568;
  line-height: 1.6;
  margin-bottom: ${({ theme }) => theme.spacing(2)};
  text-align: center;
  max-width: 400px;
`