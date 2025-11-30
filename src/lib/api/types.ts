import type { Product, Brand } from "../scrapers/types"

export interface Searcher {
    search(query: string): Promise<Product[]>
}
