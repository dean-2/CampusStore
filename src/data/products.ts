export type Product = {
  id: string;
  categoryId: string;
  name: string;
  price: number;
  quantity: string;
  image: string;
};

export const products: Product[] = [
  {
    id: 'st-notebook',
    categoryId: 'stationery',
    name: 'Classmate Spiral Notebook',
    price: 85,
    quantity: '200 pages',
    image:
      'https://images.unsplash.com/photo-1523635050353-f5b60dafa07c?auto=format&fit=crop&w=600&q=80',
  },
  {
    id: 'st-pencils',
    categoryId: 'stationery',
    name: 'HB Wooden Pencil Pack',
    price: 40,
    quantity: 'Pack of 5',
    image:
      'https://plus.unsplash.com/premium_photo-1667984733216-9c38d3d308eb?auto=format&fit=crop&w=600&q=80',
  },
  {
    id: 'st-sticky-notes',
    categoryId: 'stationery',
    name: 'Sticky Note Pads',
    price: 45,
    quantity: '200 sheets',
    image:
      'https://images.unsplash.com/photo-1580934174026-8142803ebb5b?auto=format&fit=crop&w=600&q=80',
  },
  {
    id: 'sn-peanuts',
    categoryId: 'snacks',
    name: 'Roasted Salted Peanuts',
    price: 35,
    quantity: '60 g pack',
    image:
      'https://images.unsplash.com/photo-1648473546648-4d493a5779f6?auto=format&fit=crop&w=600&q=80',
  },
  {
    id: 'sn-cold-coffee',
    categoryId: 'snacks',
    name: 'Classic Cold Coffee',
    price: 60,
    quantity: '250 ml',
    image:
      'https://images.unsplash.com/photo-1527156231393-7023794f363c?auto=format&fit=crop&w=600&q=80',
  },
  {
    id: 'sn-granola',
    categoryId: 'snacks',
    name: 'Almond Crunch Granola Bar',
    price: 45,
    quantity: '45 g bar',
    image:
      'https://plus.unsplash.com/premium_photo-1726567910881-8130e305bfdd?auto=format&fit=crop&w=600&q=80',
  },
  {
    id: 'sg-charger',
    categoryId: 'study-gear',
    name: 'GaN Fast Charger & USB-C Cable',
    price: 699,
    quantity: '1 set',
    image:
      'https://images.unsplash.com/photo-1778854097091-2d983a903b04?auto=format&fit=crop&w=600&q=80',
  },
  {
    id: 'sg-headphones',
    categoryId: 'study-gear',
    name: 'Wireless Study Headphones',
    price: 899,
    quantity: '1 unit',
    image:
      'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=600&q=80',
  },
  {
    id: 'sg-laptop-stand',
    categoryId: 'study-gear',
    name: 'Wooden Laptop Desk Riser',
    price: 549,
    quantity: '1 unit',
    image:
      'https://images.unsplash.com/photo-1641057350568-babe1e84aedf?auto=format&fit=crop&w=600&q=80',
  },
  {
    id: 'rm-water-bottle',
    categoryId: 'room-essentials',
    name: 'Purified Drinking Water',
    price: 20,
    quantity: '1 litre',
    image:
      'https://images.unsplash.com/photo-1523362628745-0c100150b504?auto=format&fit=crop&w=600&q=80',
  },
  {
    id: 'rm-desk-lamp',
    categoryId: 'room-essentials',
    name: 'LED Study Desk Lamp',
    price: 499,
    quantity: '1 unit',
    image:
      'https://images.unsplash.com/photo-1510851896000-498520af2236?auto=format&fit=crop&w=600&q=80',
  },
  {
    id: 'rm-night-lamp',
    categoryId: 'room-essentials',
    name: 'Warm Bedside Night Lamp',
    price: 399,
    quantity: '1 unit',
    image:
      'https://images.unsplash.com/photo-1569428047118-ae9338065103?auto=format&fit=crop&w=600&q=80',
  },
];
