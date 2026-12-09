# Moja praca z AI: mocne strony (log per sesja)

Krótko i konkretnie: co robię świadomie, prowadząc agenta, i gdzie poprawiam lub weryfikuję AI. Materiał do sekcji „Workflow z AI” w README i na rozmowę.

**Narzędzia:** Claude Code (CLI, Opus), plan mode, subagenci (web-fetch, review), GitHub CLI, Android Studio (emulator Pixel_10).

---

## Sesja 01: setup, research, koncepcja (2026-12-09)
- **Kontekst przed kodem.** Na start: brief + oferta, potem struktura pracy (`CLAUDE.md`, plan, decyzje, koncepcja, tipy) i publiczne repo. Agent pracuje na plikach, nie z pamięci rozmowy.
- **Research przed koncepcją.** Zatrzymałem pierwszy szkic AI i zażądałem analizy Autofixera, konkurencji i potrzeb kierowcy. Koncept wynika z danych, nie z intuicji modelu.
- **Kwestionuję założenia AI z perspektywy realnego użytkownika:**
  - odrzuciłem ręczne „oznacz jako zrobione” („nikt nie wróci do aplikacji, żeby to kliknąć”),
  - usunąłem znacznik VIN bez wartości dla kierowcy,
  - odrzuciłem „ile zaoszczędzisz” bez twardych danych,
  - zmieniłem oczywisty wybór auta (Octavia) na wyróżniający (Toyota Auris Hybrid),
  - przesunąłem przypomnienia serwisowe na drugi plan: najpierw intencja klienta.
- **Guardrails dla agenta:**
  - zasady WCAG 2.2 AA + UX,
  - **twardy limit debugowania (10 min / 3 próby, potem pytanie)**,
  - zakaz „dopaminowych” animacji,
  - jedna gałąź zamiast PR-ów.
- **Niezależna weryfikacja wieloagentowa.** Zleciłem 2 review planu osobnym agentom z rolami (kierowca + właściciel warsztatu; Head of Product). Najlepsze uwagi przyjąłem selektywnie, bez przebudowy.
- **Kontrola nad repo:** commit wyłącznie po mojej ręcznej akceptacji. Przeglądam pliki, zanim trafią do publicznego repo. Cały proces (brief, plany, review, pamięć agenta) jest jawny.
- **Plan mode i higiena sesji:** plan zatwierdzony do zapisu, ale niewykonany; eksport rozmowy + prompt przekazania przed `/clear`, żeby nie tracić jakości w przepełnionym kontekście.
