@echo off
echo Tworzenie keystore dla QuizY...
echo.
echo Podasz haslo (min. 6 znakow) - ZAPAMietaj je! Bez niego nie zaktualizujesz aplikacji.
echo.

set JAVA_HOME=C:\Program Files\Android\Android Studio\jbr
"%JAVA_HOME%\bin\keytool" -genkey -v -keystore quizy-release-key.jks -keyalg RSA -keysize 2048 -validity 10000 -alias quizy-key

if %ERRORLEVEL% NEQ 0 (
    echo Blad tworzenia keystore.
    pause
    exit /b 1
)

echo.
echo Keystore utworzony: android\quizy-release-key.jks
echo ZAPAMietaj haslo - wpisz je w keystore.properties
echo.
pause
