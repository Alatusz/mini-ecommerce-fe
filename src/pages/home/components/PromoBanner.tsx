// React
import { Link } from "react-router-dom"

// Hooks
import { useCmsContent } from "@/hooks/use-cmsHubs"

// Components
import { Button } from "@/components/ui/button"

function PromoBanner() {
  const { getLabel, getUrl, getImage } = useCmsContent()

  return (
    <section className="relative overflow-hidden rounded-2xl bg-black text-white">
      {/* Background Cinematic Banner Image */}
      <div className="relative min-h-[360px] w-full overflow-hidden sm:min-h-[420px]">
        <img
          src={getImage("PROMO_BANNER_IMAGE", "/images/hero-summer-sale.jpg")}
          alt={getLabel("PROMO_BANNER_IMAGE", "Big Summer Sale Banner")}
          className="size-full object-cover opacity-60"
        />

        {/* Center Content Overlay */}
        <div className="absolute inset-0 flex flex-col items-center justify-center p-6 text-center">
          <h2 className="text-3xl font-bold tracking-tight text-white sm:text-5xl md:text-6xl">
            {getLabel("PROMO_TITLE", "Big Summer Sale")}
          </h2>
          <p className="mt-3 max-w-lg text-xs text-zinc-300 sm:text-sm md:text-base">
            {getLabel(
              "PROMO_SUBTITLE",
              "Commercially designed for extreme productivity and entertainment"
            )}
          </p>

          <Link to={getUrl("PROMO_CTA", "/products?sale=true")} className="mt-6">
            <Button
              variant="outline"
              className="cursor-pointer rounded-md border-white/80 bg-transparent px-8 py-5 text-sm font-semibold text-white"
            >
              {getLabel("PROMO_CTA", "Shop Now")}
            </Button>
          </Link>
        </div>
      </div>
    </section>
  )
}

export default PromoBanner
