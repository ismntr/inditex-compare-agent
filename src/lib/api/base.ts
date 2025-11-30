import type { Searcher } from "./types"
import type { Product, Brand } from "../scrapers/types"

export abstract class BaseSearcher implements Searcher {
    abstract search(query: string): Promise<Product[]>

    protected async fetchHtml(url: string): Promise<string> {
        const response = await fetch(url)
        if (!response.ok) {
            throw new Error(`Failed to fetch ${url}: ${response.statusText}`)
        }
        return response.text()
    }

    protected extractPrice(text: string): number {
        return parseFloat(text.replace(/[^0-9.]/g, "")) || 0
    }
}
