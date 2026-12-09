import { format } from "date-fns"
import {
  ChevronLeft,
  ChevronRight,
  Eye,
  FileDiff,
  History,
  RefreshCw,
  RotateCcw,
  Search,
} from "lucide-react"

import { PageContent } from "@/components/common/PageContent"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import {
  Dialog,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { Skeleton } from "@/components/ui/skeleton"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import { useLanguage } from "@/context/LanguageContext"
import { useActivityLog } from "./useHooks"
import {
  ACTIVITY_ACTION_OPTIONS,
  ACTIVITY_ENTITY_OPTIONS,
  type ActivityAction,
  type ActivityEntity,
  type IActivityLog,
} from "./useHubs"

const ACTION_BADGE_STYLES: Record<ActivityAction, string> = {
  create:
    "border-emerald-500/30 bg-emerald-500/10 text-emerald-700 dark:text-emerald-400",
  update: "border-sky-500/30 bg-sky-500/10 text-sky-700 dark:text-sky-400",
  delete: "border-red-500/30 bg-red-500/10 text-red-700 dark:text-red-400",
  status_change:
    "border-amber-500/30 bg-amber-500/10 text-amber-700 dark:text-amber-400",
}

const ACTION_LABELS: Record<ActivityAction, string> = {
  create: "Create",
  update: "Update",
  delete: "Delete",
  status_change: "Status Change",
}

const ENTITY_LABELS: Record<ActivityEntity, string> = {
  order: "Order",
  product: "Product",
  category: "Category",
  coupon: "Coupon",
  user: "User",
  cms: "CMS",
  shipping_rate: "Shipping Rate",
}

function formatActorName(actor: IActivityLog["actor"]) {
  const fullName = [actor.firstName, actor.lastName].filter(Boolean).join(" ")
  return fullName || actor.email
}

function formatDiffValue(value: unknown): string {
  if (value === undefined) return "—"
  if (value === null) return "null"
  if (typeof value === "boolean") return value ? "true" : "false"
  if (typeof value === "number" || typeof value === "string") {
    return String(value)
  }
  try {
    return JSON.stringify(value, null, 2)
  } catch {
    return String(value)
  }
}

function getDiffRows(changes: IActivityLog["changes"]) {
  if (!changes) return []
  const before = changes.before ?? {}
  const after = changes.after ?? {}
  const keys = Array.from(
    new Set([...Object.keys(before), ...Object.keys(after)])
  )

  return keys.map((key) => {
    const beforeVal = before[key]
    const afterVal = after[key]
    const changed = JSON.stringify(beforeVal) !== JSON.stringify(afterVal)
    return {
      key,
      beforeVal,
      afterVal,
      changed,
    }
  })
}

function formatTimestamp(dateStr: string): string {
  const parsed = new Date(dateStr)
  if (Number.isNaN(parsed.getTime())) {
    return dateStr
  }
  return format(parsed, "dd MMM yyyy, HH:mm:ss")
}

export default function DashboardActivityLogPage() {
  const { dict } = useLanguage()
  const t = dict.dashboard.activityLog
  const a = dict.shares.actions
  const pg = dict.shares.pagination
  const {
    items,
    total,
    page,
    limit,
    totalPages,
    entity,
    action,
    search,
    hasActiveFilters,
    isLoading,
    isFetching,
    isError,
    selectedLog,
    setSelectedLog,
    handleEntityChange,
    handleActionChange,
    handleSearchChange,
    handleResetFilters,
    handlePageChange,
    refetch,
  } = useActivityLog()

  const startItem = total === 0 ? 0 : (page - 1) * limit + 1
  const endItem = Math.min(page * limit, total)
  const diffRows = selectedLog ? getDiffRows(selectedLog.changes) : []

  return (
    <PageContent>
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div className="space-y-1">
          <div className="flex items-center gap-2.5">
            <h1 className="text-2xl font-bold tracking-tight">
              {t.title}
            </h1>
            <Badge variant="secondary" className="font-mono text-[11px]">
              {total.toLocaleString()} {t.logsCount}
            </Badge>
          </div>
          <p className="text-sm text-muted-foreground">
            {t.description}
          </p>
        </div>

        <Button
          variant="outline"
          size="sm"
          onClick={() => refetch()}
          disabled={isFetching}
          className="cursor-pointer gap-1.5"
        >
          <RefreshCw
            className={`size-3.5 ${isFetching ? "animate-spin" : ""}`}
          />
          <span>{a.refresh}</span>
        </Button>
      </div>

      {/* Filter Bar */}
      <div className="flex flex-wrap items-center gap-3 rounded-xl border border-border/60 bg-card p-4 shadow-xs">
        <div className="relative min-w-64 flex-1">
          <Search className="absolute top-1/2 left-2.5 size-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            placeholder={t.searchPlaceholder}
            value={search}
            onChange={(e) => handleSearchChange(e.target.value)}
            className="h-9 bg-background pl-8 text-xs"
          />
        </div>

        <Select value={entity} onValueChange={handleEntityChange}>
          <SelectTrigger className="h-9 min-w-40 cursor-pointer bg-background text-xs">
            <SelectValue placeholder={t.allEntities} />
          </SelectTrigger>
          <SelectContent align="start">
            <SelectItem value="all">{t.allEntities}</SelectItem>
            {ACTIVITY_ENTITY_OPTIONS.map((opt) => (
              <SelectItem key={opt.value} value={opt.value}>
                {t.entities[opt.value] ?? opt.label}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>

        <Select value={action} onValueChange={handleActionChange}>
          <SelectTrigger className="h-9 min-w-40 cursor-pointer bg-background text-xs">
            <SelectValue placeholder={t.allActions} />
          </SelectTrigger>
          <SelectContent align="start">
            <SelectItem value="all">{t.allActions}</SelectItem>
            {ACTIVITY_ACTION_OPTIONS.map((opt) => (
              <SelectItem key={opt.value} value={opt.value}>
                {t.actions[opt.value] ?? opt.label}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>

        <Button
          variant="outline"
          size="sm"
          onClick={handleResetFilters}
          disabled={!hasActiveFilters}
          className="h-9 cursor-pointer gap-1.5"
        >
          <RotateCcw className="size-3.5" />
          <span>{a.reset}</span>
        </Button>
      </div>

      {/* Table Container */}
      <div className="overflow-hidden rounded-xl border border-border/60 bg-card shadow-xs">
        <Table>
          <TableHeader>
            <TableRow className="bg-muted/40 hover:bg-muted/40">
              <TableHead className="w-44 pl-4">{t.columns.actor}</TableHead>
              <TableHead className="w-32">{t.columns.action}</TableHead>
              <TableHead className="w-32">{t.columns.entity}</TableHead>
              <TableHead>{t.columns.summary}</TableHead>
              <TableHead className="w-44">{t.columns.time}</TableHead>
              <TableHead className="w-28 pr-4 text-right">{t.columns.viewDiff}</TableHead>
            </TableRow>
          </TableHeader>

          <TableBody>
            {isLoading ? (
              Array.from({ length: 8 }).map((_, idx) => (
                <TableRow key={idx}>
                  <TableCell className="pl-4">
                    <Skeleton className="h-3.5 w-32" />
                  </TableCell>
                  <TableCell>
                    <Skeleton className="h-5 w-20 rounded-full" />
                  </TableCell>
                  <TableCell>
                    <Skeleton className="h-3.5 w-20" />
                  </TableCell>
                  <TableCell>
                    <Skeleton className="h-3.5 w-full max-w-md" />
                  </TableCell>
                  <TableCell>
                    <Skeleton className="h-3.5 w-32" />
                  </TableCell>
                  <TableCell className="pr-4 text-right">
                    <Skeleton className="ml-auto h-7 w-20 rounded-md" />
                  </TableCell>
                </TableRow>
              ))
            ) : isError ? (
              <TableRow>
                <TableCell colSpan={6} className="py-12 text-center">
                  <div className="flex flex-col items-center gap-2 text-muted-foreground">
                    <p className="text-sm font-medium text-foreground">
                      {t.errorTitle}
                    </p>
                    <p className="text-xs">
                      {t.errorDesc}
                    </p>
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => refetch()}
                      className="mt-2 cursor-pointer"
                    >
                      {a.tryAgain}
                    </Button>
                  </div>
                </TableCell>
              </TableRow>
            ) : items.length === 0 ? (
              <TableRow>
                <TableCell colSpan={6} className="py-14 text-center">
                  <div className="flex flex-col items-center gap-2 text-muted-foreground">
                    <div className="flex size-10 items-center justify-center rounded-full bg-muted">
                      <History className="size-5 text-muted-foreground" />
                    </div>
                    <p className="text-sm font-medium text-foreground">
                      {t.emptyTitle}
                    </p>
                    <p className="text-xs">
                      {hasActiveFilters
                        ? t.emptyFilteredDesc
                        : t.emptyDesc}
                    </p>
                    {hasActiveFilters && (
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={handleResetFilters}
                        className="mt-2 cursor-pointer gap-1.5"
                      >
                        <RotateCcw className="size-3.5" />
                        <span>{a.resetFilters}</span>
                      </Button>
                    )}
                  </div>
                </TableCell>
              </TableRow>
            ) : (
              items.map((log) => {
                const timestamp = formatTimestamp(log.createdAt)
                const hasChanges = getDiffRows(log.changes).length > 0
                const actionStyle =
                  ACTION_BADGE_STYLES[log.action] ??
                  "border-border bg-muted text-foreground"
                const actionLabel = t.actions[log.action] ?? ACTION_LABELS[log.action] ?? log.action
                const entityLabel = t.entities[log.entity] ?? ENTITY_LABELS[log.entity] ?? log.entity

                return (
                  <TableRow key={log.id}>
                    <TableCell className="pl-4">
                      <span
                        title={log.actor.email}
                        className="font-medium text-foreground"
                      >
                        {formatActorName(log.actor)}
                      </span>
                    </TableCell>

                    <TableCell>
                      <Badge variant="outline" className={actionStyle}>
                        {actionLabel}
                      </Badge>
                    </TableCell>

                    <TableCell>
                      <span className="font-medium text-foreground">
                        {entityLabel}
                      </span>
                    </TableCell>

                    <TableCell className="max-w-md whitespace-normal">
                      <p className="line-clamp-2 text-xs text-foreground/90">
                        {log.summary}
                      </p>
                    </TableCell>

                    <TableCell>
                      <span className="text-xs text-muted-foreground">
                        {timestamp}
                      </span>
                    </TableCell>

                    <TableCell className="pr-4 text-right">
                      <Button
                        variant={hasChanges ? "outline" : "ghost"}
                        size="sm"
                        onClick={() => setSelectedLog(log)}
                        className="h-7 cursor-pointer gap-1.5 text-xs"
                      >
                        <Eye className="size-3.5" />
                        <span>{t.columns.viewDiff}</span>
                      </Button>
                    </TableCell>
                  </TableRow>
                )
              })
            )}
          </TableBody>
        </Table>

        {/* Pagination Footer */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-border/60 px-4 py-3 text-xs text-muted-foreground">
          <div>
            {pg.showing}{" "}
            <span className="font-medium text-foreground">{startItem}</span>–
            <span className="font-medium text-foreground">{endItem}</span> {pg.of}{" "}
            <span className="font-medium text-foreground">
              {total.toLocaleString()}
            </span>{" "}
            {pg.results}
          </div>

          <div className="flex items-center gap-2">
            <Button
              variant="outline"
              size="sm"
              onClick={() => handlePageChange(page - 1)}
              disabled={page <= 1 || isLoading}
              className="h-8 cursor-pointer gap-1 px-2.5 text-xs"
            >
              <ChevronLeft className="size-3.5" />
              <span>{a.previous}</span>
            </Button>

            <span className="px-2 font-medium text-foreground">
              {pg.page} {page} {pg.of} {totalPages}
            </span>

            <Button
              variant="outline"
              size="sm"
              onClick={() => handlePageChange(page + 1)}
              disabled={page >= totalPages || isLoading}
              className="h-8 cursor-pointer gap-1 px-2.5 text-xs"
            >
              <span>{a.next}</span>
              <ChevronRight className="size-3.5" />
            </Button>
          </div>
        </div>
      </div>

      {/* Diff Dialog */}
      <Dialog
        open={Boolean(selectedLog)}
        onOpenChange={(open) => {
          if (!open) setSelectedLog(null)
        }}
      >
        <DialogContent className="max-h-[85vh] overflow-y-auto sm:max-w-2xl">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2 text-base">
              <FileDiff className="size-4 text-primary" />
              <span>{t.diffDialog.title}</span>
            </DialogTitle>
          </DialogHeader>

          {selectedLog && (
            <div className="space-y-4">
              {/* Metadata Summary */}
              <div className="grid grid-cols-2 gap-3 rounded-lg border border-border/60 bg-muted/30 p-3 text-xs sm:grid-cols-4">
                <div>
                  <span className="block text-[11px] text-muted-foreground">
                    {t.columns.actor}
                  </span>
                  <span
                    title={selectedLog.actor.email}
                    className="mt-1 block truncate font-medium text-foreground"
                  >
                    {formatActorName(selectedLog.actor)}
                  </span>
                </div>
                <div>
                  <span className="block text-[11px] text-muted-foreground">
                    {t.columns.entity}
                  </span>
                  <span className="mt-1 block font-medium text-foreground">
                    {t.entities[selectedLog.entity] ?? ENTITY_LABELS[selectedLog.entity] ?? selectedLog.entity}
                  </span>
                </div>
                <div>
                  <span className="block text-[11px] text-muted-foreground">
                    {t.columns.entityId}
                  </span>
                  <span
                    title={selectedLog.entityId}
                    className="mt-1 block truncate font-mono text-[11px] text-foreground"
                  >
                    {selectedLog.entityId}
                  </span>
                </div>
                <div>
                  <span className="block text-[11px] text-muted-foreground">
                    {t.columns.action}
                  </span>
                  <Badge
                    variant="outline"
                    className={`mt-1 ${ACTION_BADGE_STYLES[selectedLog.action] ?? ""}`}
                  >
                    {t.actions[selectedLog.action] ?? ACTION_LABELS[selectedLog.action] ?? selectedLog.action}
                  </Badge>
                </div>
              </div>

              {/* Before vs After Table */}
              {diffRows.length === 0 ? (
                <div className="flex flex-col items-center justify-center rounded-lg border border-dashed border-border/80 bg-muted/20 px-4 py-8 text-center">
                  <FileDiff className="mb-2 size-6 text-muted-foreground/70" />
                  <p className="text-sm font-medium text-foreground">
                    {t.diffDialog.noChanges}
                  </p>
                </div>
              ) : (
                <div className="overflow-hidden rounded-lg border border-border/60">
                  <div className="grid grid-cols-12 border-b border-border/60 bg-muted/50 px-3 py-2 text-[11px] font-semibold text-muted-foreground uppercase">
                    <div className="col-span-3">{t.diffDialog.field}</div>
                    <div className="col-span-4">{t.diffDialog.before}</div>
                    <div className="col-span-5">{t.diffDialog.after}</div>
                  </div>
                  <div className="divide-y divide-border/50">
                    {diffRows.map((row) => (
                      <div
                        key={row.key}
                        className={`grid grid-cols-12 items-start gap-2 px-3 py-2.5 text-xs ${
                          row.changed ? "bg-background" : "bg-muted/15"
                        }`}
                      >
                        <div className="col-span-3 font-mono text-[11px] font-medium break-all text-foreground">
                          {row.key}
                        </div>
                        <div className="col-span-4">
                          <pre
                            className={`overflow-x-auto rounded px-2 py-1 font-mono text-[11px] break-all whitespace-pre-wrap ${
                              row.changed && row.beforeVal !== undefined
                                ? "bg-red-500/10 text-red-700 dark:text-red-400"
                                : "bg-muted/40 text-muted-foreground"
                            }`}
                          >
                            {formatDiffValue(row.beforeVal)}
                          </pre>
                        </div>
                        <div className="col-span-5">
                          <pre
                            className={`overflow-x-auto rounded px-2 py-1 font-mono text-[11px] break-all whitespace-pre-wrap ${
                              row.changed && row.afterVal !== undefined
                                ? "bg-emerald-500/10 text-emerald-700 dark:text-emerald-400"
                                : "bg-muted/40 text-muted-foreground"
                            }`}
                          >
                            {formatDiffValue(row.afterVal)}
                          </pre>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          )}

          <DialogFooter showCloseButton />
        </DialogContent>
      </Dialog>
    </PageContent>
  )
}
