export type Brand = 'Zara' | 'Bershka' | 'Stradivarius' | 'Pull&Bear';

export interface Product {
    id: string;
    name: string;
    price: number;
    currency: string;
    image: string;
    url: string;
    brand: Brand;
    color?: string;
    description?: string;
}

export interface ProductScraper {
    scrape(): Promise<Product | null>;
    canHandle(url: string): boolean;
}
