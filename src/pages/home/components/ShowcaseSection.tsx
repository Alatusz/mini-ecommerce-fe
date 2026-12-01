// React
import { Link } from "react-router-dom"

// Hooks
import { useCmsContent } from "@/hooks/use-cmsHubs"

// Components
import { Button } from "@/components/ui/button"

const SHOWCASE_SLOTS = [
  {
    index: 1,
    fallbackSubtitle: "Everyday Tech",
    fallbackTitle: "Popular Products",
    fallbackDesc:
      "Essential smart wearables and high-fidelity wireless audio engineered for seamless daily connectivity.",
    fallbackImage: "/images/showcase-gadgets.png",
    fallbackLink: "/products?category=accessories",
    bgColor: "bg-white dark:bg-zinc-900",
    isDark: false,
  },
  {
    index: 2,
    fallbackSubtitle: "M4 Ultra Fast",
    fallbackTitle: "iPad Pro",
    fallbackDesc:
      "Incredible thinness, game-changing performance, and breakthrough Ultra Retina XDR display.",
    fallbackImage: "/images/showcase-ipad.png",
    fallbackLink: "/products?category=tablets",
    bgColor: "bg-[#f5f5f7] dark:bg-zinc-900",
    isDark: false,
  },
  {
    index: 3,
    fallbackSubtitle: "Unfold Your World",
    fallbackTitle: "Samsung Galaxy",
    fallbackDesc:
      "The ultimate 7.6-inch main screen opens to an expansive workspace and powerhouse gaming platform.",
    fallbackImage: "/images/showcase-foldable.png",
    fallbackLink: "/products?category=phones",
    bgColor: "bg-[#eaeaea] dark:bg-zinc-900",
    isDark: false,
  },
  {
    index: 4,
    fallbackSubtitle: "M3 Max Power",
    fallbackTitle: "MacBook Pro",
    fallbackDesc:
      "The most advanced chips ever built for a pro laptop. Phenomenal battery life and Liquid Retina XDR.",
    fallbackImage: "/images/showcase-macbook.png",
    fallbackLink: "/products?category=computers",
    bgColor: "bg-[#2c2c2c] text-white dark:bg-black",
    isDark: true,
  },
] as const

function ShowcaseSection() {
  const { getLabel, getUrl, getImage } = useCmsContent()

  return (
    <section className="py-2">
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {SHOWCASE_SLOTS.map((slot) => {
          const prefix = `SHOWCASE_${slot.index}`
          const subtitle = getLabel(
            `${prefix}_SUBTITLE`,
            slot.fallbackSubtitle
          )
          const title = getLabel(`${prefix}_TITLE`, slot.fallbackTitle)
          const description = getLabel(`${prefix}_DESC`, slot.fallbackDesc)
          const image = getImage(`${prefix}_IMAGE`, slot.fallbackImage)
          const linkUrl = getUrl(`${prefix}_LINK`, slot.fallbackLink)
          const linkLabel = getLabel(`${prefix}_LINK`, "Shop Now")

          return (
            <div
              key={prefix}
              className={`flex flex-col justify-between overflow-hidden rounded-2xl border p-6 ${slot.bgColor}`}
            >
              {/* Product Image */}
              <div className="relative mb-4 flex h-48 w-full items-center justify-center overflow-hidden rounded-xl">
                <img
                  src={image}
                  alt={title}
                  className="max-h-44 w-auto object-contain"
                />
              </div>

              {/* Information & Action */}
              <div className="flex flex-col items-start gap-2">
                <span className="text-[0.6875rem] font-semibold tracking-wider text-muted-foreground uppercase">
                  {subtitle}
                </span>
                <h3 className="text-xl font-bold tracking-tight">{title}</h3>
                <p className="line-clamp-2 text-xs leading-relaxed text-muted-foreground">
                  {description}
                </p>
                <Link to={linkUrl} className="mt-3 w-full">
                  <Button
                    variant="outline"
                    className={`w-full cursor-pointer rounded-lg text-xs font-semibold ${
                      slot.isDark
                        ? "border-white/60 bg-transparent text-white"
                        : "border-foreground/40 bg-transparent text-foreground"
                    }`}
                  >
                    {linkLabel}
                  </Button>
                </Link>
              </div>
            </div>
          )
        })}
      </div>
    </section>
  )
}

export default ShowcaseSection
