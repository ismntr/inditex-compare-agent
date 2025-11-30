import { BaseScraper } from "./base"
import type { Product } from "./types"

export class StradivariusScraper extends BaseScraper {
    canHandle(url: string): boolean {
        return url.includes("stradivarius.com")
    }

    async scrape(): Promise<Product | null> {
        const jsonLd = this.getJsonLd<any>()

        if (jsonLd) {
            const product = jsonLd["@type"] === "Product" ? jsonLd : jsonLd.mainEntity

            if (product) {
                return {
                    id: product.sku || product.productID,
                    name: product.name,
                    price: Number(product.offers?.price || product.offers?.[0]?.price),
                    currency: product.offers?.priceCurrency || product.offers?.[0]?.priceCurrency,
                    image: Array.isArray(product.image) ? product.image[0] : product.image,
                    url: window.location.href,
                    brand: 'Stradivarius',
                    color: product.color,
                    description: product.description
                }
            }
        }

        return null
    }
}
