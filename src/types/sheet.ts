/** Co otwiera drawer: diagnoza objawu albo pozycja z „Warto sprawdzić” (tryb serwisowy). */
export type SheetRequest = { kind: 'diagnosis'; symptomId: string } | { kind: 'service'; itemId: string };
