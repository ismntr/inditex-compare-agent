import { BaseScraper } from "./base"
import type { Product } from "./types"

export class ZaraScraper extends BaseScraper {
    canHandle(url: string): boolean {
        return url.includes("zara.com") && url.includes("/products/") // Adjust based on actual URL pattern
    }

    async scrape(): Promise<Product | null> {
        // Try JSON-LD first
        const jsonLd = this.getJsonLd<any>()

        if (jsonLd) {
            // Zara's JSON-LD structure might vary, but usually follows Schema.org
            const product = jsonLd["@type"] === "Product" ? jsonLd : jsonLd.mainEntity

            if (product) {
                return {
                    id: product.sku || product.productID,
                    name: product.name,
                    price: Number(product.offers?.price || product.offers?.[0]?.price),
                    currency: product.offers?.priceCurrency || product.offers?.[0]?.priceCurrency,
                    image: Array.isArray(product.image) ? product.image[0] : product.image,
                    url: window.location.href,
                    brand: 'Zara',
                    color: product.color,
                    description: product.description
                }
            }
        }

        // Fallback to DOM scraping
        const name = document.querySelector("h1")?.textContent?.trim() || ""
        const priceText = document.querySelector(".price-current__amount")?.textContent?.trim()
        const price = priceText ? parseFloat(priceText.replace(/[^0-9.]/g, "")) : 0
        const image = document.querySelector("meta[property='og:image']")?.getAttribute("content") || ""

        if (name && price) {
            return {
                id: window.location.pathname, // Fallback ID
                name,
                price,
                currency: "EUR", // Default or extract
                image,
                url: window.location.href,
                brand: 'Zara'
            }
        }

        return null
    }
}
