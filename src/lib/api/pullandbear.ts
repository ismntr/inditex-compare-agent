import { BaseSearcher } from "./base"
import type { Product } from "../scrapers/types"

export class PullAndBearSearcher extends BaseSearcher {
    async search(query: string): Promise<Product[]> {
        try {
            const searchUrl = `https://www.pullandbear.com/es/search?q=${encodeURIComponent(query)}`
            // const html = await this.fetchHtml(searchUrl)
            // Parse HTML...
            return []
        } catch (e) {
            console.error("Pull&Bear search failed", e)
            return []
        }
    }
}
