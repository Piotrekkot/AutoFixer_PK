import { useState } from 'react';
import { AccessibilityInfo } from 'react-native';

import { Button } from '@/components/ui/Button';
import { useAppState } from '@/lib/app-state';
import { haptic } from '@/lib/haptics';

type Props = { name: string; primary?: boolean; label?: string };

/** „Do koszyka”: licznik w nagłówku + zmiana etykiety + haptyka success (nigdy sama haptyka). */
export function AddToCartButton({ name, primary, label = 'Do koszyka' }: Props) {
  const { dispatch } = useAppState();
  const [added, setAdded] = useState(false);
  return (
    <Button
      label={added ? 'W koszyku' : label}
      icon={added ? 'check' : undefined}
      iconPosition="start"
      variant={primary && !added ? 'primary' : 'secondary'}
      accessibilityLabel={added ? `${name} w koszyku. Dodaj jeszcze jeden` : `Dodaj do koszyka: ${name}`}
      onPress={() => {
        dispatch({ type: 'addToCart' });
        haptic('addToCart');
        setAdded(true);
        AccessibilityInfo.announceForAccessibility(`Dodano do koszyka: ${name}`);
      }}
    />
  );
}
