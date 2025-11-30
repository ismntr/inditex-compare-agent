import { BaseSearcher } from "./base"
import type { Product } from "../scrapers/types"

export class StradivariusSearcher extends BaseSearcher {
    async search(query: string): Promise<Product[]> {
        try {
            const searchUrl = `https://www.stradivarius.com/es/search?q=${encodeURIComponent(query)}`
            // const html = await this.fetchHtml(searchUrl)
            // Parse HTML...
            return []
        } catch (e) {
            console.error("Stradivarius search failed", e)
            return []
        }
    }
}
