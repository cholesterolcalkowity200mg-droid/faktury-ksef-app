# Faktury KSeF - wersja testowa (bez integracji KSeF)

Aplikacja webowa do szybkiego wystawiania faktur sprzedaży i porządkowania kosztów.

## Stały link testowy

[https://cholesterolcalkowity200mg-droid.github.io/faktury-ksef-app/](https://cholesterolcalkowity200mg-droid.github.io/faktury-ksef-app/)

Repozytorium:

[https://github.com/cholesterolcalkowity200mg-droid/faktury-ksef-app](https://github.com/cholesterolcalkowity200mg-droid/faktury-ksef-app)

## Co działa teraz

- wielu `sprzedawców`:
  - zapis wielu profili,
  - ustawienie aktywnego sprzedawcy,
  - wyszukiwanie po fragmencie `nazwa / NIP / adres`.
- `nabywcy`:
  - zapis i szybki wybór,
  - wyszukiwanie po fragmencie `nazwa / NIP / REGON / adres`.
- wystawianie faktur:
  - `ZW` (zwolniony z VAT) lub stawki VAT (`23%`, `8%`, `5%`, `0%`),
  - domyślna data zakończenia usługi = ostatni dzień poprzedniego miesiąca,
  - status obiegu KSeF (`Do wysyłki`, `Wysłana`, `UPO`),
  - szybkie akcje: `Kopiuj ostatnią`, `Uzupełnij z ostatniej dla nabywcy`.
- grupowanie rejestru po miesiącach w czytelnej formie, np. `styczeń 2026`.
- podgląd i druk faktury (`Drukuj / Zapisz PDF`) bez blokowania popupami.
- `Faktury kosztowe`:
  - rejestr kosztów,
  - status opłacenia,
  - podsumowania miesięczne.
- `Archiwum PDF kosztowych`:
  - wrzucanie PDF w aplikacji,
  - grupowanie po miesiącach,
  - pobieranie pojedynczych lub wszystkich plików.
- eksport roboczego JSON pod przyszłą wysyłkę KSeF.

## iOS / Windows / macOS bez instalacji

Wystarczy przeglądarka i link publiczny.

- iPhone/iPad (Safari):
  - otwórz link,
  - opcjonalnie: `Udostępnij` -> `Do ekranu początkowego` (działa jak aplikacja).
- Windows/macOS:
  - otwórz link w przeglądarce,
  - opcjonalnie: `Zainstaluj aplikację` (PWA) z paska adresu.

## Uruchomienie lokalne

```bash
cd "/Users/jacobb/Documents/Aplikacja Wystawianie faktur"
python3 -m http.server 8080 --bind 0.0.0.0
```

## Następny etap (później)

Integracja produkcyjna KSeF:

- autoryzacja,
- walidacja XSD,
- wysyłka,
- status i UPO.
