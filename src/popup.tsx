import "~style.css"

function IndexPopup() {
  return (
    <div className="plasmo-flex plasmo-flex-col plasmo-items-center plasmo-justify-center plasmo-h-40 plasmo-w-64 plasmo-p-4 plasmo-bg-slate-50">
      <h2 className="plasmo-text-lg plasmo-font-bold plasmo-text-slate-800 plasmo-mb-2">Inditex Agent</h2>
      <p className="plasmo-text-sm plasmo-text-slate-600 plasmo-text-center">
        Navigate to a Zara, Bershka, Stradivarius, or Pull&Bear product page to see the agent in action.
      </p>
      <div className="plasmo-mt-4 plasmo-flex plasmo-items-center plasmo-gap-2">
        <div className="plasmo-w-2 plasmo-h-2 plasmo-rounded-full plasmo-bg-green-500 plasmo-animate-pulse" />
        <span className="plasmo-text-xs plasmo-font-medium plasmo-text-green-700">Active & Ready</span>
      </div>
    </div>
  )
}

export default IndexPopup
