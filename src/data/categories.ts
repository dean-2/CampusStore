export type Category = {
  id: string;
  name: string;
  image: string;
};

export const categories: Category[] = [
  {
    id: 'stationery',
    name: 'Stationery',
    image:
      'https://images.unsplash.com/photo-1511871893393-82e9c16b81e3?auto=format&fit=crop&w=600&q=80',
  },
  {
    id: 'snacks',
    name: 'Snacks & Drinks',
    image:
      'https://images.unsplash.com/photo-1763469866616-2d7d7198c46c?auto=format&fit=crop&w=600&q=80',
  },
  {
    id: 'study-gear',
    name: 'Study Gear',
    image:
      'https://images.unsplash.com/photo-1654977966157-f7d3c1f222c8?auto=format&fit=crop&w=600&q=80',
  },
  {
    id: 'room-essentials',
    name: 'Room Essentials',
    image:
      'https://images.unsplash.com/photo-1519219788971-8d9797e0928e?auto=format&fit=crop&w=600&q=80',
  },
];
