import { describe, it, expect, beforeEach, vi } from 'vitest'
import { ZaraScraper } from './zara'
import { BershkaScraper } from './bershka'
import { JSDOM } from 'jsdom'

describe('Scrapers', () => {
    let dom: JSDOM

    beforeEach(() => {
        dom = new JSDOM('<!DOCTYPE html><html><head></head><body></body></html>', {
            url: 'https://www.zara.com/es/en/textured-shirt-p01234567.html'
        })
        global.document = dom.window.document
        global.window = dom.window as any
    })

    it('ZaraScraper should parse JSON-LD', async () => {
        const scraper = new ZaraScraper()
        const jsonLd = {
            "@context": "http://schema.org",
            "@type": "Product",
            "name": "Textured Shirt",
            "offers": {
                "price": "29.95",
                "priceCurrency": "EUR"
            },
            "image": "https://static.zara.net/photos/123.jpg"
        }

        const script = document.createElement('script')
        script.type = 'application/ld+json'
        script.textContent = JSON.stringify(jsonLd)
        document.head.appendChild(script)

        const product = await scraper.scrape()
        expect(product).not.toBeNull()
        expect(product?.name).toBe('Textured Shirt')
        expect(product?.price).toBe(29.95)
        expect(product?.brand).toBe('Zara')
    })

    it('BershkaScraper should parse JSON-LD', async () => {
        dom.reconfigure({ url: 'https://www.bershka.com/es/en/jeans-c1010193132.html' })
        const scraper = new BershkaScraper()
        const jsonLd = {
            "@context": "http://schema.org",
            "@type": "Product",
            "name": "Baggy Jeans",
            "offers": {
                "price": "35.99",
                "priceCurrency": "EUR"
            },
            "image": ["https://static.bershka.net/photos/456.jpg"]
        }

        const script = document.createElement('script')
        script.type = 'application/ld+json'
        script.textContent = JSON.stringify(jsonLd)
        document.head.appendChild(script)

        const product = await scraper.scrape()
        expect(product).not.toBeNull()
        expect(product?.name).toBe('Baggy Jeans')
        expect(product?.price).toBe(35.99)
        expect(product?.brand).toBe('Bershka')
    })
})
