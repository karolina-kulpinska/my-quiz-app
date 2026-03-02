import React from 'react'
import { useNavigate } from 'react-router-dom'
import * as S from './styled'

function PolitykaPrywatnosci() {
  const navigate = useNavigate()

  return (
    <S.PageWrapper>
      <S.BackButton onClick={() => navigate('/')}>← Wróć</S.BackButton>
      <S.ContentWrapper>
        <S.Title>Polityka prywatności aplikacji QuizY</S.Title>

        <S.Section>
          <S.SectionTitle>1. Wprowadzenie</S.SectionTitle>
          <S.Paragraph>
            Niniejsza polityka prywatności opisuje zasady przetwarzania danych w związku z korzystaniem z aplikacji QuizY. Aplikacja jest udostępniana bezpłatnie i ma charakter edukacyjny.
          </S.Paragraph>
        </S.Section>

        <S.Section>
          <S.SectionTitle>2. Dane przetwarzane przez Aplikację</S.SectionTitle>
          <S.Paragraph>
            2.1. Aplikacja nie zbiera ani nie przekazuje żadnych danych osobowych użytkownika na serwery zewnętrzne.
          </S.Paragraph>
          <S.Paragraph>
            2.2. Jedynymi danymi przechowywanymi przez Aplikację są informacje zapisywane lokalnie w przeglądarce użytkownika (np. wyniki quizów, postępy, preferencje). Te dane pozostają wyłącznie na urządzeniu użytkownika i nie są wysyłane poza nie.
          </S.Paragraph>
          <S.Paragraph>
            2.3. Aplikacja nie wykorzystuje plików cookies w celach śledzenia ani profilowania.
          </S.Paragraph>
        </S.Section>

        <S.Section>
          <S.SectionTitle>3. Dane techniczne</S.SectionTitle>
          <S.Paragraph>
            3.1. Hosting lub dostawca usług może rejestrować standardowe dane techniczne (np. adres IP, typ przeglądarki) zgodnie ze swoją polityką. Szczegóły znajdują się w dokumentacji danego usługodawcy.
          </S.Paragraph>
        </S.Section>

        <S.Section>
          <S.SectionTitle>4. Kontakt w sprawach prywatności</S.SectionTitle>
          <S.Paragraph>
            4.1. W sprawach związanych z przetwarzaniem danych osobowych lub niniejszą polityką prywatności można skontaktować się z administratorem:
          </S.Paragraph>
          <S.Paragraph>
            <strong>Dane administratora:</strong> [Wpisz tutaj swoje dane: imię i nazwisko lub nazwa, adres e-mail, ewentualnie adres]
          </S.Paragraph>
          <S.Paragraph>
            4.2. Administrator odpowiada na zapytania w rozsądnym terminie.
          </S.Paragraph>
        </S.Section>

        <S.Section>
          <S.SectionTitle>5. Prawa użytkownika</S.SectionTitle>
          <S.Paragraph>
            5.1. Ponieważ Aplikacja nie zbiera danych osobowych na serwerach, użytkownik może w dowolnym momencie usunąć dane zapisane lokalnie poprzez wyczyszczenie pamięci przeglądarki lub danych witryny.
          </S.Paragraph>
          <S.Paragraph>
            5.2. W przypadku gdyby dane były przetwarzane w sposób objęty RODO, użytkownik ma prawo do dostępu, sprostowania, usunięcia i ograniczenia przetwarzania oraz do wniesienia skargi do Prezesa Urzędu Ochrony Danych Osobowych.
          </S.Paragraph>
        </S.Section>

        <S.Section>
          <S.SectionTitle>6. Zmiany polityki</S.SectionTitle>
          <S.Paragraph>
            6.1. Administrator może aktualizować niniejszą politykę prywatności. Aktualna wersja jest zawsze dostępna w Aplikacji. Zmiany wchodzą w życie z chwilą ich publikacji.
          </S.Paragraph>
        </S.Section>

        <S.Section>
          <S.SectionTitle>7. Wersja dokumentu</S.SectionTitle>
          <S.Paragraph>
            Obowiązująca wersja polityki prywatności: marzec 2025.
          </S.Paragraph>
        </S.Section>
      </S.ContentWrapper>
    </S.PageWrapper>
  )
}

export default PolitykaPrywatnosci
