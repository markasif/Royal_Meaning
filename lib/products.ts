import { Product } from "@/types";

export interface StoreProduct extends Product {
  sizes: string[];
  colors: { name: string; hex: string }[];
  isNew?: boolean;
  isBestseller?: boolean;
  rating: number;
  reviewsCount: number;
  originalPrice?: number; // For discount displays
  inStock: boolean;
}

export const PRODUCTS: StoreProduct[] = [
  {
    id: "royal-dress-1",
    name: "Royal Crown Cream Linen Dress",
    description: "A majestic long dress in cream organic linen, featuring a statement hand-embroidered gold crown insignia on the chest. Relaxed drape, breathable French flax, designed for pure comfort.",
    price: 245.00,
    originalPrice: 280.00,
    image: "ladies_design",
    category: "women",
    sizes: ["XS", "S", "M", "L", "XL"],
    colors: [
      { name: "Linen Cream", hex: "#f4f3eb" }
    ],
    rating: 5.0,
    reviewsCount: 18,
    isBestseller: true,
    isNew: true,
    inStock: true
  },
  {
    id: "royal-skirt-rust",
    name: "Eternal Rust Linen Skirt",
    description: "A flowing A-line midi skirt in rich rust-brown organic linen. Finished with our signature gold crown waist embroidery. Designed for graceful motion.",
    price: 165.00,
    image: "ladies_dress",
    category: "women",
    sizes: ["XS", "S", "M", "L", "XL"],
    colors: [
      { name: "Rust Orange", hex: "#b25a38" }
    ],
    rating: 4.9,
    reviewsCount: 22,
    isBestseller: true,
    isNew: true,
    inStock: true
  },
  {
    id: "women-blouse-white",
    name: "Elysian Linen Blouse",
    description: "An elegant wrap blouse for women in crisp white linen. Styled with puff sleeves and adjustable tie closure.",
    price: 120.00,
    image: "blouse-white",
    category: "women",
    sizes: ["XS", "S", "M", "L", "XL"],
    colors: [
      { name: "White", hex: "#ffffff" }
    ],
    rating: 4.8,
    reviewsCount: 14,
    isNew: true,
    inStock: true
  },
  {
    id: "women-trousers-sage",
    name: "Aura Sage Linen Trousers",
    description: "Flowy, wide-leg women's trousers woven from organic French flax linen. Features a relaxed drape with a comfortable elastic waist.",
    price: 140.00,
    image: "ladies_design",
    category: "women",
    sizes: ["XS", "S", "M", "L", "XL"],
    colors: [
      { name: "Linen Cream", hex: "#f4f3eb" }
    ],
    rating: 4.9,
    reviewsCount: 20,
    isBestseller: true,
    inStock: true
  },
  {
    id: "match-set-emerald",
    name: "Royal Emerald Linen Match Set",
    description: "The ultimate matching resort set for Father & Son. Tailored from 100% fine French linen in our signature forest green. Features subtle embroidered crown accents.",
    price: 185.00,
    originalPrice: 220.00,
    image: "match-emerald",
    category: "matching-sets",
    sizes: ["S", "M", "L", "XL", "4Y", "6Y", "8Y", "10Y"],
    colors: [
      { name: "Forest Green", hex: "#004225" },
      { name: "Linen Cream", hex: "#f4f3eb" }
    ],
    rating: 4.9,
    reviewsCount: 38,
    isBestseller: true,
    isNew: true,
    inStock: true
  },
  {
    id: "match-set-tan",
    name: "Sand Dunes Linen Match Set",
    description: "Father & Son coordinating resort collar shirt set in an earthy sand colorway. Breathable, pre-washed linen that gets softer with every wear.",
    price: 175.00,
    image: "match-tan",
    category: "matching-sets",
    sizes: ["S", "M", "L", "XL", "4Y", "6Y", "8Y", "10Y"],
    colors: [
      { name: "Sandstone", hex: "#d0cca7" },
      { name: "Ocean Blue", hex: "#8fb5c4" }
    ],
    rating: 4.8,
    reviewsCount: 24,
    isBestseller: false,
    isNew: false,
    inStock: true
  },
  {
    id: "dad-polo-white",
    name: "Dad Signature Linen Polo",
    description: "Premium Men's linen-blend knit polo shirt. Combining the structure of a collar with the lightweight breathability of pure organic linen. Features a gold crown chest embroidery.",
    price: 95.00,
    image: "dad-polo-white",
    category: "men",
    sizes: ["S", "M", "L", "XL", "XXL"],
    colors: [
      { name: "White", hex: "#ffffff" },
      { name: "Forest Green", hex: "#004225" },
      { name: "Sandstone", hex: "#d0cca7" }
    ],
    rating: 4.7,
    reviewsCount: 52,
    isBestseller: true,
    inStock: true
  },
  {
    id: "dad-shirt-emerald",
    name: "Dad Imperial Forest Shirt",
    description: "Long-sleeved luxury button-down linen shirt for men. Structured collar, vegetable-ivory buttons, and a perfect relaxed-tailored drape.",
    price: 110.00,
    image: "dad-shirt-emerald",
    category: "men",
    sizes: ["S", "M", "L", "XL", "XXL"],
    colors: [
      { name: "Forest Green", hex: "#004225" },
      { name: "White", hex: "#ffffff" }
    ],
    rating: 4.9,
    reviewsCount: 41,
    isNew: true,
    inStock: true
  },
  {
    id: "dad-shirt-sage",
    name: "Sage Forest Linen Pocket Shirt",
    description: "Premium pre-washed linen button-down shirt in a soft sage green. Features a detailed golden crown embroidery on the front pocket. Garment-dyed for a unique vintage drape.",
    price: 115.00,
    image: "shirt",
    category: "men",
    sizes: ["S", "M", "L", "XL", "XXL"],
    colors: [
      { name: "Sage Green", hex: "#a3b899" }
    ],
    rating: 4.9,
    reviewsCount: 33,
    isNew: true,
    inStock: true
  },
  {
    id: "son-polo-white",
    name: "Son Signature Linen Polo",
    description: "Coordinating boy's linen-knit polo shirt. Soft, itch-free organic linen blend, perfect for active days. Features the identical gold crown embroidery.",
    price: 65.00,
    image: "son-polo-white",
    category: "child",
    sizes: ["4Y", "6Y", "8Y", "10Y", "12Y"],
    colors: [
      { name: "White", hex: "#ffffff" },
      { name: "Forest Green", hex: "#004225" }
    ],
    rating: 4.8,
    reviewsCount: 31,
    isBestseller: true,
    inStock: true
  },
  {
    id: "son-shirt-emerald",
    name: "Son Imperial Forest Shirt",
    description: "Long-sleeve fine linen shirt for boys. Breathable weave with rolled-sleeve tabs so they can play comfortably while looking sharp.",
    price: 75.00,
    image: "son-shirt-emerald",
    category: "child",
    sizes: ["4Y", "6Y", "8Y", "10Y"],
    colors: [
      { name: "Forest Green", hex: "#004225" }
    ],
    rating: 4.7,
    reviewsCount: 12,
    isNew: true,
    inStock: true
  },
  {
    id: "son-shirt-sand",
    name: "Son Resort Sandstone Shirt",
    description: "Short-sleeve linen resort collar shirt for boys. Light, airy, and matching dad's sunset look.",
    price: 59.00,
    image: "son-shirt-sand",
    category: "child",
    sizes: ["4Y", "6Y", "8Y", "10Y"],
    colors: [
      { name: "Sandstone", hex: "#d0cca7" }
    ],
    rating: 4.5,
    reviewsCount: 8,
    inStock: true
  },
  {
    id: "trousers-cream",
    name: "Men's Classic Linen Trousers",
    description: "Relaxed tailored trousers woven from premium high-grade linen. Drawstring and elastic back waist for comfort, with structured belt loops for formal wear.",
    price: 125.00,
    image: "trousers-cream",
    category: "men",
    sizes: ["30", "32", "34", "36"],
    colors: [
      { name: "Linen Cream", hex: "#f4f3eb" },
      { name: "Forest Green", hex: "#004225" }
    ],
    rating: 4.9,
    reviewsCount: 64,
    isBestseller: true,
    inStock: true
  },
  {
    id: "shorts-boy-cream",
    name: "Boy's Classic Linen Shorts",
    description: "Breathable and sturdy linen shorts for boys. Featuring a soft interior waistband, functional pockets, and adjustable drawstring cord.",
    price: 49.00,
    image: "shorts-boy-cream",
    category: "child",
    sizes: ["4Y", "6Y", "8Y", "10Y"],
    colors: [
      { name: "Linen Cream", hex: "#f4f3eb" }
    ],
    rating: 4.6,
    reviewsCount: 17,
    inStock: true
  },
  {
    id: "accessory-pillow-set",
    name: "Crown Embroidered Linen Pillow Set",
    description: "A pair of luxury cream throw pillows woven from 100% European flax linen. Exquisitely finished with a gold crown corner embroidery. Includes premium down inserts.",
    price: 95.00,
    image: "pillow",
    category: "accessories",
    sizes: ["Standard"],
    colors: [
      { name: "Linen Cream", hex: "#f4f3eb" }
    ],
    rating: 4.9,
    reviewsCount: 15,
    isNew: true,
    inStock: true
  },
  {
    id: "accessory-belt",
    name: "Royal Crown Leather Belt",
    description: "Premium vegetable-tanned Italian leather belt. Featuring a custom cast brass buckle in the shape of the Royal Meaning crown.",
    price: 85.00,
    image: "accessory-belt",
    category: "accessories",
    sizes: ["M", "L"],
    colors: [
      { name: "Tan Brown", hex: "#8b5a2b" },
      { name: "Black", hex: "#111111" }
    ],
    rating: 4.9,
    reviewsCount: 22,
    isNew: true,
    inStock: true
  }
];

export const CATEGORIES = [
  { id: "all", name: "Shop All" },
  { id: "men", name: "Men" },
  { id: "women", name: "Women" },
  { id: "child", name: "Child" },
  { id: "matching-sets", name: "Matching Sets" },
  { id: "accessories", name: "Accessories" }
];
