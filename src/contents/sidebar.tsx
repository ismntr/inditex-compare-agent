import cssText from "data-text:~style.css"
import type { PlasmoCSConfig } from "plasmo"
import { useEffect, useState } from "react"
import { ComparisonSidebar } from "~components/ComparisonSidebar"
import { getScraper } from "~lib/scrapers"
import type { Product } from "~lib/scrapers/types"

export const config: PlasmoCSConfig = {
    matches: [
        "https://*.zara.com/*",
        "https://*.bershka.com/*",
        "https://*.stradivarius.com/*",
        "https://*.pullandbear.com/*"
    ]
}

export const getStyle = () => {
    const style = document.createElement("style")
    style.textContent = cssText
    return style
}

export default function PlasmoOverlay() {
    const [currentProduct, setCurrentProduct] = useState<Product | null>(null)
    const [similarProducts, setSimilarProducts] = useState<Product[]>([])
    const [loading, setLoading] = useState(false)
    const [visible, setVisible] = useState(false)

    useEffect(() => {
        const checkProduct = async () => {
            const scraper = getScraper(window.location.href)
            if (scraper && scraper.canHandle(window.location.href)) {
                const product = await scraper.scrape()
                if (product) {
                    console.log("Product detected:", product)
                    setCurrentProduct(product)
                    setVisible(true)
                    setLoading(true)

                    chrome.runtime.sendMessage(
                        { type: "SEARCH_SIMILAR", payload: product },
                        (response) => {
                            setSimilarProducts(response || [])
                            setLoading(false)
                        }
                    )
                } else {
                    setVisible(false)
                }
            } else {
                setVisible(false)
            }
        }

        // Initial check
        checkProduct()

        // Listen for URL changes (SPA navigation)
        let lastUrl = window.location.href
        const observer = new MutationObserver(() => {
            if (window.location.href !== lastUrl) {
                lastUrl = window.location.href
                checkProduct()
            }
        })
        observer.observe(document.body, { childList: true, subtree: true })

        return () => observer.disconnect()
    }, [])

    if (!visible) return null

    return (
        <ComparisonSidebar
            currentProduct={currentProduct}
            similarProducts={similarProducts}
            loading={loading}
            onClose={() => setVisible(false)}
        />
    )
}
