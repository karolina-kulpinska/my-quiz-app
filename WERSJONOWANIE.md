# Wersjonowanie aplikacji QuizY

## Aktualna wersja: 1.0 (versionCode 1)

## Przy każdej aktualizacji na Google Play:

1. Otwórz `android/app/build.gradle`
2. Zwiększ **versionCode** o 1 (np. 1 → 2 → 3...)
3. Zaktualizuj **versionName** (np. "1.0" → "1.1" lub "1.0.1")
4. Zbuduj: `npm run build:android` → `.\gradlew.bat bundleRelease`

Przykład dla wersji 1.1:
```gradle
versionCode 2
versionName "1.1"
```
