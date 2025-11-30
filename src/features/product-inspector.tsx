import { type Product } from "~lib/scrapers/types"

export const ProductInspector = ({ product }: { product: Product }) => {
    if (!product) return null

    return (
        <div className="plasmo-p-4 plasmo-bg-white plasmo-rounded-xl plasmo-shadow-2xl plasmo-border plasmo-border-gray-200 plasmo-w-80 plasmo-font-sans plasmo-text-slate-900">
            <div className="plasmo-flex plasmo-items-start plasmo-gap-4">
                {product.image && (
                    <img
                        src={product.image}
                        alt={product.name}
                        className="plasmo-w-20 plasmo-h-24 plasmo-object-cover plasmo-rounded-md plasmo-bg-gray-100"
                    />
                )}
                <div className="plasmo-flex-1 plasmo-min-w-0">
                    <h3 className="plasmo-text-sm plasmo-font-semibold plasmo-leading-tight plasmo-mb-1 plasmo-line-clamp-2">
                        {product.name}
                    </h3>
                    <p className="plasmo-text-xs plasmo-text-gray-500 plasmo-mb-2">{product.brand}</p>
                    <div className="plasmo-flex plasmo-items-baseline plasmo-gap-1">
                        <span className="plasmo-text-lg plasmo-font-bold">
                            {product.price.toFixed(2)}
                        </span>
                        <span className="plasmo-text-xs plasmo-font-medium plasmo-text-gray-600">
                            {product.currency}
                        </span>
                    </div>
                </div>
            </div>

            <div className="plasmo-mt-4 plasmo-pt-3 plasmo-border-t plasmo-border-gray-100">
                <div className="plasmo-flex plasmo-items-center plasmo-justify-between plasmo-text-xs plasmo-text-gray-500">
                    <span>ID: {product.id}</span>
                    <span className="plasmo-px-2 plasmo-py-1 plasmo-bg-green-100 plasmo-text-green-700 plasmo-rounded-full plasmo-font-medium">
                        Active
                    </span>
                </div>
            </div>
        </div>
    )
}
