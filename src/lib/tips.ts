/**
 * „Wskazówka Adama”: jedyne miejsce z losowością (D-021). Inna przy każdym otwarciu,
 * nigdy ta sama dwa razy pod rząd. `random` wstrzykiwane dla powtarzalnych testów.
 */
export function pickTipIndex(count: number, lastIndex: number | undefined, random: () => number = Math.random): number {
  if (count <= 1) return 0;
  if (lastIndex === undefined || lastIndex < 0 || lastIndex >= count) return Math.floor(random() * count);
  // Losujemy spośród count-1 pozostałych i przeskakujemy ostatnią: jedno losowanie, bez pętli.
  const i = Math.floor(random() * (count - 1));
  return i >= lastIndex ? i + 1 : i;
}

/** Ostatnio pokazana wskazówka per naprawa: żyje przez sesję, żeby kolejne otwarcie drawera dało inną. */
const lastShown = new Map<string, number>();

/** Indeks wskazówki na to otwarcie drawera (wywołać raz przy montowaniu). */
export function nextTipIndex(key: string, count: number, random: () => number = Math.random): number {
  const i = pickTipIndex(count, lastShown.get(key), random);
  lastShown.set(key, i);
  return i;
}
