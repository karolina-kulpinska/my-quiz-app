# Publikacja QuizY na Google Play

## 1. Konfiguracja AdMob

1. Zarejestruj się w [Google AdMob](https://admob.google.com)
2. Utwórz aplikację i uzyskaj **App ID** (np. `ca-app-pub-XXXXXXXXXXXXXXXX~XXXXXXXXXX`)
3. Utwórz jednostki reklamowe:
   - **Baner** – mały baner na górze ekranu
   - **Interstitial** (pełnoekranowa) – reklama co 5 minut
   - **Rewarded** (nagradzana) – do odblokowania na 24h

## 2. Wstawienie ID reklam

### App ID
W pliku `android/app/src/main/res/values/strings.xml` zamień testowy App ID na swój:

```xml
<string name="admob_app_id">ca-app-pub-TWOJ_APP_ID</string>
```

### ID jednostek reklamowych
W pliku `src/config/ads.js`:

```javascript
export const AD_CONFIG = {
  BANNER_AD_ID: 'ca-app-pub-XXXXXXXXXXXXXXXX/XXXXXXXXXX',         // Twoja jednostka Baner
  INTERSTITIAL_AD_ID: 'ca-app-pub-XXXXXXXXXXXXXXXX/XXXXXXXXXX',  // Twoja jednostka Interstitial
  REWARDED_AD_ID: 'ca-app-pub-XXXXXXXXXXXXXXXX/XXXXXXXXXX',      // Twoja jednostka Rewarded
  IS_TESTING: false,  // Ustaw na false przed publikacją!
}
```

## 3. Zbudowanie APK/AAB

```bash
npm run build
npx cap sync android
```

Otwórz projekt w Android Studio:

```bash
npx cap open android
```

W Android Studio:
- **Build → Generate Signed Bundle / APK**
- Wybierz **Android App Bundle (AAB)** – wymagane przez Google Play
- Utwórz keystore (jeśli nie masz) i podpisz aplikację

## 4. Publikacja w Google Play Console

1. Wejdź na [Google Play Console](https://play.google.com/console)
2. Utwórz nową aplikację
3. Wypełnij wymagane informacje (opis, zrzuty ekranu, polityka prywatności)
4. Prześlij plik AAB w sekcji **Wersje → Produkcja**
5. Prześlij do recenzji

## 5. Zasady reklam

- **Reklama co 5 minut** – pełnoekranowa (interstitial) podczas korzystania z aplikacji
- **Odblokowanie na 24h** – po obejrzeniu 5 reklam nagradzanych (rewarded) użytkownik nie widzi reklam przez 24 godziny

## 6. Uwagi

- W trybie testowym (`IS_TESTING: true`) używane są testowe ID Google – reklamy nie generują przychodu
- Przed publikacją ustaw `IS_TESTING: false` i wstaw swoje ID
- Skonfiguruj [UMP (User Messaging Platform)](https://developers.google.com/admob/android/privacy) dla zgodności z RODO/GDPR
