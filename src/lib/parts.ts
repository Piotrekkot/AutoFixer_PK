/** Wyszukiwarka części i „Kup ponownie”. Wszystko z katalogu dopasowanego po VIN (D-023). */
import { parts } from '@/data';
import type { Order, Part, PartTier, PartVariant } from '@/types/domain';

import { matchInput, partKeywords } from './match';
import { normalize } from './text';

export const TIER_LABEL: Record<PartTier, string> = {
  economy: 'Ekonomiczny',
  recommended: 'Polecany',
  premium: 'Premium',
};

const TIER_ORDER: Record<PartTier, number> = { recommended: 0, economy: 1, premium: 2 };

/** Polecany pierwszy (główna akcja), potem ekonomiczny i premium, jak na mocku wyników. */
export const sortVariants = (variants: PartVariant[]) =>
  [...variants].sort((a, b) => TIER_ORDER[a.tier] - TIER_ORDER[b.tier]);

/** Warianty po cenie rosnąco (wybór wariantu w drawerze: ekonomiczny → premium). */
export const variantsByPrice = (variants: PartVariant[]) => [...variants].sort((a, b) => a.pricePln - b.pricePln);

export function searchParts(query: string): Part | undefined {
  const q = normalize(query);
  if (!q) return undefined;
  const byOe = parts.find((p) => p.variants.some((v) => normalize(v.oe).replace(/\s/g, '') === q.replace(/\s/g, '')));
  if (byOe) return byOe;
  const m = matchInput(query);
  if (m.kind === 'part') return m.part;
  // Objaw w trybie części („piszczą hamulce”): pokaż część z naprawy, jeśli istnieje.
  // Całe słowa, nie podciągi: krótkie słowo kluczowe nie może trafić w środek innego.
  const tokens = q.split(' ');
  const padded = ` ${q} `;
  return parts.find((p) => partKeywords(p, tokens).some((k) => padded.includes(` ${k} `)));
}

export const partById = (id: string) => parts.find((p) => p.id === id);
export const partByCategory = (category: string) => parts.find((p) => p.category === category);

/** „Kup ponownie”: ostatnie zamówienia, najnowsze pierwsze. */
export const reorderItems = (orders: Order[], limit = 2) =>
  [...orders].sort((a, b) => b.date.localeCompare(a.date)).slice(0, limit);
