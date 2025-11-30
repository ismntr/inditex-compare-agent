import type { Product, ProductScraper } from "./types"

export abstract class BaseScraper implements ProductScraper {
    abstract canHandle(url: string): boolean
    abstract scrape(): Promise<Product | null>

    protected getJsonLd<T>(): T | null {
        const scripts = document.querySelectorAll('script[type="application/ld+json"]')
        for (const script of scripts) {
            try {
                const json = JSON.parse(script.textContent || "")
                // Check if it's a Product schema
                if (json["@type"] === "Product" || json["@type"] === "ItemPage") {
                    return json as T
                }
                // Handle array of schemas
                if (Array.isArray(json)) {
                    const product = json.find(item => item["@type"] === "Product")
                    if (product) return product as T
                }
            } catch (e) {
                console.error("Failed to parse JSON-LD", e)
            }
        }
        return null
    }

    protected getMetaContent(property: string): string | null {
        const element = document.querySelector(`meta[property="${property}"]`) || document.querySelector(`meta[name="${property}"]`)
        return element ? element.getAttribute("content") : null
    }
}
