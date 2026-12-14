# Autofixer

Prototyp Expo / React Native z danymi przykładowej Hondy Accord zapisanymi lokalnie.

## Uruchomienie na emulatorze

Z głównego katalogu repozytorium:

```sh
npm ci
npx expo start
```

- **Android:** uruchom wirtualny telefon w Android Studio (Device Manager), a następnie naciśnij `a` w terminalu Expo.
- **iOS (macOS):** uruchom Simulator z Xcode, a następnie naciśnij `i` w terminalu Expo.

## Decyzje produktowe

- **Priorytet na ekranie:** Najbliższa sprawa jest najbardziej widocznym elementem, bo to najważniejsza informacja dla kierowcy i łatwo przeoczyć zbliżający się termin.
- **Zmiana stanu:** Po oznaczeniu sprawy jako wykonanej ekran pokazuje kolejny termin, a „Cofnij” pozwala naprawić pomyłkę.
- **Wydatki na żądanie:** Wydatki umieściłem w osobnym panelu, bo kierowca zagląda do nich z ciekawości lub wtedy, gdy ich potrzebuje. Są dostępne po kliknięciu, więc na ekranie głównym pierwszeństwo mają terminy.

## Weryfikacja

```sh
npm test -- --runInBand
npm run lint
npx tsc --noEmit
```

Testy sprawdzają zmianę najbliższej sprawy i cofnięcie, sumę i roczne kwoty, brak powtórki obserwacji oraz pojedyncze wywołanie haptyki przy każdym otwarciu i zamknięciu na iOS i Androidzie (API 31, 33 i 34). W mobilnym podglądzie Chromium oraz na emulatorze Androida (API 37, Expo Go) sprawdzono otwarcie panelu, zmianę obserwacji i zamknięcie krzyżykiem oraz przeciągnięciem nagłówka w dół.

Nagranie z emulatora Androida dołączone osobno pokazuje wykonanie i cofnięcie wymiany oleju, dwa otwarcia panelu ze zmieniającą się obserwacją oraz zamknięcie gestem.

## Praca z AI

Użyłem OpenCode do implementacji aplikacji na podstawie tekstowego briefu. W trakcie pracy sprawdzałem podgląd i doprecyzowywałem wygląd panelu wydatków, żeby suma i wykres były czytelne. Na koniec zleciłem agentowi przegląd zmian i uruchomienie testów. Sam przeklikałem aplikację na emulatorze Androida i nagrałem demo ponownie z widocznymi dotknięciami, bo w pierwszej wersji trudno było zobaczyć, w co klikam.
