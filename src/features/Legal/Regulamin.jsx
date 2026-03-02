import React from 'react'
import { useNavigate } from 'react-router-dom'
import * as S from './styled'

function Regulamin() {
  const navigate = useNavigate()

  return (
    <S.PageWrapper>
      <S.BackButton onClick={() => navigate('/')}>← Wróć</S.BackButton>
      <S.ContentWrapper>
        <S.Title>Regulamin korzystania z aplikacji QuizY</S.Title>

        <S.Section>
          <S.SectionTitle>1. Postanowienia ogólne</S.SectionTitle>
          <S.Paragraph>
            1.1. Niniejszy regulamin określa zasady korzystania z aplikacji QuizY (zwanej dalej „Aplikacją”).
          </S.Paragraph>
          <S.Paragraph>
            1.2. Aplikacja ma charakter wyłącznie edukacyjny i rozrywkowy. Wszystkie treści, w tym pytania i odpowiedzi, służą celom informacyjnym i nie stanowią porady prawnej, medycznej ani innej specjalistycznej.
          </S.Paragraph>
        </S.Section>

        <S.Section>
          <S.SectionTitle>2. Dostępność i działanie Aplikacji</S.SectionTitle>
          <S.Paragraph>
            2.1. Aplikacja jest udostępniana „tak jak jest” (as is). Nie gwarantuje się nieprzerwanego działania, braku błędów ani zgodności z każdym urządzeniem.
          </S.Paragraph>
          <S.Paragraph>
            2.2. Administrator zastrzega sobie prawo do czasowego zawieszenia lub zakończenia działania Aplikacji bez wcześniejszego powiadomienia.
          </S.Paragraph>
        </S.Section>

        <S.Section>
          <S.SectionTitle>3. Treści i pytania</S.SectionTitle>
          <S.Paragraph>
            3.1. Pytania i odpowiedzi w Aplikacji mogą zawierać błędy merytoryczne, literówki lub nieaktualne informacje. Administrator dokłada starań, aby treści były poprawne, jednak nie ponosi odpowiedzialności za ich dokładność.
          </S.Paragraph>
          <S.Paragraph>
            3.2. Użytkownik korzysta z treści Aplikacji na własną odpowiedzialność. W przypadku wątpliwości co do poprawności informacji zaleca się weryfikację w innych źródłach.
          </S.Paragraph>
        </S.Section>

        <S.Section>
          <S.SectionTitle>4. Ograniczenie odpowiedzialności</S.SectionTitle>
          <S.Paragraph>
            4.1. Administrator nie ponosi odpowiedzialności za:
          </S.Paragraph>
          <S.List>
            <S.ListItem>szkody wynikłe z korzystania lub niemożności korzystania z Aplikacji,</S.ListItem>
            <S.ListItem>błędy, nieścisłości lub nieaktualność treści,</S.ListItem>
            <S.ListItem>decyzje podjęte na podstawie informacji zawartych w Aplikacji,</S.ListItem>
            <S.ListItem>awarie techniczne, przerwy w działaniu lub utratę danych po stronie użytkownika.</S.ListItem>
          </S.List>
          <S.Paragraph>
            4.2. Maksymalna odpowiedzialność Administratora jest ograniczona do kwoty zapłaconej przez użytkownika za korzystanie z Aplikacji. W przypadku bezpłatnego dostępu odpowiedzialność jest wyłączona w maksymalnym zakresie dozwolonym przez prawo.
          </S.Paragraph>
        </S.Section>

        <S.Section>
          <S.SectionTitle>5. Zasady korzystania</S.SectionTitle>
          <S.Paragraph>
            5.1. Użytkownik zobowiązuje się do korzystania z Aplikacji zgodnie z prawem i dobrymi obyczajami.
          </S.Paragraph>
          <S.Paragraph>
            5.2. Zabronione jest wykorzystywanie Aplikacji w celach niezgodnych z jej przeznaczeniem lub naruszających prawa osób trzecich.
          </S.Paragraph>
        </S.Section>

        <S.Section>
          <S.SectionTitle>6. Zmiany regulaminu</S.SectionTitle>
          <S.Paragraph>
            6.1. Administrator może zmieniać regulamin. O istotnych zmianach użytkownik zostanie poinformowany w Aplikacji. Dalsze korzystanie z Aplikacji po wejściu zmian w życie oznacza ich akceptację.
          </S.Paragraph>
        </S.Section>

        <S.Section>
          <S.SectionTitle>7. Postanowienia końcowe</S.SectionTitle>
          <S.Paragraph>
            7.1. W sprawach nieuregulowanych niniejszym regulaminem zastosowanie mają przepisy prawa polskiego.
          </S.Paragraph>
          <S.Paragraph>
            7.2. Regulamin wchodzi w życie z dniem publikacji w Aplikacji.
          </S.Paragraph>
        </S.Section>
      </S.ContentWrapper>
    </S.PageWrapper>
  )
}

export default Regulamin
