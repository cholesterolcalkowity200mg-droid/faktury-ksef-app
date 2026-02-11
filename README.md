# Faktury KSeF - wersja testowa

Aplikacja webowa do szybkiego wystawiania faktur, porządkowania kosztów i przygotowania dokumentów do obiegu KSeF.

## Stały link testowy

[https://cholesterolcalkowity200mg-droid.github.io/faktury-ksef-app/](https://cholesterolcalkowity200mg-droid.github.io/faktury-ksef-app/)

Repozytorium:

[https://github.com/cholesterolcalkowity200mg-droid/faktury-ksef-app](https://github.com/cholesterolcalkowity200mg-droid/faktury-ksef-app)

## Najważniejsze funkcje

- wielu `sprzedawców`:
  - zapis wielu profili,
  - szybki wybór aktywnego,
  - wyszukiwanie po `nazwa / NIP / REGON / adres`,
  - wyszukiwanie online i autouzupełnianie danych:
    - po `NIP` przez API MF (biała lista VAT),
    - po fragmencie nazwy przez API wyszukiwarki KRS.
- `nabywcy`:
  - zapis i szybki wybór,
  - wyszukiwanie po fragmencie `nazwa / NIP / REGON / adres`,
  - wyszukiwanie online i autouzupełnianie danych:
    - po `NIP` przez API MF (biała lista VAT),
    - po fragmencie nazwy przez API wyszukiwarki KRS.
- wystawianie faktur sprzedaży:
  - `ZW` i stawki VAT (`23`, `8`, `5`, `0`),
  - wielopozycyjna faktura (dowolna liczba pozycji),
  - status KSeF (`Do wysyłki`, `Wysłana`, `UPO`),
  - status płatności (`Nieopłacona`, `Częściowo`, `Opłacona`),
  - metody płatności,
  - domyślny termin płatności: `zgodnie z umową`,
  - tagi i notatka wewnętrzna,
  - domyślna data zakończenia usługi = ostatni dzień poprzedniego miesiąca,
  - szybkie akcje: `Nowa`, `Kopiuj ostatnią`, `Uzupełnij z ostatniej dla nabywcy`.
- czytelne podsumowania:
  - sprzedaż i koszty bieżącego miesiąca,
  - saldo,
  - zaległe płatności,
  - licznik kolejki KSeF.
- rejestr sprzedaży:
  - grupowanie po miesiącach (np. `styczeń 2026`),
  - filtry po miesiącu, tekście, statusie KSeF i statusie płatności,
  - akcje na fakturze: podgląd, PDF, zmiana statusów, klonowanie, usuwanie, dodanie do kolejki KSeF,
  - eksport CSV dla aktualnego filtra.
- koszty:
  - rejestr faktur kosztowych,
  - status opłacenia,
  - archiwum PDF kosztowych grupowane po miesiącach,
  - pobieranie pojedynczych i wszystkich plików.
- backup:
  - eksport pełnej kopii danych do JSON,
  - import backupu JSON.

## KSeF: co jest gotowe i co trzeba dodać do produkcyjnej wysyłki

### Co już jest w aplikacji

- kolejka KSeF (`Kolejka wysyłki KSeF`),
- walidacja podstawowych pól wymaganych do wysyłki,
- eksport roboczego `JSON` i roboczego `XML` (struktura pomocnicza),
- tryb `demo` (symulacja wysyłki i UPO),
- integracja przez `URL backendu` (konfigurowalna w ustawieniach).

### Co trzeba dodać, żeby przycisk „Wyślij” działał realnie z KSeF

1. Backend integracyjny (API) pomiędzy aplikacją a KSeF.
2. Podpisywanie/autoryzacja po stronie backendu (token/certyfikat zgodnie z wymaganiami KSeF).
3. Generowanie i walidacja dokumentu zgodnego z aktualnym schematem FA (XSD).
4. Obsługa oficjalnych endpointów środowiska test/produkcyjnego.
5. Obsługa statusów technicznych i pobierania UPO.
6. Logowanie błędów i ponawianie wysyłek.

Uwaga: front webowy nie powinien trzymać sekretów (tokenów/certyfikatów), dlatego realna wysyłka musi iść przez backend.

## UI i urządzenia

- wygląd jest przygotowany pod styl iOS/macOS (czytelne „glass” panele, duże kontrasty, mobilna ergonomia),
- działa na desktopie i telefonie,
- iPhone: można dodać do ekranu głównego jako PWA.

## Uruchomienie lokalne

```bash
cd "/Users/jacobb/Documents/Aplikacja Wystawianie faktur"
python3 -m http.server 8080 --bind 0.0.0.0
```

Lokalnie otwórz: `http://localhost:8080`
