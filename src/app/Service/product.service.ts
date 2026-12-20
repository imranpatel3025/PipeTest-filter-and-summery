import { Injectable } from '@angular/core';
import { Iproduct } from '../model/product';

@Injectable({
  providedIn: 'root'
})
export class ProductService {

   products : Array<Iproduct>= [

  {
    product_id: 101,
    sku: "ELC-IP15-128",
    name: "Apple iPhone 15",
    description: "Apple iPhone 15 with 128GB storage, advanced dual camera system, Dynamic Island, A16 Bionic chip and Super Retina XDR display.",
    brand: "Apple",
    category: "Electronics",
    sub_category: "Smartphones",
    price: 59999,
    original_price: 69999,
    discount_percentage: 14,
    images: [
    
      "https://images.unsplash.com/photo-1592750475338-74b7b21085ab?w=800"
    ],
    rating: 4.8,
    reviews_count: 2450,
    stock: 25,
    colors: ["Black", "Blue", "Pink"],
    sizes: [],
    tags: ["iphone", "apple", "smartphone"],
    is_featured: true,
    is_available: true,
    created_at: "2026-11-15"
  },

  {
    product_id: 102,
    sku: "ELC-SAM-S24",
    name: "Samsung Galaxy S24",
    description: "Premium Samsung smartphone featuring AMOLED display, advanced AI features, professional camera and powerful processor.",
    brand: "Samsung",
    category: "Electronics",
    sub_category: "Smartphones",
    price: 54999,
    original_price: 64999,
    discount_percentage: 15,
    images: [
      "https://images.unsplash.com/photo-1610945265064-0e34e5519bbf?w=800"
    ],
    rating: 4.6,
    reviews_count: 1850,
    stock: 40,
    colors: ["Black", "Grey", "Violet"],
    sizes: [],
    tags: ["samsung", "android", "smartphone"],
    is_featured: true,
    is_available: true,
    created_at: "2026-11-12"
  },

  {
    product_id: 103,
    sku: "ELC-MBP-M3",
    name: "Apple MacBook Air M3",
    description: "Lightweight laptop powered by Apple M3 chip with 13.6-inch Liquid Retina display, 16GB unified memory and long battery life.",
    brand: "Apple",
    category: "Electronics",
    sub_category: "Laptops",
    price: 109999,
    original_price: 119999,
    discount_percentage: 8,
    images: [
      "https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=800"
    ],
    rating: 4.9,
    reviews_count: 980,
    stock: 15,
    colors: ["Silver", "Midnight", "Starlight"],
    sizes: [],
    tags: ["macbook", "laptop", "apple"],
    is_featured: true,
    is_available: true,
    created_at: "2026-11-10"
  },

  {
    product_id: 104,
    sku: "ELC-SONY-WH",
    name: "Sony Wireless Headphones",
    description: "Over-ear wireless headphones with active noise cancellation, premium sound quality, comfortable ear cushions and extended battery backup.",
    brand: "Sony",
    category: "Electronics",
    sub_category: "Headphones",
    price: 7999,
    original_price: 9999,
    discount_percentage: 20,
    images: [
      "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=800"
    ],
    rating: 4.5,
    reviews_count: 760,
    stock: 60,
    colors: ["Black", "White"],
    sizes: [],
    tags: ["headphones", "wireless", "audio"],
    is_featured: false,
    is_available: true,
    created_at: "2026-11-09"
  },

  {
    product_id: 105,
    sku: "ELC-APPLE-WATCH",
    name: "Apple Watch Series",
    description: "Smartwatch with fitness tracking, heart rate monitoring, notifications, workout tracking and a premium touchscreen display.",
    brand: "Apple",
    category: "Electronics",
    sub_category: "Smartwatches",
    price: 32999,
    original_price: 39999,
    discount_percentage: 17,
    images: [
      "https://images.unsplash.com/photo-1434493789847-2f02dc6ca35d?w=800"
    ],
    rating: 4.7,
    reviews_count: 620,
    stock: 35,
    colors: ["Black", "Silver", "Blue"],
    sizes: ["41mm", "45mm"],
    tags: ["watch", "smartwatch", "fitness"],
    is_featured: true,
    is_available: true,
    created_at: "2026-11-08"
  },

  {
    product_id: 106,
    sku: "ELC-CANON-EOS",
    name: "Canon DSLR Camera",
    description: "Digital DSLR camera with high-resolution sensor, interchangeable lens support, autofocus and professional photography capabilities.",
    brand: "Canon",
    category: "Electronics",
    sub_category: "Cameras",
    price: 45999,
    original_price: 52999,
    discount_percentage: 13,
    images: [
      "https://images.unsplash.com/photo-1516035069371-29a1b244cc32?w=800"
    ],
    rating: 4.6,
    reviews_count: 410,
    stock: 12,
    colors: ["Black"],
    sizes: [],
    tags: ["camera", "photography", "dslr"],
    is_featured: false,
    is_available: true,
    created_at: "2026-11-07"
  },

  {
    product_id: 107,
    sku: "ELC-SPEAKER-JBL",
    name: "JBL Portable Bluetooth Speaker",
    description: "Portable Bluetooth speaker delivering powerful stereo sound, deep bass, wireless connectivity and a compact travel-friendly design.",
    brand: "JBL",
    category: "Electronics",
    sub_category: "Speakers",
    price: 3499,
    original_price: 4999,
    discount_percentage: 30,
    images: [
      "https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=800"
    ],
    rating: 4.4,
    reviews_count: 530,
    stock: 80,
    colors: ["Black", "Red", "Blue"],
    sizes: [],
    tags: ["speaker", "bluetooth", "music"],
    is_featured: false,
    is_available: true,
    created_at: "2026-11-06"
  },

  {
    product_id: 108,
    sku: "ELC-IPAD-11",
    name: "Apple iPad",
    description: "Versatile tablet featuring a high-resolution touchscreen, powerful processor, stylus compatibility and excellent multimedia performance.",
    brand: "Apple",
    category: "Electronics",
    sub_category: "Tablets",
    price: 32999,
    original_price: 36999,
    discount_percentage: 11,
    images: [
      "https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?w=800"
    ],
    rating: 4.7,
    reviews_count: 850,
    stock: 20,
    colors: ["Silver", "Blue"],
    sizes: ["64GB", "128GB"],
    tags: ["ipad", "tablet", "apple"],
    is_featured: false,
    is_available: true,
    created_at: "2026-11-05"
  },

  {
    product_id: 109,
    sku: "ELC-LOGI-MOUSE",
    name: "Logitech Wireless Mouse",
    description: "Ergonomic wireless mouse with precise optical tracking, comfortable grip, long battery life and reliable wireless connectivity.",
    brand: "Logitech",
    category: "Electronics",
    sub_category: "Computer Accessories",
    price: 899,
    original_price: 1499,
    discount_percentage: 40,
    images: [
      "https://images.unsplash.com/photo-1527814050087-3793815479db?w=800"
    ],
    rating: 4.3,
    reviews_count: 1200,
    stock: 150,
    colors: ["Black", "White"],
    sizes: [],
    tags: ["mouse", "computer", "accessories"],
    is_featured: false,
    is_available: true,
    created_at: "2026-11-04"
  },

  {
    product_id: 110,
    sku: "ELC-KEY-MECH",
    name: "Mechanical Gaming Keyboard",
    description: "Mechanical RGB gaming keyboard with responsive keys, customizable lighting effects, durable construction and anti-ghosting technology.",
    brand: "Redragon",
    category: "Electronics",
    sub_category: "Computer Accessories",
    price: 2999,
    original_price: 3999,
    discount_percentage: 25,
    images: [
      "https://images.unsplash.com/photo-1587829741301-dc798b83add3?w=800"
    ],
    rating: 4.5,
    reviews_count: 690,
    stock: 45,
    colors: ["Black", "White"],
    sizes: [],
    tags: ["keyboard", "gaming", "rgb"],
    is_featured: true,
    is_available: true,
    created_at: "2026-11-03"
  },

  {
    product_id: 111,
    sku: "FSH-NIKE-AIR",
    name: "Nike Air Running Shoes",
    description: "Lightweight running shoes featuring cushioned midsoles, breathable mesh upper, durable rubber outsole and comfortable everyday fit.",
    brand: "Nike",
    category: "Fashion",
    sub_category: "Men's Shoes",
    price: 4999,
    original_price: 6999,
    discount_percentage: 28,
    images: [
      "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=800"
    ],
    rating: 4.6,
    reviews_count: 1500,
    stock: 70,
    colors: ["Red", "Black", "White"],
    sizes: ["7", "8", "9", "10", "11"],
    tags: ["nike", "shoes", "running"],
    is_featured: true,
    is_available: true,
    created_at: "2026-11-02"
  },

  {
    product_id: 112,
    sku: "FSH-ADIDAS-ORG",
    name: "Adidas Sports Sneakers",
    description: "Stylish sports sneakers with cushioned footbed, durable construction, breathable material and versatile everyday styling.",
    brand: "Adidas",
    category: "Fashion",
    sub_category: "Men's Shoes",
    price: 3999,
    original_price: 5499,
    discount_percentage: 27,
    images: [
      "https://images.unsplash.com/photo-1608231387042-66d1773070a5?w=800"
    ],
    rating: 4.4,
    reviews_count: 820,
    stock: 55,
    colors: ["White", "Black"],
    sizes: ["7", "8", "9", "10"],
    tags: ["adidas", "sneakers", "sports"],
    is_featured: false,
    is_available: true,
    created_at: "2026-11-01"
  },

  {
    product_id: 113,
    sku: "FSH-MEN-TSHIRT",
    name: "Men's Casual Cotton T-Shirt",
    description: "Premium 100 percent cotton casual T-shirt with soft breathable fabric, regular fit and versatile styling for daily wear.",
    brand: "Roadster",
    category: "Fashion",
    sub_category: "Men's Clothing",
    price: 599,
    original_price: 999,
    discount_percentage: 40,
    images: [
      "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=800"
    ],
    rating: 4.2,
    reviews_count: 950,
    stock: 100,
    colors: ["White", "Black", "Blue"],
    sizes: ["S", "M", "L", "XL"],
    tags: ["tshirt", "cotton", "mens-fashion"],
    is_featured: false,
    is_available: true,
    created_at: "2026-10-30"
  },

  {
    product_id: 114,
    sku: "FSH-WOMEN-DRESS",
    name: "Women's Floral Summer Dress",
    description: "Elegant floral printed summer dress with comfortable lightweight fabric, flattering silhouette and stylish design for casual occasions.",
    brand: "H&M",
    category: "Fashion",
    sub_category: "Women's Clothing",
    price: 1799,
    original_price: 2499,
    discount_percentage: 28,
    images: [
      "https://images.unsplash.com/photo-1496747611176-843222e1e57c?w=800"
    ],
    rating: 4.5,
    reviews_count: 430,
    stock: 38,
    colors: ["Pink", "Yellow", "White"],
    sizes: ["S", "M", "L", "XL"],
    tags: ["dress", "women", "summer"],
    is_featured: true,
    is_available: true,
    created_at: "2026-10-28"
  },

  {
    product_id: 115,
    sku: "FSH-BACKPACK",
    name: "Premium Travel Backpack",
    description: "Spacious travel backpack with multiple compartments, padded laptop sleeve, adjustable shoulder straps and water-resistant exterior.",
    brand: "Wildcraft",
    category: "Fashion",
    sub_category: "Bags",
    price: 1499,
    original_price: 2199,
    discount_percentage: 32,
    images: [
      "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=800"
    ],
    rating: 4.4,
    reviews_count: 670,
    stock: 50,
    colors: ["Black", "Grey", "Blue"],
    sizes: [],
    tags: ["backpack", "travel", "bag"],
    is_featured: false,
    is_available: true,
    created_at: "2026-10-25"
  },

  {
    product_id: 116,
    sku: "FSH-WATCH-LEATHER",
    name: "Classic Men's Analog Watch",
    description: "Elegant analog wristwatch with a premium leather strap, stainless steel case, precise quartz movement and timeless dial design.",
    brand: "Fossil",
    category: "Fashion",
    sub_category: "Watches",
    price: 5999,
    original_price: 7999,
    discount_percentage: 25,
    images: [
      "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=800"
    ],
    rating: 4.6,
    reviews_count: 380,
    stock: 22,
    colors: ["Brown", "Black"],
    sizes: [],
    tags: ["watch", "mens-accessories", "leather"],
    is_featured: false,
    is_available: true,
    created_at: "2026-10-22"
  },

  {
    product_id: 117,
    sku: "FSH-SUNGLASS",
    name: "Premium Aviator Sunglasses",
    description: "Classic aviator sunglasses with UV-protected lenses, lightweight metal frame and comfortable nose pads for everyday outdoor use.",
    brand: "Ray-Ban",
    category: "Fashion",
    sub_category: "Eyewear",
    price: 3499,
    original_price: 4999,
    discount_percentage: 30,
    images: [
      "https://images.unsplash.com/photo-1511499767150-a48a237f0083?w=800"
    ],
    rating: 4.5,
    reviews_count: 290,
    stock: 32,
    colors: ["Gold", "Black", "Silver"],
    sizes: [],
    tags: ["sunglasses", "eyewear", "aviator"],
    is_featured: false,
    is_available: true,
    created_at: "2026-10-20"
  },

  {
    product_id: 118,
    sku: "FSH-WOMEN-HANDBAG",
    name: "Women's Premium Handbag",
    description: "Stylish everyday handbag with spacious interior, multiple pockets, premium finish and durable handles for work and casual use.",
    brand: "Lavie",
    category: "Fashion",
    sub_category: "Women's Bags",
    price: 2299,
    original_price: 3299,
    discount_percentage: 30,
    images: [
      "https://images.unsplash.com/photo-1584917865442-de89df76afd3?w=800"
    ],
    rating: 4.3,
    reviews_count: 540,
    stock: 28,
    colors: ["Brown", "Black", "Beige"],
    sizes: [],
    tags: ["handbag", "women", "fashion"],
    is_featured: true,
    is_available: true,
    created_at: "2026-10-18"
  },

  {
    product_id: 119,
    sku: "FSH-JACKET",
    name: "Men's Casual Denim Jacket",
    description: "Classic denim jacket featuring durable denim fabric, button closure, chest pockets and a comfortable regular fit.",
    brand: "Levis",
    category: "Fashion",
    sub_category: "Men's Clothing",
    price: 2799,
    original_price: 3999,
    discount_percentage: 30,
    images: [
      "https://images.unsplash.com/photo-1516257984-b1b4d707412e?w=800"
    ],
    rating: 4.4,
    reviews_count: 315,
    stock: 42,
    colors: ["Blue", "Black"],
    sizes: ["S", "M", "L", "XL"],
    tags: ["jacket", "denim", "mens-fashion"],
    is_featured: false,
    is_available: true,
    created_at: "2026-10-15"
  },

  {
    product_id: 120,
    sku: "FSH-WOMEN-SHOE",
    name: "Women's Casual Sneakers",
    description: "Comfortable women's sneakers with cushioned sole, breathable upper material, lightweight construction and modern casual styling.",
    brand: "Puma",
    category: "Fashion",
    sub_category: "Women's Shoes",
    price: 2499,
    original_price: 3499,
    discount_percentage: 28,
    images: [
      "https://images.unsplash.com/photo-1543163521-1bf539c55dd2?w=800"
    ],
    rating: 4.3,
    reviews_count: 470,
    stock: 48,
    colors: ["White", "Pink", "Black"],
    sizes: ["5", "6", "7", "8"],
    tags: ["shoes", "women", "sneakers"],
    is_featured: false,
    is_available: true,
    created_at: "2026-10-12"
  },

  {
    product_id: 121,
    sku: "HOM-SOFA-3S",
    name: "Modern Three Seater Sofa",
    description: "Contemporary three-seater sofa with comfortable cushioning, durable upholstery, sturdy wooden frame and elegant living room design.",
    brand: "Urban Ladder",
    category: "Home & Furniture",
    sub_category: "Sofas",
    price: 24999,
    original_price: 32999,
    discount_percentage: 24,
    images: [
      "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=800"
    ],
    rating: 4.6,
    reviews_count: 185,
    stock: 8,
    colors: ["Grey", "Beige", "Blue"],
    sizes: [],
    tags: ["sofa", "furniture", "living-room"],
    is_featured: true,
    is_available: true,
    created_at: "2026-10-10"
  },

  {
    product_id: 122,
    sku: "HOM-CHAIR",
    name: "Modern Wooden Dining Chair",
    description: "Minimalist wooden dining chair with ergonomic backrest, solid construction and smooth natural finish for modern dining spaces.",
    brand: "IKEA",
    category: "Home & Furniture",
    sub_category: "Chairs",
    price: 2999,
    original_price: 3999,
    discount_percentage: 25,
    images: [
      "https://images.unsplash.com/photo-1503602642458-232111445657?w=800"
    ],
    rating: 4.3,
    reviews_count: 210,
    stock: 16,
    colors: ["Natural", "Black"],
    sizes: [],
    tags: ["chair", "wooden", "furniture"],
    is_featured: false,
    is_available: true,
    created_at: "2026-10-08"
  },

  {
    product_id: 123,
    sku: "HOM-LAMP",
    name: "Modern Table Lamp",
    description: "Decorative bedside table lamp with elegant design, soft ambient lighting, stable base and convenient indoor lighting functionality.",
    brand: "Philips",
    category: "Home & Furniture",
    sub_category: "Lighting",
    price: 1299,
    original_price: 1799,
    discount_percentage: 28,
    images: [
      "https://images.unsplash.com/photo-1507473885765-e6ed057f782c?w=800"
    ],
    rating: 4.4,
    reviews_count: 340,
    stock: 65,
    colors: ["White", "Black", "Gold"],
    sizes: [],
    tags: ["lamp", "lighting", "home-decor"],
    is_featured: false,
    is_available: true,
    created_at: "2026-10-05"
  },

  {
    product_id: 124,
    sku: "HOM-CLOCK",
    name: "Minimalist Wall Clock",
    description: "Elegant wall clock with minimalist dial, silent movement, durable frame and modern design suitable for home or office interiors.",
    brand: "Home Centre",
    category: "Home & Furniture",
    sub_category: "Home Decor",
    price: 899,
    original_price: 1299,
    discount_percentage: 31,
    images: [
      "https://images.unsplash.com/photo-1563861826100-9cb868fdbe1c?w=800"
    ],
    rating: 4.2,
    reviews_count: 160,
    stock: 75,
    colors: ["Black", "White"],
    sizes: [],
    tags: ["clock", "wall-clock", "decor"],
    is_featured: false,
    is_available: true,
    created_at: "2026-10-03"
  },

  {
    product_id: 125,
    sku: "HOM-BEDDING",
    name: "Premium Cotton Bedsheet",
    description: "Soft and breathable cotton bedsheet set with matching pillow covers, elegant printed pattern and comfortable all-season fabric.",
    brand: "Spaces",
    category: "Home & Furniture",
    sub_category: "Bedding",
    price: 1499,
    original_price: 2199,
    discount_percentage: 32,
    images: [
      "https://images.unsplash.com/photo-1631049307264-da0ec9d70304?w=800"
    ],
    rating: 4.5,
    reviews_count: 720,
    stock: 90,
    colors: ["Blue", "White", "Pink"],
    sizes: ["Single", "Double", "King"],
    tags: ["bedsheet", "cotton", "bedroom"],
    is_featured: false,
    is_available: true,
    created_at: "2026-10-01"
  },

  {
    product_id: 126,
    sku: "BEA-FACEWASH",
    name: "Gentle Daily Face Wash",
    description: "Gentle daily facial cleanser designed to remove dirt, excess oil and impurities while maintaining skin freshness and softness.",
    brand: "Cetaphil",
    category: "Beauty",
    sub_category: "Skincare",
    price: 349,
    original_price: 449,
    discount_percentage: 22,
    images: [
      "https://images.unsplash.com/photo-1556229010-6c3f2c9ca5f8?w=800"
    ],
    rating: 4.5,
    reviews_count: 1100,
    stock: 120,
    colors: [],
    sizes: ["100ml", "200ml"],
    tags: ["facewash", "skincare", "cleanser"],
    is_featured: true,
    is_available: true,
    created_at: "2026-09-28"
  },

  {
    product_id: 127,
    sku: "BEA-PERFUME",
    name: "Premium Men's Perfume",
    description: "Long-lasting fragrance with a sophisticated blend of fresh citrus, woody and aromatic notes for everyday and special occasions.",
    brand: "Davidoff",
    category: "Beauty",
    sub_category: "Fragrances",
    price: 2499,
    original_price: 3499,
    discount_percentage: 29,
    images: [
      "https://images.unsplash.com/photo-1541643600914-78b084683601?w=800"
    ],
    rating: 4.6,
    reviews_count: 490,
    stock: 34,
    colors: [],
    sizes: ["50ml", "100ml"],
    tags: ["perfume", "fragrance", "mens-grooming"],
    is_featured: false,
    is_available: true,
    created_at: "2026-09-25"
  },

  {
    product_id: 128,
    sku: "BEA-SKINCARE",
    name: "Vitamin C Face Serum",
    description: "Lightweight facial serum formulated with vitamin C to support brighter-looking skin and improve the appearance of uneven skin tone.",
    brand: "Minimalist",
    category: "Beauty",
    sub_category: "Skincare",
    price: 599,
    original_price: 699,
    discount_percentage: 14,
    images: [
      "https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b?w=800"
    ],
    rating: 4.4,
    reviews_count: 880,
    stock: 85,
    colors: [],
    sizes: ["30ml"],
    tags: ["serum", "vitamin-c", "skincare"],
    is_featured: false,
    is_available: true,
    created_at: "2026-09-22"
  },

  {
    product_id: 129,
    sku: "SPT-YOGA-MAT",
    name: "Non Slip Yoga Mat",
    description: "Comfortable non-slip exercise yoga mat with cushioned surface, lightweight design and durable material for yoga and home workouts.",
    brand: "Boldfit",
    category: "Sports",
    sub_category: "Fitness Accessories",
    price: 799,
    original_price: 1299,
    discount_percentage: 38,
    images: [
      "https://images.unsplash.com/photo-1592432678016-e910b452f9a2?w=800"
    ],
    rating: 4.3,
    reviews_count: 650,
    stock: 100,
    colors: ["Purple", "Blue", "Black"],
    sizes: [],
    tags: ["yoga", "fitness", "exercise"],
    is_featured: false,
    is_available: true,
    created_at: "2026-09-20"
  },

  {
    product_id: 130,
    sku: "SPT-DUMBBELL",
    name: "Adjustable Dumbbell Set",
    description: "Versatile home workout dumbbell set with adjustable weight configuration, durable grip and compact storage design for strength training.",
    brand: "Kore",
    category: "Sports",
    sub_category: "Gym Equipment",
    price: 2499,
    original_price: 3499,
    discount_percentage: 28,
    images: [
      "https://images.unsplash.com/photo-1583454110551-21f2fa2afe61?w=800"
    ],
    rating: 4.5,
    reviews_count: 390,
    stock: 18,
    colors: ["Black"],
    sizes: ["10kg", "20kg"],
    tags: ["dumbbell", "gym", "workout"],
    is_featured: true,
    is_available: true,
    created_at: "2026-09-18"
  }

];


  constructor() { }


  fetchProducts(){
    return this.products
  }
}
