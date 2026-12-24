import { CakeSlice, Coffee, IceCreamCone, Leaf, UtensilsCrossed } from 'lucide-react';
import type { FlavorCategory } from '../types';

interface FlavorIconProps {
  flavor: 'all' | FlavorCategory;
  className?: string;
  filled?: boolean;
}

export function FlavorIcon({ flavor, className = 'w-3.5 h-3.5', filled = false }: FlavorIconProps) {
  const strokeWidth = filled ? 2.2 : 1.8;
  switch (flavor) {
    case '咖啡酒香':
      return <Coffee className={className} strokeWidth={strokeWidth} aria-hidden="true" />;
    case '茶韻抹茶':
      return <Leaf className={className} strokeWidth={strokeWidth} aria-hidden="true" />;
    case '芋泥果香':
      return <CakeSlice className={className} strokeWidth={strokeWidth} aria-hidden="true" />;
    case '香草焦糖':
      return <IceCreamCone className={className} strokeWidth={strokeWidth} aria-hidden="true" />;
    default:
      return <UtensilsCrossed className={className} strokeWidth={strokeWidth} aria-hidden="true" />;
  }
}

export function getFlavorBadgeClass(flavor: FlavorCategory): string {
  switch (flavor) {
    case '茶韻抹茶':
      return 'bg-tertiary-container text-on-tertiary-container';
    case '香草焦糖':
      return 'bg-surface-variant text-on-surface-variant';
    case '咖啡酒香':
    case '芋泥果香':
    default:
      return 'bg-secondary-container text-on-secondary-container';
  }
}
