/** Co otwiera drawer: diagnoza objawu albo pozycja z „Warto sprawdzić” (tryb serwisowy). */
export type SheetRequest = { kind: 'diagnosis'; symptomId: string } | { kind: 'service'; itemId: string };

/** Prośba o fokus czytnika po zamknięciu drawera: na wynik danego rodzaju; `id` rośnie przy każdym zamknięciu. */
export type FocusRequest = { target: SheetRequest['kind']; id: number };
