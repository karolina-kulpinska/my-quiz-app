import styled from "styled-components"

export const FooterWrapper = styled.footer`
  width: 100%;
  background: ${({ theme }) => theme.colors.surface};
  border-top: 1px solid ${({ theme }) => theme.colors.grayLight};
  padding: ${({ theme }) => theme.spacing(6)} ${({ theme }) => theme.spacing(4)};
  margin-top: auto;
  text-align: center;
  box-shadow: 0 -4px 20px rgba(38, 70, 83, 0.06);
`

export const FooterContent = styled.div`
  max-width: ${({ theme }) => theme.breakpoints.tv};
  margin: 0 auto;
  display: flex;
  flex-direction: column;
  gap: ${({ theme }) => theme.spacing(2)};
`

export const FooterLinks = styled.div`
  display: flex;
  justify-content: center;
  gap: ${({ theme }) => theme.spacing(4)};
`

export const FooterLink = styled.button`
  background: none;
  border: none;
  color: ${({ theme }) => theme.colors.primary};
  font-size: 0.95rem;
  font-weight: 600;
  cursor: pointer;
  padding: 0;
  transition: opacity 0.2s;

  &:hover {
    opacity: 0.8;
  }
`

export const Copyright = styled.p`
  font-size: 0.9rem;
  color: ${({ theme }) => theme.colors.gray};
  margin: 0;
`

export const DeviceStatus = styled.span`
  font-size: 0.75rem;
  color: ${({ theme }) => theme.colors.primary};
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 1px;
`