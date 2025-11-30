import { getScraper } from "~lib/scrapers"
import type { Product } from "~lib/scrapers/types"

export { }

console.log("Background service worker started")

// Listen for messages from content scripts
chrome.runtime.onMessage.addListener((message, sender, sendResponse) => {
    if (message.type === "SEARCH_SIMILAR") {
        const product = message.payload as Product
        handleSearch(product).then(results => {
            sendResponse(results)
        })
        return true // Keep channel open for async response
    }
})

import { getAllSearchersExcept } from "~lib/api"

async function handleSearch(sourceProduct: Product): Promise<Product[]> {
    console.log("Searching for similar products to:", sourceProduct.name)

    const searchers = getAllSearchersExcept(sourceProduct.brand)
    const searchPromises = searchers.map(searcher => searcher.search(sourceProduct.name))

    const results = await Promise.all(searchPromises)
    return results.flat()
}
