# Autofixer — ekran główny aplikacji dla kierowcy

## Problem

Kierowca otwiera aplikację, żeby szybko sprawdzić, co i kiedy musi zrobić przy swoim aucie. Czasem chce też sprawdzić, ile wydawał na serwis w ostatnich latach. Ekran główny ma odpowiadać najpierw na pytanie o termin, a koszty pokazywać po kliknięciu.

## Zakres

- Jedno przykładowe auto: Honda Accord. W nagłówku pokaż nazwę, rejestrację i ostatni zapisany przebieg.
- Poniżej umieść jedną wyróżnioną kartę najbliższej sprawy. Początkowo to "Wymiana oleju" z informacją "580 km" do wymiany. Pod kartą pokaż terminy badania technicznego i odnowienia OC.
- Po wybraniu "Oznacz jako wykonaną" wymiana znika z otwartych spraw, a na główną kartę trafia badanie techniczne. Akcja „Cofnij” przywraca poprzedni stan.
- Przycisk „Wydatki auta” pod listą terminów otwiera panel od dołu.
- W nagłówku panelu „Wydatki” pokaż model i rejestrację.
- Pokaż łączny koszt serwisu i części (3 440 zł) i umieść obok małą ilustrację klucza warsztatowego.
- Poniżej narysuj trzy słupki: 840 zł (2023), 1 120 zł (2024), 1 480 zł (2025). Lata podpisz pod słupkami.
- Pod wykresem losuj krótką obserwację wynikającą z tych kwot. Przy dwóch kolejnych otwarciach tekst ma być inny, a dane wykresu mają pozostać bez zmian.
- Panel otwiera się płynnie, zamyka przyciskiem lub gestem przeciągnięcia w dół i daje lekką haptykę przy otwarciu oraz zamknięciu.
- Jasny motyw "Lodowy błękit": prawie białe tło (`#FBFDFF`), ciemny tekst (`#172831`), jasnobłękitna karta (`#E2F5FC`) i głęboki niebieski akcent (`#096081`). Najmocniej wyeksponuj liczbę na karcie najbliższej sprawy.

## Ograniczenia

React Native, Expo i TypeScript. Dane przykładowe są lokalne i oddzielone od komponentów. Aplikacja uruchamia się przez `npx expo start` na emulatorze Androida lub iOS. Zakres obejmuje jeden ekran i jeden drawer. Bez konta, backendu, dodawania wydatków, przełączania pojazdów i pełnej historii serwisowej.

## Weryfikacja i oddanie

- Sprawdź zmianę głównej karty i cofnięcie, sumę wydatków oraz brak powtórki podpisu przy kolejnych otwarciach.
- Na emulatorze sprawdź ekran główny, otwarcie panelu i zamknięcie gestem.
- W teście lub logach sprawdź, czy `expo-haptics` jest wywołane raz przy otwarciu i raz przy zamknięciu. Na fizycznym telefonie oceń wyczuwalność i moment wibracji, jeśli masz go pod ręką.

Do oddania:

- Link do repozytorium na GitHubie. Utworzenie repozytorium i push wykonuje właściciel projektu.
- README z instrukcją uruchomienia na emulatorze.
- Własny opis decyzji produktowych (3–5 zdań).
- Nagranie z emulatora (30–60 s).
- Obowiązkowy eksport sesji AI z promptami i odpowiedziami.
- Kilka zdań o pracy z agentem: użyte narzędzia, własna weryfikacja i poprawki.

Jeśli czegoś zabraknie w limicie czasu, opisz dalsze kroki w README.
