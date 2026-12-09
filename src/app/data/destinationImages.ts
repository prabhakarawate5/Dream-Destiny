/**
 * Central Image Mapping Configuration
 * 
 * This file maps each destination to its high-quality real travel photos from Unsplash.
 * Each destination has a hero image and 3-5 gallery images showing different aspects
 * of the location - monuments, landscapes, activities, and cultural experiences.
 */

export interface DestinationImageConfig {
  id: number;
  slug: string;
  images: string[];
}

export const destinationImages: DestinationImageConfig[] = [
  {
    id: 1,
    slug: 'taj-mahal',
    images: [
      'https://images.unsplash.com/photo-1748433069398-14bf3a46b122?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx0YWolMjBtYWhhbCUyMGFncmElMjBzdW5yaXNlfGVufDF8fHx8MTc3MjA4Mzk5Mnww&ixlib=rb-4.1.0&q=80&w=1080',
      'https://images.unsplash.com/photo-1706185555980-efcea55facca?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx0YWolMjBtYWhhbCUyMGFncmElMjB3aGl0ZSUyMG1hcmJsZSUyMGRvbWV8ZW58MXx8fHwxNzcyOTU1OTMyfDA&ixlib=rb-4.1.0&q=80&w=1080',
      'https://images.unsplash.com/photo-1769345547761-093f476c6b5f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx0YWolMjBtYWhhbCUyMGdhcmRlbnMlMjByZWZsZWN0aW9uJTIwcG9vbHxlbnwxfHx8fDE3NzI5NTU5MzJ8MA&ixlib=rb-4.1.0&q=80&w=1080',
      'https://images.unsplash.com/photo-1697644297524-ee2e2e098f37?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhZ3JhJTIwZm9ydCUyMHJlZCUyMHNhbmRzdG9uZSUyMGluZGlhfGVufDF8fHx8MTc3Mjk1NTkzM3ww&ixlib=rb-4.1.0&q=80&w=1080',
      'https://images.unsplash.com/photo-1759031527861-7a42d3e97e45?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx0YWolMjBtYWhhbCUyMHN1bnNldCUyMGdvbGRlbiUyMGhvdXJ8ZW58MXx8fHwxNzcyOTU1OTMzfDA&ixlib=rb-4.1.0&q=80&w=1080',
    ],
  },
  {
    id: 2,
    slug: 'goa',
    images: [
      'https://images.unsplash.com/photo-1725990075468-6af40634e012?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxnb2ElMjBiZWFjaCUyMHN1bnNldCUyMHBhbG0lMjB0cmVlc3xlbnwxfHx8fDE3NzI5NTU5MzR8MA&ixlib=rb-4.1.0&q=80&w=1080',
      'https://images.unsplash.com/photo-1736960913781-517157b699e3?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxnb2ElMjBiZWFjaCUyMHdhdGVyJTIwc3BvcnRzJTIwcGFyYXNhaWxpbmd8ZW58MXx8fHwxNzcyOTU1OTM0fDA&ixlib=rb-4.1.0&q=80&w=1080',
      'https://images.unsplash.com/photo-1736960770380-3f3380070820?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxnb2ElMjBjaHVyY2glMjBwb3J0dWd1ZXNlJTIwYXJjaGl0ZWN0dXJlfGVufDF8fHx8MTc3Mjk1NTkzNXww&ixlib=rb-4.1.0&q=80&w=1080',
      'https://images.unsplash.com/photo-1682743710558-b338ba285925?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxnb2ElMjBiZWFjaCUyMHNoYWNrcyUyMGNvbG9yZnVsJTIwbmlnaHRsaWZlfGVufDF8fHx8MTc3Mjk1NTkzNXww&ixlib=rb-4.1.0&q=80&w=1080',
    ],
  },
  {
    id: 3,
    slug: 'kerala',
    images: [
      'https://images.unsplash.com/photo-1593417034675-3ed7eda1bee9?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxrZXJhbGElMjBiYWNrd2F0ZXJzJTIwaG91c2Vib2F0fGVufDF8fHx8MTc3MjA3ODg5OHww&ixlib=rb-4.1.0&q=80&w=1080',
      'https://images.unsplash.com/photo-1593417033920-3c04818ee8a8?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxrZXJhbGElMjBiYWNrd2F0ZXJzJTIwaG91c2Vib2F0JTIwc3Vuc2V0fGVufDF8fHx8MTc3Mjk1NTkzN3ww&ixlib=rb-4.1.0&q=80&w=1080',
      'https://images.unsplash.com/photo-1768753012565-1c9d2fcb034e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxrZXJhbGElMjBiYWNrd2F0ZXJzJTIwcGFsbSUyMHRyZWVzJTIwdmlsbGFnZXxlbnwxfHx8fDE3NzI5NTU5Mzh8MA&ixlib=rb-4.1.0&q=80&w=1080',
      'https://images.unsplash.com/photo-1715181751269-2c8325468b73?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxrZXJhbGElMjB0cmFkaXRpb25hbCUyMGRhbmNlJTIwa2F0aGFrYWxpfGVufDF8fHx8MTc3Mjk1NTkzOHww&ixlib=rb-4.1.0&q=80&w=1080',
      'https://images.unsplash.com/photo-1696027363451-868315885f66?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxrZXJhbGElMjB0ZWElMjBwbGFudGF0aW9uJTIwbXVubmFyJTIwZ3JlZW58ZW58MXx8fHwxNzcyOTU1OTM5fDA&ixlib=rb-4.1.0&q=80&w=1080',
    ],
  },
  {
    id: 4,
    slug: 'rajasthan',
    images: [
      'https://images.unsplash.com/photo-1712648024400-a3dce39ceffc?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxqYWlwdXIlMjBoYXdhJTIwbWFoYWwlMjBwYWxhY2V8ZW58MXx8fHwxNzcyMDgzOTkzfDA&ixlib=rb-4.1.0&q=80&w=1080',
      'https://images.unsplash.com/photo-1524230507669-5ff97982bb5e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxqYWlwdXIlMjBoYXdhJTIwbWFoYWwlMjBwaW5rJTIwcGFsYWNlfGVufDF8fHx8MTc3Mjk1NTk0MHww&ixlib=rb-4.1.0&q=80&w=1080',
      'https://images.unsplash.com/photo-1727962238769-ba22efb5a0af?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxqYWlwdXIlMjBhbWJlciUyMGZvcnQlMjBlbGVwaGFudCUyMHJpZGV8ZW58MXx8fHwxNzcyOTU1OTQwfDA&ixlib=rb-4.1.0&q=80&w=1080',
      'https://images.unsplash.com/photo-1766585748913-292eb14bb0da?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxyYWphc3RoYW4lMjBjb2xvcmZ1bCUyMG1hcmtldCUyMHRleHRpbGVzfGVufDF8fHx8MTc3Mjk1NTk0MXww&ixlib=rb-4.1.0&q=80&w=1080',
    ],
  },
  {
    id: 5,
    slug: 'ladakh',
    images: [
      'https://images.unsplash.com/photo-1744528554436-14ecb654d0f0?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsYWRha2glMjBwYW5nb25nJTIwbGFrZSUyMG1vdW50YWluc3xlbnwxfHx8fDE3NzIwODM5OTR8MA&ixlib=rb-4.1.0&q=80&w=1080',
      'https://images.unsplash.com/photo-1634635383310-5ba4ea9a1d33?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsYWRha2glMjBwYW5nb25nJTIwbGFrZSUyMGJsdWUlMjBtb3VudGFpbnN8ZW58MXx8fHwxNzcyOTU1OTQ0fDA&ixlib=rb-4.1.0&q=80&w=1080',
      'https://images.unsplash.com/photo-1630314904621-184a2932ec57?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsYWRha2glMjBsZWglMjBtb25hc3RlcnklMjBidWRkaGlzdCUyMHByYXllcnxlbnwxfHx8fDE3NzI5NTU5NDR8MA&ixlib=rb-4.1.0&q=80&w=1080',
      'https://images.unsplash.com/photo-1624890240392-da0b1aa01c90?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsYWRha2glMjBudWJyYSUyMHZhbGxleSUyMHNhbmQlMjBkdW5lc3xlbnwxfHx8fDE3NzI5NTU5NDV8MA&ixlib=rb-4.1.0&q=80&w=1080',
      'https://images.unsplash.com/photo-1632731936453-0b646fb1efb2?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsYWRha2glMjBtb3VudGFpbiUyMHBhc3MlMjBraGFyZHVuZyUyMGxhfGVufDF8fHx8MTc3Mjk1NTk0NXww&ixlib=rb-4.1.0&q=80&w=1080',
    ],
  },
  {
    id: 6,
    slug: 'varanasi',
    images: [
      'https://images.unsplash.com/photo-1701619879211-e03adf1993a4?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx2YXJhbmFzaSUyMGdhbmdlcyUyMGdoYXR8ZW58MXx8fHwxNzcyMDgzOTk0fDA&ixlib=rb-4.1.0&q=80&w=1080',
      'https://images.unsplash.com/photo-1763186534248-d0de60fd81e2?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx2YXJhbmFzaSUyMGdhbmdhJTIwYWFydGklMjBldmVuaW5nJTIwY2VyZW1vbnl8ZW58MXx8fHwxNzcyOTU1OTQ2fDA&ixlib=rb-4.1.0&q=80&w=1080',
      'https://images.unsplash.com/photo-1768844335653-7593a132c203?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx2YXJhbmFzaSUyMGdoYXRzJTIwYm9hdHMlMjBzdW5yaXNlJTIwZ2FuZ2VzfGVufDF8fHx8MTc3Mjk1NTk0Nnww&ixlib=rb-4.1.0&q=80&w=1080',
      'https://images.unsplash.com/photo-1645247603461-89777589fe3d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx2YXJhbmFzaSUyMHRlbXBsZSUyMGJlbGxzJTIwaGluZHUlMjB3b3JzaGlwfGVufDF8fHx8MTc3Mjk1NTk0N3ww&ixlib=rb-4.1.0&q=80&w=1080',
      'https://images.unsplash.com/photo-1762514048753-22a6c8ca04ae?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx2YXJhbmFzaSUyMG5hcnJvdyUyMGxhbmVzJTIwb2xkJTIwY2l0eXxlbnwxfHx8fDE3NzI5NTU5NDd8MA&ixlib=rb-4.1.0&q=80&w=1080',
    ],
  },
  {
    id: 7,
    slug: 'manali',
    images: [
      'https://images.unsplash.com/photo-1591331554229-f614ee904bcd?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtYW5hbGklMjBzbm93JTIwbW91bnRhaW5zJTIwaGltYWNoYWx8ZW58MXx8fHwxNzcyMDgzOTk1fDA&ixlib=rb-4.1.0&q=80&w=1080',
      'https://images.unsplash.com/photo-1647184544240-49cd48de3a58?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtYW5hbGklMjBzbm93JTIwcGVha3MlMjBoaW1hY2hhbCUyMG1vdW50YWluc3xlbnwxfHx8fDE3NzI5NTU5NTB8MA&ixlib=rb-4.1.0&q=80&w=1080',
      'https://images.unsplash.com/photo-1677820915325-d8ce3184c2a4?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtYW5hbGklMjBzb2xhbmclMjB2YWxsZXklMjBza2lpbmclMjBhZHZlbnR1cmV8ZW58MXx8fHwxNzcyOTU1OTUxfDA&ixlib=rb-4.1.0&q=80&w=1080',
      'https://images.unsplash.com/photo-1651955671212-24069aac2c7c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtYW5hbGklMjByb2h0YW5nJTIwcGFzcyUyMHNub3clMjBsYW5kc2NhcGV8ZW58MXx8fHwxNzcyOTU1OTUxfDA&ixlib=rb-4.1.0&q=80&w=1080',
      'https://images.unsplash.com/photo-1721797960001-2b4d316e0097?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtYW5hbGklMjBoYWRpbWJhJTIwdGVtcGxlJTIwd29vZGVuJTIwYXJjaGl0ZWN0dXJlfGVufDF8fHx8MTc3Mjk1NTk1M3ww&ixlib=rb-4.1.0&q=80&w=1080',
    ],
  },
  {
    id: 8,
    slug: 'andaman',
    images: [
      'https://images.unsplash.com/photo-1767783507322-75c1e9946091?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhbmRhbWFuJTIwYmVhY2glMjB0dXJxdW9pc2UlMjB3YXRlcnxlbnwxfHx8fDE3NzIwODM5OTV8MA&ixlib=rb-4.1.0&q=80&w=1080',
      'https://images.unsplash.com/photo-1638459032642-c658d3d888c0?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhbmRhbWFuJTIwaGF2ZWxvY2slMjBiZWFjaCUyMHR1cnF1b2lzZSUyMHdhdGVyfGVufDF8fHx8MTc3Mjk1NTk1Mnww&ixlib=rb-4.1.0&q=80&w=1080',
      'https://images.unsplash.com/photo-1632156689222-9bd17be5ae8e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhbmRhbWFuJTIwcmFkaGFuYWdhciUyMGJlYWNoJTIwd2hpdGUlMjBzYW5kfGVufDF8fHx8MTc3Mjk1NTk1M3ww&ixlib=rb-4.1.0&q=80&w=1080',
      'https://images.unsplash.com/photo-1579504514920-42528a7b96f2?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhbmRhbWFuJTIwc2N1YmElMjBkaXZpbmclMjBjb3JhbCUyMHJlZWZ8ZW58MXx8fHwxNzcyOTU1OTUzfDA&ixlib=rb-4.1.0&q=80&w=1080',
    ],
  },
  {
    id: 9,
    slug: 'udaipur',
    images: [
      'https://images.unsplash.com/photo-1696861679643-4f21bfba8fc3?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx1ZGFpcHVyJTIwbGFrZSUyMHBhbGFjZSUyMHN1bnNldHxlbnwxfHx8fDE3NzIwODM5OTZ8MA&ixlib=rb-4.1.0&q=80&w=1080',
      'https://images.unsplash.com/photo-1655106606802-3af006737563?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx1ZGFpcHVyJTIwY2l0eSUyMHBhbGFjZSUyMGxha2UlMjBwaWNob2xhfGVufDF8fHx8MTc3Mjk1NTk1Nnww&ixlib=rb-4.1.0&q=80&w=1080',
      'https://images.unsplash.com/photo-1633702738734-443da2c18f3c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx1ZGFpcHVyJTIwbGFrZSUyMHBhbGFjZSUyMHdoaXRlJTIwbWFyYmxlfGVufDF8fHx8MTc3Mjk1NTk1N3ww&ixlib=rb-4.1.0&q=80&w=1080',
      'https://images.unsplash.com/photo-1561312514-1d71b2b7e495?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx1ZGFpcHVyJTIwYm9hdCUyMHJpZGUlMjBzdW5zZXQlMjByb21hbnRpY3xlbnwxfHx8fDE3NzI5NTU5NTh8MA&ixlib=rb-4.1.0&q=80&w=1080',
      'https://images.unsplash.com/photo-1724826378302-012c8df1e761?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx1ZGFpcHVyJTIwamFnZGlzaCUyMHRlbXBsZSUyMGFyY2hpdGVjdHVyZXxlbnwxfHx8fDE3NzI5NTU5NTh8MA&ixlib=rb-4.1.0&q=80&w=1080',
    ],
  },
  {
    id: 10,
    slug: 'mumbai',
    images: [
      'https://images.unsplash.com/photo-1662475265365-a94961f78ec3?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtdW1iYWklMjBnYXRld2F5JTIwaW5kaWElMjBza3lsaW5lfGVufDF8fHx8MTc3MjA4Mzk5Nnww&ixlib=rb-4.1.0&q=80&w=1080',
      'https://images.unsplash.com/photo-1680344427682-ccb4e98a4d0b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtdW1iYWklMjBnYXRld2F5JTIwaW5kaWElMjBtb251bWVudCUyMGxhbmRtYXJrfGVufDF8fHx8MTc3Mjk1NTk1OXww&ixlib=rb-4.1.0&q=80&w=1080',
      'https://images.unsplash.com/photo-1716396674809-f9e9ef01d10e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtdW1iYWklMjBtYXJpbmUlMjBkcml2ZSUyMHN1bnNldCUyMHNreWxpbmV8ZW58MXx8fHwxNzcyOTU1OTU5fDA&ixlib=rb-4.1.0&q=80&w=1080',
      'https://images.unsplash.com/photo-1601961405399-801fb1f34581?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtdW1iYWklMjBjaGhhdHJhcGF0aSUyMHRlcm1pbnVzJTIwcmFpbHdheSUyMHN0YXRpb258ZW58MXx8fHwxNzcyOTU1OTYwfDA&ixlib=rb-4.1.0&q=80&w=1080',
      'https://images.unsplash.com/photo-1758999562410-ddc2b57d8aa0?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtdW1iYWklMjBib2xseXdvb2QlMjBmaWxtJTIwY2l0eSUyMHRvdXJ8ZW58MXx8fHwxNzcyOTU1OTYwfDA&ixlib=rb-4.1.0&q=80&w=1080',
    ],
  },
  {
    id: 11,
    slug: 'rishikesh',
    images: [
      'https://images.unsplash.com/photo-1724864814923-548d7fd5f42e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxyaXNoaWtlc2glMjByYWZ0aW5nJTIwZ2FuZ2VzJTIwYWR2ZW50dXJlfGVufDF8fHx8MTc3MjA4Mzk5N3ww&ixlib=rb-4.1.0&q=80&w=1080',
      'https://images.unsplash.com/photo-1718383537411-6f9e727ae0bb?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxyaXNoaWtlc2glMjBnYW5nYSUyMHJhZnRpbmclMjBhZHZlbnR1cmUlMjByYXBpZHN8ZW58MXx8fHwxNzcyOTU1OTYzfDA&ixlib=rb-4.1.0&q=80&w=1080',
      'https://images.unsplash.com/photo-1724432191302-6133b34c7105?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxyaXNoaWtlc2glMjBsYWtzaG1hbiUyMGpodWxhJTIwc3VzcGVuc2lvbiUyMGJyaWRnZXxlbnwxfHx8fDE3NzI5NTU5NjN8MA&ixlib=rb-4.1.0&q=80&w=1080',
      'https://images.unsplash.com/photo-1764661441867-473a59a765bc?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxyaXNoaWtlc2glMjB5b2dhJTIwbWVkaXRhdGlvbiUyMHNwaXJpdHVhbHxlbnwxfHx8fDE3NzI5NTU5NjR8MA&ixlib=rb-4.1.0&q=80&w=1080',
      'https://images.unsplash.com/photo-1718383537744-13289af20e12?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxyaXNoaWtlc2glMjBnYW5nZXMlMjByaXZlciUyMHRlbXBsZSUyMGhpbGxzfGVufDF8fHx8MTc3Mjk1NTk2NHww&ixlib=rb-4.1.0&q=80&w=1080',
    ],
  },
  {
    id: 12,
    slug: 'hampi',
    images: [
      'https://images.unsplash.com/photo-1722934804353-0d9f6a55ab5e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxoYW1waSUyMHZpamF5YW5hZ2FyYSUyMHRlbXBsZSUyMHJ1aW5zfGVufDF8fHx8MTc3MjA4Mzk5N3ww&ixlib=rb-4.1.0&q=80&w=1080',
      'https://images.unsplash.com/photo-1651569213711-b29d1fc3f995?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxoYW1waSUyMHZpdHRhbGElMjB0ZW1wbGUlMjBzdG9uZSUyMGNoYXJpb3R8ZW58MXx8fHwxNzcyOTU1OTY1fDA&ixlib=rb-4.1.0&q=80&w=1080',
      'https://images.unsplash.com/photo-1767615047003-540dc546ccb8?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxoYW1waSUyMGJvdWxkZXIlMjBsYW5kc2NhcGUlMjBhbmNpZW50JTIwcnVpbnN8ZW58MXx8fHwxNzcyOTU1OTY2fDA&ixlib=rb-4.1.0&q=80&w=1080',
      'https://images.unsplash.com/photo-1653775265818-6fb9337a10a0?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxoYW1waSUyMHR1bmdhYmhhZHJhJTIwcml2ZXIlMjBzdW5zZXQlMjBjb3JhY2xlfGVufDF8fHx8MTc3Mjk1NTk2Nnww&ixlib=rb-4.1.0&q=80&w=1080',
    ],
  },
];

/**
 * Get images for a specific destination by ID
 */
export function getDestinationImages(destinationId: number): string[] {
  const destination = destinationImages.find(d => d.id === destinationId);
  return destination?.images || [];
}

/**
 * Get images for a specific destination by slug
 */
export function getDestinationImagesBySlug(slug: string): string[] {
  const destination = destinationImages.find(d => d.slug === slug);
  return destination?.images || [];
}

/**
 * Get destination slug by ID
 */
export function getDestinationSlug(destinationId: number): string | undefined {
  const destination = destinationImages.find(d => d.id === destinationId);
  return destination?.slug;
}

/**
 * Check if destination has images
 */
export function hasDestinationImages(destinationId: number): boolean {
  const images = getDestinationImages(destinationId);
  return images.length > 0;
}

/**
 * Keyword photo sources used to guarantee every destination shows 10+ photos.
 * The verified photos above come first; these top the gallery up.
 * Tip: replace any of these with your own licensed photos at any time.
 */
const FILLER_TAGS: Record<number, string[]> = {
  1: ['tajmahal', 'agra', 'agrafort', 'mughal', 'fatehpursikri', 'india,monument'],
  2: ['goa', 'goa,beach', 'palolem', 'calangute', 'goa,church', 'india,beach'],
  3: ['kerala', 'backwaters', 'alleppey', 'munnar', 'houseboat', 'kochi'],
  4: ['jaipur', 'hawamahal', 'amberfort', 'rajasthan', 'jaipur,palace', 'jaipur,market'],
  5: ['ladakh', 'pangong', 'leh', 'nubra', 'ladakh,monastery', 'himalaya'],
  6: ['varanasi', 'ganges', 'varanasi,ghat', 'benares', 'ganga,aarti', 'india,temple'],
  7: ['manali', 'himachal', 'rohtang', 'solang', 'himalaya,snow', 'kullu'],
  8: ['andaman', 'havelock', 'portblair', 'andaman,beach', 'andaman,sea', 'india,island'],
  9: ['udaipur', 'lakepichola', 'udaipur,palace', 'rajasthan,lake', 'jagmandir', 'citypalace'],
  10: ['mumbai', 'gatewayofindia', 'marinedrive', 'mumbai,skyline', 'bombay', 'mumbai,street'],
  11: ['rishikesh', 'rafting', 'laxmanjhula', 'rishikesh,yoga', 'ganga', 'himalaya,river'],
  12: ['hampi', 'vijayanagara', 'hampi,temple', 'virupaksha', 'karnataka,ruins', 'hampi,boulders'],
};

export function getGalleryCandidates(destinationId: number, ownerImages: string[] = []): string[] {
  const verified = [...ownerImages, ...getDestinationImages(destinationId)];
  const tags = FILLER_TAGS[destinationId] || ['india,travel'];
  const fillers = tags.flatMap((t, i) => [1, 2].map((n) => `https://loremflickr.com/1200/800/${t}?lock=${destinationId * 100 + i * 2 + n}`));
  return [...verified, ...fillers];
}

/**
 * Preloads candidates and reports only the images that really load (in order),
 * so the gallery never shows broken tiles and always reaches `target` photos when possible.
 */
export function loadGalleryImages(destinationId: number, onUpdate: (imgs: string[]) => void, target = 12, ownerImages: string[] = []) {
  const candidates = getGalleryCandidates(destinationId, ownerImages);
  const ok: (string | null)[] = candidates.map(() => null);
  let cancelled = false;
  candidates.forEach((src, i) => {
    const img = new Image();
    const timer = setTimeout(() => { img.src = ''; }, 12000);
    img.onload = () => {
      clearTimeout(timer);
      if (cancelled) return;
      ok[i] = src;
      onUpdate(ok.filter(Boolean).slice(0, Math.max(target, 10, ownerImages.length + 10)) as string[]);
    };
    img.onerror = () => clearTimeout(timer);
    img.src = src;
  });
  return () => { cancelled = true; };
}
