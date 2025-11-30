import { BaseScraper } from "./base"
import type { Product } from "./types"

export class BershkaScraper extends BaseScraper {
    canHandle(url: string): boolean {
        return url.includes("bershka.com") && (url.includes("/products/") || url.includes("-c")) // Adjust based on actual URL pattern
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
                    brand: 'Bershka',
                    color: product.color,
                    description: product.description
                }
            }
        }

        // Fallback
        const name = document.querySelector("h1")?.textContent?.trim() || ""
        const priceText = document.querySelector(".current-price-elem")?.textContent?.trim() // Hypothetical class
        const price = priceText ? parseFloat(priceText.replace(/[^0-9.]/g, "")) : 0
        const image = document.querySelector("meta[property='og:image']")?.getAttribute("content") || ""

        if (name && price) {
            return {
                id: window.location.pathname,
                name,
                price,
                currency: "EUR",
                image,
                url: window.location.href,
                brand: 'Bershka'
            }
        }

        return null
    }
}
