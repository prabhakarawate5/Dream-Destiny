import { Building2, Palmtree, Mountain, Compass, Ship, LucideIcon } from 'lucide-react';
import { destinations } from './destinations';
import { parsePrice, formatINR } from './pricing';

export interface Category {
  slug: string;
  type: string; // matches destination.type
  title: string;
  description: string;
  icon: LucideIcon;
  path: string; // the ONE page this category opens
}

export const categories: Category[] = [
  { slug: 'mountain', type: 'Mountain', title: 'Mountain Adventures', description: 'Explore breathtaking peaks and scenic trails', icon: Mountain, path: '/category/mountain' },
  { slug: 'beach', type: 'Beach', title: 'Beach Retreats', description: 'Relax on pristine shores and tropical islands', icon: Palmtree, path: '/category/beach' },
  { slug: 'city', type: 'City', title: 'City Escapes', description: 'Discover heritage, culture and urban wonders', icon: Building2, path: '/category/city' },
  { slug: 'adventure', type: 'Adventure', title: 'Adventure Experiences', description: 'Rafting, thrills and adrenaline on India’s rivers', icon: Compass, path: '/category/adventure' },
  { slug: 'cruise', type: 'Cruise', title: 'Cruise Experiences', description: 'Glide through backwaters on a traditional houseboat', icon: Ship, path: '/category/cruise' },
];

/** Live stats computed from the real packages – never hard-coded. */
export function getCategoryStats(type: string) {
  const items = destinations.filter((d) => d.type === type);
  const prices = items.map((d) => parsePrice(d.price));
  return {
    count: items.length,
    fromPrice: prices.length ? formatINR(Math.min(...prices)) : '—',
    image: items[0]?.image || '',
  };
}
