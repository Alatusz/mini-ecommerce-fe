// React
import { Link } from "react-router-dom"

// Libraries
import { ArrowRight } from "lucide-react"

// Hooks
import { useLanguage } from "@/context/LanguageContext"
import { mapProductToCard, useStorefrontProductsQuery } from "../useHubs"

// Components
import { Skeleton } from "@/components/ui/skeleton"
import ProductCard from "./ProductCard"

function ProductSection() {
  const { dict } = useLanguage()
  const { data, isLoading } = useStorefrontProductsQuery({ limit: 6 })
  const products = (data?.data ?? []).map(mapProductToCard).slice(0, 6)

  return (
    <section className="flex flex-col gap-6">
      <div className="flex items-center justify-between">
        <h2 className="text-xl font-bold tracking-tight sm:text-2xl">
          {dict.storefront.home.productsTitle}
        </h2>

        <Link
          to="/products"
          className="flex items-center gap-1 text-xs font-medium text-muted-foreground hover:text-foreground"
        >
          <span>{dict.shares.actions.viewAll}</span>
          <ArrowRight className="size-3.5" />
        </Link>
      </div>

      {isLoading ? (
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6">
          {Array.from({ length: 6 }).map((_, i) => (
            <Skeleton key={i} className="h-64 rounded-lg" />
          ))}
        </div>
      ) : products.length === 0 ? (
        <div className="rounded-xl border border-dashed py-10 text-center text-xs text-muted-foreground">
          {dict.storefront.home.noProducts}
        </div>
      ) : (
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6">
          {products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      )}
    </section>
  )
}

export default ProductSection
