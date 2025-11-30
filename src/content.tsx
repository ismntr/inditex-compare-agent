import cssText from "data-text:~style.css"
import type { PlasmoCSConfig } from "plasmo"
import { useEffect, useState } from "react"

import { ProductInspector } from "~features/product-inspector"
import { getScraper } from "~lib/scrapers"
import type { Product } from "~lib/scrapers/types"

export const config: PlasmoCSConfig = {
  matches: ["https://*.zara.com/*", "https://*.bershka.com/*", "https://*.stradivarius.com/*", "https://*.pullandbear.com/*"]
}

export const getStyle = (): HTMLStyleElement => {
  const baseFontSize = 16

  let updatedCssText = cssText.replaceAll(":root", ":host(plasmo-csui)")
  const remRegex = /([\d.]+)rem/g
  updatedCssText = updatedCssText.replace(remRegex, (match, remValue) => {
    const pixelsValue = parseFloat(remValue) * baseFontSize

    return `${pixelsValue}px`
  })

  const styleElement = document.createElement("style")
  styleElement.textContent = updatedCssText
  return styleElement
}

const PlasmoOverlay = () => {
  const [product, setProduct] = useState<Product | null>(null)
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    const scrapeProduct = async () => {
      const scraper = getScraper(window.location.href)
      if (scraper) {
        console.log("Scraper found for:", window.location.href)
        try {
          const scrapedProduct = await scraper.scrape()
          if (scrapedProduct) {
            console.log("Product scraped:", scrapedProduct)
            setProduct(scrapedProduct)
            setIsVisible(true)
          }
        } catch (error) {
          console.error("Scraping failed:", error)
        }
      }
    }

    // Initial scrape
    scrapeProduct()

    // Listen for URL changes (SPA navigation)
    let lastUrl = window.location.href
    const observer = new MutationObserver(() => {
      if (window.location.href !== lastUrl) {
        lastUrl = window.location.href
        scrapeProduct()
      }
    })

    observer.observe(document.body, { childList: true, subtree: true })

    return () => observer.disconnect()
  }, [])

  if (!isVisible || !product) return null

  return (
    <div className="plasmo-z-50 plasmo-fixed plasmo-top-32 plasmo-right-8 plasmo-animate-in plasmo-slide-in-from-right-10 plasmo-fade-in plasmo-duration-500">
      <ProductInspector product={product} />
    </div>
  )
}

export default PlasmoOverlay
