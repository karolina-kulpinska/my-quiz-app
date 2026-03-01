import styled from "styled-components"

export const FooterWrapper = styled.footer`
  width: 100%;
  background-color: #f9f9f9;
  border-top: 1px solid #eee;
  padding: ${({ theme }) => theme.spacing(6)} ${({ theme }) => theme.spacing(4)};
  margin-top: auto;
  text-align: center;
`

export const FooterContent = styled.div`
  max-width: ${({ theme }) => theme.breakpoints.tv};
  margin: 0 auto;
  display: flex;
  flex-direction: column;
  gap: ${({ theme }) => theme.spacing(2)};
`

export const Copyright = styled.p`
  font-size: 0.9rem;
  color: #888;
  margin: 0;
`

export const DeviceStatus = styled.span`
  font-size: 0.75rem;
  color: ${({ theme }) => theme.colors.primary};
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 1px;
`