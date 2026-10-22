export type Product = {
  id: string
  name: string
  category: string
  price: number
  originalPrice?: number
  image: string
  description: string
  sizes: string[]
  colors: string[]
  badge?: string
}

export const products: Product[] = [
  { id: 'linen-coord', name: 'The Linen Co-ord', category: 'Women', price: 2499, originalPrice: 3299, image: 'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&w=900&q=85', description: 'A considered two-piece in breathable linen, designed for sunlit days and slow evenings.', sizes: ['XS', 'S', 'M', 'L', 'XL'], colors: ['Sand', 'Black'], badge: 'Bestseller' },
  { id: 'silk-shirt', name: 'Silk Blend Shirt', category: 'Men', price: 1899, image: 'https://images.unsplash.com/photo-1602810318383-e386cc2a3ccf?auto=format&fit=crop&w=900&q=85', description: 'A relaxed silk-blend shirt with a soft hand-feel and clean, considered lines.', sizes: ['S', 'M', 'L', 'XL'], colors: ['Ivory', 'Charcoal'] },
  { id: 'sculpted-bag', name: 'Sculpted Shoulder Bag', category: 'Accessories', price: 1599, originalPrice: 2199, image: 'https://images.unsplash.com/photo-1584917865442-de89df76afd3?auto=format&fit=crop&w=900&q=85', description: 'A softly structured shoulder bag that carries the everyday with quiet confidence.', sizes: ['One size'], colors: ['Espresso', 'Cream'], badge: 'New' },
  { id: 'leather-loafers', name: 'Leather Loafers', category: 'Footwear', price: 2799, image: 'https://images.unsplash.com/photo-1533867617858-e7b97e060509?auto=format&fit=crop&w=900&q=85', description: 'Polished leather loafers with a timeless almond toe and cushioned insole.', sizes: ['6', '7', '8', '9', '10'], colors: ['Tan', 'Black'] },
  { id: 'drape-dress', name: 'Drape Midi Dress', category: 'Women', price: 2999, image: 'https://images.unsplash.com/photo-1595777457583-95e059d581b8?auto=format&fit=crop&w=900&q=85', description: 'An elegant midi silhouette with a fluid drape that moves beautifully.', sizes: ['XS', 'S', 'M', 'L'], colors: ['Oat', 'Onyx'], badge: 'New' },
  { id: 'utility-jacket', name: 'Utility Overshirt', category: 'Men', price: 2299, originalPrice: 2899, image: 'https://images.unsplash.com/photo-1551488831-00ddcb6c6bd3?auto=format&fit=crop&w=900&q=85', description: 'A versatile layer in structured cotton twill, made for everyday uniforming.', sizes: ['S', 'M', 'L', 'XL'], colors: ['Olive', 'Black'] },
  { id: 'silk-scarf', name: 'Hand-rolled Silk Scarf', category: 'Accessories', price: 899, image: 'https://images.unsplash.com/photo-1601924994987-69e26d50dc26?auto=format&fit=crop&w=900&q=85', description: 'A luminous silk scarf finished with a hand-rolled edge and an abstract print.', sizes: ['One size'], colors: ['Print'] },
  { id: 'minimal-sneakers', name: 'Minimal Court Sneakers', category: 'Footwear', price: 2399, image: 'https://images.unsplash.com/photo-1495555961986-6d4c1ecb7be3?auto=format&fit=crop&w=900&q=85', description: 'Clean-lined court sneakers in supple vegan leather with a padded footbed.', sizes: ['6', '7', '8', '9', '10'], colors: ['White', 'Black'] }
]

export const categories = [
  { name: 'Women', image: 'https://images.unsplash.com/photo-1483985988355-763728e1935b?auto=format&fit=crop&w=900&q=85' },
  { name: 'Men', image: 'https://images.unsplash.com/photo-1490578474895-699cd4e2cf59?auto=format&fit=crop&w=900&q=85' },
  { name: 'Accessories', image: 'https://images.unsplash.com/photo-1492707892479-7bc8d5a4ee93?auto=format&fit=crop&w=900&q=85' },
  { name: 'Footwear', image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=900&q=85' }
]
