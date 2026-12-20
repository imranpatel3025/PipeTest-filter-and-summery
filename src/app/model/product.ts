

export interface Iproduct{
     product_id: number;
    sku: string;
    name: string;
    description: string;
    brand: string;
    category: string;
    sub_category: string;
    price: number;
    original_price: number;
    discount_percentage: number;
    images: string[];
    rating: number;
    reviews_count: number;
    stock: number;
    colors: string[];
    sizes: string[];
    tags: string[];
    is_featured: boolean;
    is_available: boolean;
    created_at: string;
}