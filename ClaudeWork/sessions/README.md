# Eksporty sesji Claude Code

Wymóg oddania: zrzut sesji z promptami i odpowiedziami. Bez tego zadanie nie jest oceniane.

## Jak eksportować

Na koniec każdej sesji (oraz **przed `/clear` i `/compact`**) wpisz w Claude Code:

```
/export ClaudeWork/sessions/NN-krotki-opis.txt
```

Konwencja nazw: `01-setup-i-koncepcja.txt`, `02-ekran-glowny.txt`, `03-drawer.txt`, ...

## Spis sesji

| Nr | Data | Zakres | Plik |
|---|---|---|---|
| 01 | 2026-12-09 | Analiza zadania, init, repo, research rynku, zasady WCAG/UX, koncepcja v2 + 2 review agentów | `01-setup-research-koncepcja.txt` |
| 02 | 2026-12-09 | Audyt setupu: doctor/tsc/lint, start w Expo Go na Pixel_10, weryfikacja bibliotek pod SDK 58, propozycje skilli/MCP/ustawień Claude Code | prompt: `02-prompt-startowy.md`, eksport: `02-audyt-setupu.txt` |
| 03 | 2026-12-09 | Wykonanie planu 01 (koncepcja v2) | prompt: `03-prompt-startowy.md`, eksport: `03-koncepcja-v2.txt` |
| 04 | 2026-12-09 | Kierunek wizualny: styl AF, mocki na canvasie, `theme.ts` | prompt: `04-prompt-startowy.md`, eksport: `04-kierunek-wizualny.txt` |
| 05 | 2026-12-09 | Plan 03 (ekrany i scenariusze), etap A: typy, dane, logika, ewaluacje | prompt: `05-prompt-startowy.md`, eksport: `05-dane-i-logika.txt` |
| 06 | — | Plan 03, etapy B–E: ekran główny, wyszukiwarka, drawer, haptyka | prompt: `06-prompt-startowy.md` |
