import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import type { Product } from "~lib/scrapers/types"

interface ProductCardProps {
    product: Product
}

export function ProductCard({ product }: ProductCardProps) {
    return (
        <Card className="w-full overflow-hidden hover:shadow-lg transition-shadow duration-200">
            <div className="aspect-[3/4] relative overflow-hidden">
                <img
                    src={product.image}
                    alt={product.name}
                    className="object-cover w-full h-full hover:scale-105 transition-transform duration-300"
                />
                <div className="absolute top-2 right-2 bg-black/70 text-white text-xs px-2 py-1 rounded">
                    {product.brand}
                </div>
            </div>
            <CardContent className="p-3">
                <h3 className="text-sm font-medium line-clamp-2 h-10">{product.name}</h3>
                <p className="text-lg font-bold mt-1">
                    {product.price.toFixed(2)} {product.currency}
                </p>
            </CardContent>
            <CardFooter className="p-3 pt-0">
                <a
                    href={product.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full bg-black text-white text-center py-2 rounded text-sm font-medium hover:bg-gray-800 transition-colors"
                >
                    View Product
                </a>
            </CardFooter>
        </Card>
    )
}
