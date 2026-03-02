import styled from "styled-components"

export const FooterWrapper = styled.footer`
  width: 100%;
  background: ${({ theme }) => theme.colors.surface};
  border-top: 1px solid ${({ theme }) => theme.colors.grayLight};
  padding: ${({ theme }) => theme.spacing(3)} ${({ theme }) => theme.spacing(4)};
  margin-top: auto;
  text-align: center;
  box-shadow: 0 -2px 12px rgba(38, 70, 83, 0.04);
`

export const FooterContent = styled.div`
  max-width: ${({ theme }) => theme.breakpoints.tv};
  margin: 0 auto;
  display: flex;
  flex-direction: column;
  gap: ${({ theme }) => theme.spacing(1.5)};
`

export const FooterLinks = styled.div`
  display: flex;
  justify-content: center;
  flex-wrap: wrap;
  gap: ${({ theme }) => theme.spacing(2)} ${({ theme }) => theme.spacing(3)};
`

export const FooterLink = styled.button`
  background: none;
  border: none;
  color: ${({ theme }) => theme.colors.primary};
  font-size: 0.8rem;
  font-weight: 600;
  cursor: pointer;
  padding: 0;
  transition: opacity 0.2s;

  &:hover {
    opacity: 0.8;
  }
`

export const Copyright = styled.p`
  font-size: 0.75rem;
  color: ${({ theme }) => theme.colors.gray};
  margin: 0;
`

export const DeviceStatus = styled.span`
  font-size: 0.7rem;
  color: ${({ theme }) => theme.colors.gray};
  font-weight: 500;
  text-transform: none;
  letter-spacing: 0.3px;
`

export const UnlockSection = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: ${({ theme }) => theme.spacing(1)};
`

export const UnlockText = styled.span`
  font-size: 0.75rem;
  color: ${({ theme }) => theme.colors.gray};
`

export const UnlockBtn = styled.button`
  font-size: 0.8rem;
  font-weight: 600;
  color: ${({ theme }) => theme.colors.primary};
  background: rgba(42, 157, 143, 0.15);
  border: 1px solid ${({ theme }) => theme.colors.primary};
  padding: ${({ theme }) => theme.spacing(1)} ${({ theme }) => theme.spacing(3)};
  border-radius: 20px;
  cursor: pointer;
  transition: all 0.2s;

  &:hover:not(:disabled) {
    background: ${({ theme }) => theme.colors.primary};
    color: white;
  }

  &:disabled {
    opacity: 0.6;
    cursor: not-allowed;
  }
`

export const UnlockBadge = styled.span`
  font-size: 0.75rem;
  color: ${({ theme }) => theme.colors.success};
  font-weight: 600;
`