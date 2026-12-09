import { Link } from "react-router-dom"
import { Plus } from "lucide-react"

import { Button } from "@/components/ui/button"
import { PageContent } from "@/components/common/PageContent"
import { PageHeader } from "@/components/common/PageHeader"
import { useLanguage } from "@/context/LanguageContext"
import { useProduct } from "./useHooks"
import { ProductStatsGrid } from "./common/ProductStatsGrid"
import { ProductTable } from "./common/ProductTable"
import { ProductDeleteDialog } from "./common/ProductDeleteDialog"

export default function DashboardProductPage() {
  const { dict } = useLanguage()
  const {
    products,
    total,
    inStockCount,
    lowStockCount,
    outOfStockCount,
    totalUnits,
    selectedSearchBy,
    selectedStatuses,
    selectedStockStatuses,
    selectedCategories,
    handleApplyAdvancedFilters,
    handleResetFilters,
    deletingProduct,
    setDeletingProduct,
    handleDeleteProduct,
    isDeleting,
    handleStatusChange,
    isUpdatingStatus,
    isLoading,
  } = useProduct()

  return (
    <PageContent>
      {/* ── Page Header ── */}
      <PageHeader
        title={dict.dashboard.products.title}
        description={dict.dashboard.products.description}
      >
        <Link to="/dashboard/product/create">
          <Button
            size="sm"
            className="h-8 shrink-0 cursor-pointer gap-1.5 px-3.5 text-xs"
          >
            <Plus className="size-3.5" />
            <span>{dict.dashboard.products.addProduct}</span>
          </Button>
        </Link>
      </PageHeader>

      {/* ── Inventory KPI Metrics ── */}
      <ProductStatsGrid
        total={total}
        totalUnits={totalUnits}
        inStockCount={inStockCount}
        lowStockCount={lowStockCount}
        outOfStockCount={outOfStockCount}
      />

      {/* ── TanStack DataGrid Table with Advanced Filter Popover ── */}
      <ProductTable
        data={products}
        total={total}
        filters={{
          searchBy: selectedSearchBy,
          status: selectedStatuses,
          stockStatus: selectedStockStatuses,
          category: selectedCategories,
        }}
        onApplyFilters={handleApplyAdvancedFilters}
        onResetFilters={handleResetFilters}
        onStatusChange={handleStatusChange}
        isUpdatingStatus={isUpdatingStatus}
        onDelete={setDeletingProduct}
        isLoading={isLoading}
      />

      {/* ── Dialog: Delete Product Confirmation ── */}
      <ProductDeleteDialog
        product={deletingProduct}
        open={!!deletingProduct}
        onClose={() => setDeletingProduct(null)}
        onConfirm={handleDeleteProduct}
        isDeleting={isDeleting}
      />
    </PageContent>
  )
}
