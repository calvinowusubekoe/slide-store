const slides = [
  {
    id: 1,
    name: 'Classic Black Slide',
    price: 'GHS 150',
    image: 'https://images.unsplash.com/photo-1549298916-b41d501d3772?w=400&h=300&fit=crop&crop=center&auto=format&q=80',
    description: 'Timeless black slides with premium comfort. Perfect for everyday wear with a sleek, minimalist design.',
    category: 'Classic',
    inStock: true,
    rating: 4.8,
    reviews: 124,
    sizes: ['6', '7', '8', '9', '10', '11', '12'],
    colors: ['Black', 'Navy', 'Gray'],
    availableColors: [
      { name: 'Black', hex: '#000000' },
      { name: 'Navy', hex: '#1e3a8a' },
      { name: 'Gray', hex: '#6b7280' }
    ]
  },
  {
    id: 2,
    name: 'Comfort Grey Slide',
    price: 'GHS 120',
    image: 'https://images.unsplash.com/photo-1606107557195-0e29a4b5b4aa?w=400&h=300&fit=crop&crop=center&auto=format&q=80',
    description: 'Ultra-comfortable grey slides with memory foam insole. Ideal for home and casual outings.',
    category: 'Comfort',
    inStock: true,
    rating: 4.9,
    reviews: 89,
    sizes: ['6', '7', '8', '9', '10', '11', '12'],
    colors: ['Gray', 'Light Gray', 'Charcoal'],
    availableColors: [
      { name: 'Gray', hex: '#6b7280' },
      { name: 'Light Gray', hex: '#9ca3af' },
      { name: 'Charcoal', hex: '#374151' }
    ]
  },
  {
    id: 3,
    name: 'Premium Brown Leather',
    price: 'GHS 200',
    image: 'https://images.unsplash.com/photo-1608231387042-66d1773070a5?w=400&h=300&fit=crop&crop=center&auto=format&q=80',
    description: 'Handcrafted brown leather slides with superior quality. Elegant design for sophisticated comfort.',
    category: 'Premium',
    inStock: true,
    rating: 4.7,
    reviews: 67,
    sizes: ['7', '8', '9', '10', '11'],
    colors: ['Brown', 'Tan', 'Cognac'],
    availableColors: [
      { name: 'Brown', hex: '#92400e' },
      { name: 'Tan', hex: '#d97706' },
      { name: 'Cognac', hex: '#a16207' }
    ]
  },
  {
    id: 4,
    name: 'Sport White Slide',
    price: 'GHS 130',
    image: 'https://images.unsplash.com/photo-1606107557195-0e29a4b5b4aa?w=400&h=300&fit=crop&crop=center&auto=format&q=80',
    description: 'Lightweight white sports slides with breathable design. Perfect for gym and athletic activities.',
    category: 'Sport',
    inStock: true,
    rating: 4.6,
    reviews: 156,
    sizes: ['6', '7', '8', '9', '10', '11', '12'],
    colors: ['White', 'Light Blue', 'Light Gray'],
    availableColors: [
      { name: 'White', hex: '#ffffff' },
      { name: 'Light Blue', hex: '#93c5fd' },
      { name: 'Light Gray', hex: '#f3f4f6' }
    ]
  },
  {
    id: 5,
    name: 'Luxury Gold Accent',
    price: 'GHS 250',
    image: 'https://images.unsplash.com/photo-1549298916-b41d501d3772?w=400&h=300&fit=crop&crop=center&auto=format&q=80',
    description: 'Premium slides with elegant gold accents. The perfect blend of luxury and comfort for special occasions.',
    category: 'Luxury',
    inStock: true,
    rating: 4.9,
    reviews: 43,
    sizes: ['7', '8', '9', '10', '11'],
    colors: ['Black', 'White', 'Navy'],
    availableColors: [
      { name: 'Black', hex: '#000000' },
      { name: 'White', hex: '#ffffff' },
      { name: 'Navy', hex: '#1e3a8a' }
    ]
  },
  {
    id: 6,
    name: 'Eco-Friendly Bamboo',
    price: 'GHS 180',
    image: 'https://images.unsplash.com/photo-1608231387042-66d1773070a5?w=400&h=300&fit=crop&crop=center&auto=format&q=80',
    description: 'Sustainable bamboo slides with eco-friendly materials. Comfortable and environmentally conscious.',
    category: 'Eco',
    inStock: true,
    rating: 4.8,
    reviews: 78,
    sizes: ['6', '7', '8', '9', '10', '11', '12'],
    colors: ['Natural', 'Light Brown', 'Beige'],
    availableColors: [
      { name: 'Natural', hex: '#fef3c7' },
      { name: 'Light Brown', hex: '#d6d3d1' },
      { name: 'Beige', hex: '#f5f5dc' }
    ]
  },
  {
    id: 7,
    name: 'Navy Blue Classic',
    price: 'GHS 140',
    image: 'https://images.unsplash.com/photo-1606107557195-0e29a4b5b4aa?w=400&h=300&fit=crop&crop=center&auto=format&q=80',
    description: 'Sophisticated navy blue slides with classic styling. Versatile design for any casual occasion.',
    category: 'Classic',
    inStock: true,
    rating: 4.7,
    reviews: 92,
    sizes: ['6', '7', '8', '9', '10', '11', '12'],
    colors: ['Navy', 'Royal Blue', 'Dark Blue'],
    availableColors: [
      { name: 'Navy', hex: '#1e3a8a' },
      { name: 'Royal Blue', hex: '#2563eb' },
      { name: 'Dark Blue', hex: '#1e40af' }
    ]
  },
  {
    id: 8,
    name: 'Summer Beach Slide',
    price: 'GHS 110',
    image: 'https://images.unsplash.com/photo-1549298916-b41d501d3772?w=400&h=300&fit=crop&crop=center&auto=format&q=80',
    description: 'Perfect beach slides with quick-dry material. Lightweight and comfortable for summer adventures.',
    category: 'Beach',
    inStock: true,
    rating: 4.5,
    reviews: 134,
    sizes: ['6', '7', '8', '9', '10', '11', '12'],
    colors: ['White', 'Light Blue', 'Coral', 'Yellow'],
    availableColors: [
      { name: 'White', hex: '#ffffff' },
      { name: 'Light Blue', hex: '#93c5fd' },
      { name: 'Coral', hex: '#fb7185' },
      { name: 'Yellow', hex: '#fde047' }
    ]
  },
  {
    id: 9,
    name: 'Premium White Leather',
    price: 'GHS 220',
    image: 'https://images.unsplash.com/photo-1606107557195-0e29a4b5b4aa?w=400&h=300&fit=crop&crop=center&auto=format&q=80',
    description: 'Elegant white leather slides with premium stitching. Perfect for both casual and semi-formal occasions.',
    category: 'Premium',
    inStock: true,
    rating: 4.8,
    reviews: 56,
    sizes: ['7', '8', '9', '10', '11'],
    colors: ['White', 'Cream', 'Off-White'],
    availableColors: [
      { name: 'White', hex: '#ffffff' },
      { name: 'Cream', hex: '#fef3c7' },
      { name: 'Off-White', hex: '#fafaf9' }
    ]
  },
  {
    id: 10,
    name: 'Athletic Performance',
    price: 'GHS 160',
    image: 'https://images.unsplash.com/photo-1608231387042-66d1773070a5?w=400&h=300&fit=crop&crop=center&auto=format&q=80',
    description: 'High-performance athletic slides with advanced cushioning technology. Ideal for post-workout recovery.',
    category: 'Sport',
    inStock: true,
    rating: 4.7,
    reviews: 89,
    sizes: ['6', '7', '8', '9', '10', '11', '12'],
    colors: ['Black', 'Gray', 'Red', 'Blue'],
    availableColors: [
      { name: 'Black', hex: '#000000' },
      { name: 'Gray', hex: '#6b7280' },
      { name: 'Red', hex: '#ef4444' },
      { name: 'Blue', hex: '#3b82f6' }
    ]
  },
  {
    id: 11,
    name: 'Casual Comfort Plus',
    price: 'GHS 135',
    image: 'https://images.unsplash.com/photo-1549298916-b41d501d3772?w=400&h=300&fit=crop&crop=center&auto=format&q=80',
    description: 'Extra comfortable slides with enhanced arch support. Perfect for long hours of wear.',
    category: 'Comfort',
    inStock: true,
    rating: 4.9,
    reviews: 112,
    sizes: ['6', '7', '8', '9', '10', '11', '12'],
    colors: ['Gray', 'Black', 'Brown', 'Navy'],
    availableColors: [
      { name: 'Gray', hex: '#6b7280' },
      { name: 'Black', hex: '#000000' },
      { name: 'Brown', hex: '#92400e' },
      { name: 'Navy', hex: '#1e3a8a' }
    ]
  },
  {
    id: 12,
    name: 'Designer Collection',
    price: 'GHS 280',
    image: 'https://images.unsplash.com/photo-1606107557195-0e29a4b5b4aa?w=400&h=300&fit=crop&crop=center&auto=format&q=80',
    description: 'Exclusive designer slides with unique patterns and premium materials. Limited edition collection.',
    category: 'Luxury',
    inStock: true,
    rating: 4.9,
    reviews: 34,
    sizes: ['7', '8', '9', '10', '11'],
    colors: ['Black', 'White', 'Gold', 'Silver'],
    availableColors: [
      { name: 'Black', hex: '#000000' },
      { name: 'White', hex: '#ffffff' },
      { name: 'Gold', hex: '#fbbf24' },
      { name: 'Silver', hex: '#9ca3af' }
    ]
  }
];

export default slides;