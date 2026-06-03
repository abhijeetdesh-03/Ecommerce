export interface Product {
    id: number;
    name: string;
    image: string;
    rating: number;
    reviewCount: number;
    salePrice: number;
    originalPrice?: number;
    isNew?: boolean;
    discount?: number;
    category: string;
}
