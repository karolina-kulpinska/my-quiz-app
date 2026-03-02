# Bezpieczeństwo – Git i wrażliwe dane

## Co NIE trafi na serwer (GitHub itp.)

Pliki w `.gitignore` **nie są wysyłane** przy `git push`:

- `android/keystore.properties` – hasło i ścieżka do keystore
- `android/*.jks` – plik klucza (quizy-release-key.jks)
- `android/*.keystore` – pliki keystore

## Możesz robić push

Możesz bezpiecznie wykonać `git push`. Wrażliwe pliki są ignorowane i nie trafią do repozytorium.

## Przed pierwszym pushem – sprawdź

```powershell
git status
```

Upewnij się, że na liście **nie ma**:
- `keystore.properties`
- `quizy-release-key.jks`

Jeśli się pojawią, znaczy to, że były dodane przed aktualizacją `.gitignore`. Wtedy:

```powershell
git rm --cached android/keystore.properties
git rm --cached android/quizy-release-key.jks
```

## Gdzie trzymać keystore

- **Lokalnie** – np. w folderze projektu (jest w `.gitignore`)
- **Kopia zapasowa** – na dysku zewnętrznym lub w chmurze (np. zaszyfrowany archiwum)
- **Nigdy** – w repozytorium Git ani na publicznym serwerze
