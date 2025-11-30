import { ZaraScraper } from "./zara"
import { BershkaScraper } from "./bershka"
import { StradivariusScraper } from "./stradivarius"
import { PullAndBearScraper } from "./pullandbear"
import type { ProductScraper } from "./types"

const scrapers: ProductScraper[] = [
    new ZaraScraper(),
    new BershkaScraper(),
    new StradivariusScraper(),
    new PullAndBearScraper()
]

export function getScraper(url: string): ProductScraper | null {
    return scrapers.find(scraper => scraper.canHandle(url)) || null
}

export * from "./types"
