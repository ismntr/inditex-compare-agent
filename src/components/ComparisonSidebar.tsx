import { useState, useEffect } from "react"
import { ProductCard } from "./ProductCard"
import type { Product } from "~lib/scrapers/types"
import { Loader2, X } from "lucide-react"

interface ComparisonSidebarProps {
    currentProduct: Product | null
    similarProducts: Product[]
    loading: boolean
    onClose: () => void
}

export function ComparisonSidebar({
    currentProduct,
    similarProducts,
    loading,
    onClose
}: ComparisonSidebarProps) {
    if (!currentProduct && !loading) return null

    return (
        <div className="fixed right-0 top-0 h-screen w-[350px] bg-white shadow-2xl z-[9999] overflow-y-auto border-l border-gray-200 flex flex-col font-sans">
            <div className="p-4 border-b flex justify-between items-center sticky top-0 bg-white z-10">
                <h2 className="text-lg font-bold">Inditex Compare</h2>
                <button onClick={onClose} className="p-1 hover:bg-gray-100 rounded">
                    <X className="w-5 h-5" />
                </button>
            </div>

            <div className="p-4 flex-1">
                {currentProduct && (
                    <div className="mb-6">
                        <h3 className="text-xs font-uppercase text-gray-500 mb-2">Current Item</h3>
                        <div className="flex gap-3 items-center p-2 bg-gray-50 rounded">
                            <img src={currentProduct.image} className="w-12 h-16 object-cover rounded" />
                            <div>
                                <p className="font-medium text-sm line-clamp-1">{currentProduct.name}</p>
                                <p className="font-bold text-sm">{currentProduct.price} {currentProduct.currency}</p>
                            </div>
                        </div>
                    </div>
                )}

                <h3 className="text-xs font-uppercase text-gray-500 mb-3">Similar Items</h3>

                {loading ? (
                    <div className="flex justify-center py-10">
                        <Loader2 className="w-8 h-8 animate-spin text-gray-400" />
                    </div>
                ) : similarProducts.length > 0 ? (
                    <div className="space-y-4">
                        {similarProducts.map((product) => (
                            <ProductCard key={product.id} product={product} />
                        ))}
                    </div>
                ) : (
                    <div className="text-center py-10 text-gray-500 text-sm">
                        No similar items found across other brands.
                    </div>
                )}
            </div>
        </div>
    )
}
