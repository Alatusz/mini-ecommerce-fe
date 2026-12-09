import { Pencil, Plus, Truck } from "lucide-react"
import { PageContent } from "@/components/common/PageContent"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Switch } from "@/components/ui/switch"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import { useLanguage } from "@/context/LanguageContext"
import { useShippingRates } from "./useHooks"

const formatTHB = (amount: number) =>
  new Intl.NumberFormat("th-TH", {
    style: "currency",
    currency: "THB",
    maximumFractionDigits: 2,
  }).format(amount)

export default function DashboardShippingPage() {
  const { dict } = useLanguage()
  const {
    shippingRates,
    isLoading,
    isError,
    refetch,
    togglingId,
    handleCreate,
    handleEdit,
    handleToggleActive,
  } = useShippingRates()

  return (
    <PageContent>
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">
            {dict.dashboard.shipping.title}
          </h1>
          <p className="text-sm text-muted-foreground">
            {dict.dashboard.shipping.description}
          </p>
        </div>
        <Button onClick={handleCreate} className="cursor-pointer gap-1.5">
          <Plus className="h-4 w-4" />
          {dict.dashboard.shipping.addRate}
        </Button>
      </div>

      <Card>
        <CardContent className="p-0">
          {isLoading ? (
            <div className="p-8 text-center text-sm text-muted-foreground">
              {dict.dashboard.shipping.loading}
            </div>
          ) : isError ? (
            <div className="flex flex-col items-center gap-3 p-8 text-center">
              <p className="text-sm text-destructive">
                {dict.dashboard.shipping.error}
              </p>
              <Button
                variant="outline"
                size="sm"
                onClick={() => refetch()}
                className="cursor-pointer"
              >
                {dict.shares.actions.retry}
              </Button>
            </div>
          ) : shippingRates.length === 0 ? (
            <div className="flex flex-col items-center gap-2 p-10 text-center">
              <Truck className="h-8 w-8 text-muted-foreground" />
              <p className="font-medium">{dict.dashboard.shipping.emptyTitle}</p>
              <p className="text-sm text-muted-foreground">
                {dict.dashboard.shipping.emptyDesc}
              </p>
              <Button
                onClick={handleCreate}
                size="sm"
                className="mt-2 cursor-pointer gap-1.5"
              >
                <Plus className="h-4 w-4" />
                {dict.dashboard.shipping.addRate}
              </Button>
            </div>
          ) : (
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead className="w-16">
                    {dict.dashboard.shipping.columns.order}
                  </TableHead>
                  <TableHead>
                    {dict.dashboard.shipping.columns.methodName}
                  </TableHead>
                  <TableHead>
                    {dict.dashboard.shipping.columns.shippingFee}
                  </TableHead>
                  <TableHead>
                    {dict.dashboard.shipping.columns.freeMinSpend}
                  </TableHead>
                  <TableHead>
                    {dict.dashboard.shipping.columns.deliverySla}
                  </TableHead>
                  <TableHead>
                    {dict.dashboard.shipping.columns.status}
                  </TableHead>
                  <TableHead className="text-right">
                    {dict.dashboard.shipping.columns.actions}
                  </TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {shippingRates.map((rate) => (
                  <TableRow key={rate.id}>
                    <TableCell className="font-mono text-xs text-muted-foreground">
                      {rate.sortOrder}
                    </TableCell>
                    <TableCell className="font-medium">{rate.name}</TableCell>
                    <TableCell>
                      {Number(rate.price) === 0 ? (
                        <Badge variant="secondary">
                          {dict.dashboard.shipping.free}
                        </Badge>
                      ) : (
                        formatTHB(Number(rate.price))
                      )}
                    </TableCell>
                    <TableCell>
                      {rate.freeMinSpend !== null &&
                      rate.freeMinSpend !== undefined ? (
                        formatTHB(Number(rate.freeMinSpend))
                      ) : (
                        <span className="text-muted-foreground">—</span>
                      )}
                    </TableCell>
                    <TableCell>
                      {rate.minDays === rate.maxDays
                        ? `${rate.minDays} ${dict.dashboard.shipping.days}`
                        : `${rate.minDays}–${rate.maxDays} ${dict.dashboard.shipping.days}`}
                    </TableCell>
                    <TableCell>
                      <div className="flex items-center gap-2">
                        <Switch
                          checked={rate.isActive}
                          disabled={togglingId === rate.id}
                          onCheckedChange={(checked) =>
                            handleToggleActive(rate, checked)
                          }
                        />
                        <Badge
                          variant={rate.isActive ? "default" : "secondary"}
                        >
                          {rate.isActive
                            ? dict.shares.status.active
                            : dict.shares.status.inactive}
                        </Badge>
                      </div>
                    </TableCell>
                    <TableCell className="text-right">
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => handleEdit(rate)}
                        className="cursor-pointer gap-1.5"
                      >
                        <Pencil className="h-3.5 w-3.5" />
                        {dict.shares.actions.edit}
                      </Button>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          )}
        </CardContent>
      </Card>
    </PageContent>
  )
}
