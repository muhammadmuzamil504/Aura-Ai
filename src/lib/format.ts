import type { Currency } from '@/src/types';

export function formatPrice(pkr: number, usd: number, currency: Currency): string {
  if (currency === 'PKR') {
    return `PKR ${pkr.toLocaleString('en-PK')}`;
  }
  return `$${usd} USD`;
}

export function getInitials(name: string): string {
  return name
    .split(' ')
    .filter((p) => !['Qari', 'Ustadha', 'Ustadh', 'Shaykh'].includes(p))
    .slice(0, 2)
    .map((p) => p[0])
    .join('')
    .toUpperCase();
}

export function cn(...classes: Array<string | false | null | undefined>): string {
  return classes.filter(Boolean).join(' ');
}
