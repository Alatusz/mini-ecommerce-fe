// Libraries
import { Controller } from "react-hook-form"
import {
  FileText,
  Image as ImageIcon,
  Link2,
  Loader2,
  Pencil,
  Plus,
  RefreshCw,
  Type,
  Upload,
  X,
} from "lucide-react"

// Hooks
import { useLanguage } from "@/context/LanguageContext"
import { useCmsPage } from "./useHooks"
import { CMS_GROUP_OPTIONS, CMS_TYPE_OPTIONS } from "./useHubs"

// Types
import type { CmsType } from "@/services/cms.services"

// Components
import { PageContent } from "@/components/common/PageContent"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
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

const TYPE_META: Record<CmsType, { label: string; icon: typeof Type }> = {
  text: { label: "Text", icon: Type },
  link: { label: "Link", icon: Link2 },
  img: { label: "Image", icon: ImageIcon },
}

export default function DashboardCmsPage() {
  const { dict } = useLanguage()
  const t = dict.dashboard.cms
  const a = dict.shares.actions

  const {
    items,
    isLoading,
    isError,
    refetch,
    selectedGroup,
    setSelectedGroup,
    isDialogOpen,
    editingItem,
    openCreateDialog,
    openEditDialog,
    closeDialog,
    control,
    errors,
    watchedType,
    fileInputRef,
    handleFileSelect,
    handleRemoveImage,
    onSubmit,
    isSubmitting,
  } = useCmsPage()

  return (
    <PageContent>
      <div className="space-y-5 pt-1 pb-10">
        {/* ── Page Header ── */}
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div className="space-y-1">
            <h1 className="text-xl font-bold tracking-tight text-foreground">
              {t.title}
            </h1>
            <p className="text-xs text-muted-foreground">
              {t.description}
            </p>
          </div>

          <Button onClick={openCreateDialog} className="cursor-pointer gap-1.5">
            <Plus className="size-4" />
            <span>{t.addKey}</span>
          </Button>
        </div>

        {/* ── Filter Bar ── */}
        <div className="flex flex-wrap items-center gap-1.5">
          <Button
            type="button"
            size="sm"
            variant={selectedGroup === "all" ? "default" : "outline"}
            onClick={() => setSelectedGroup("all")}
            className="cursor-pointer"
          >
            {t.allGroups}
          </Button>
          {CMS_GROUP_OPTIONS.map((group) => (
            <Button
              key={group.value}
              type="button"
              size="sm"
              variant={selectedGroup === group.value ? "default" : "outline"}
              onClick={() => setSelectedGroup(group.value)}
              className="cursor-pointer"
            >
              {t.groups[group.value] ?? group.label}
            </Button>
          ))}
        </div>

        {/* ── CMS Items Table ── */}
        <Card className="border-border/60 bg-card shadow-2xs">
          <CardContent className="p-0">
            {isLoading ? (
              <div className="space-y-3 p-4">
                {Array.from({ length: 4 }).map((_, idx) => (
                  <Skeleton key={idx} className="h-12 w-full rounded-md" />
                ))}
              </div>
            ) : isError ? (
              <div className="flex flex-col items-center justify-center gap-3 py-12 text-center">
                <p className="text-sm font-medium text-foreground">
                  {t.errorTitle}
                </p>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => refetch()}
                  className="cursor-pointer gap-1.5"
                >
                  <RefreshCw className="size-3.5" />
                  <span>{a.retry}</span>
                </Button>
              </div>
            ) : items.length === 0 ? (
              <div className="flex flex-col items-center justify-center gap-3 py-14 text-center">
                <div className="flex size-10 items-center justify-center rounded-full bg-muted text-muted-foreground">
                  <FileText className="size-5" />
                </div>
                <div className="space-y-1">
                  <p className="text-sm font-medium text-foreground">
                    {t.emptyTitle}
                  </p>
                  <p className="text-xs text-muted-foreground">
                    {t.emptyDesc}
                  </p>
                </div>
                <Button
                  size="sm"
                  onClick={openCreateDialog}
                  className="cursor-pointer gap-1.5"
                >
                  <Plus className="size-3.5" />
                  <span>{t.addKey}</span>
                </Button>
              </div>
            ) : (
              <div className="overflow-x-auto">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead className="w-[160px]">{t.columns.group}</TableHead>
                      <TableHead className="w-[180px]">{t.columns.key}</TableHead>
                      <TableHead>{t.columns.labelTh}</TableHead>
                      <TableHead>{t.columns.labelEn}</TableHead>
                      <TableHead className="w-[90px]">{t.columns.type}</TableHead>
                      <TableHead className="w-[80px] text-right">
                        {t.columns.action}
                      </TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {items.map((item) => {
                      const typeLabel = t.types[item.type] ?? TYPE_META[item.type]?.label ?? item.type

                      return (
                        <TableRow key={item.key}>
                          <TableCell className="text-xs text-muted-foreground">
                            {item.groupKey}
                          </TableCell>
                          <TableCell className="font-mono text-xs font-medium text-foreground">
                            {item.key}
                          </TableCell>
                          <TableCell className="max-w-[220px] truncate text-xs text-foreground">
                            {item.labelTh}
                          </TableCell>
                          <TableCell className="max-w-[220px] truncate text-xs text-foreground">
                            {item.labelEn}
                          </TableCell>
                          <TableCell className="text-xs text-foreground">
                            {typeLabel}
                          </TableCell>
                          <TableCell className="text-right">
                            <Button
                              type="button"
                              variant="ghost"
                              size="sm"
                              onClick={() => openEditDialog(item)}
                              className="cursor-pointer gap-1"
                            >
                              <Pencil className="size-3.5" />
                              <span>{a.edit}</span>
                            </Button>
                          </TableCell>
                        </TableRow>
                      )
                    })}
                  </TableBody>
                </Table>
              </div>
            )}
          </CardContent>
        </Card>

        {/* ── Add / Edit CMS Dialog ── */}
        <Dialog
          open={isDialogOpen}
          onOpenChange={(open) => {
            if (!open) closeDialog()
          }}
        >
          <DialogContent className="sm:max-w-lg">
            <DialogHeader>
              <DialogTitle>
                {editingItem ? `${t.editPrefix} ${editingItem.key}` : t.addKey}
              </DialogTitle>
              <DialogDescription>
                {editingItem ? t.editDialogDesc : t.createDialogDesc}
              </DialogDescription>
            </DialogHeader>

            <form onSubmit={onSubmit} className="space-y-4">
              {/* Key & Group */}
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                <div className="space-y-1.5">
                  <Label htmlFor="cms-key">{t.form.key}</Label>
                  <Controller
                    name="key"
                    control={control}
                    render={({ field }) => (
                      <Input
                        {...field}
                        id="cms-key"
                        placeholder="HERO_BANNER"
                        disabled={Boolean(editingItem)}
                        onChange={(e) =>
                          field.onChange(e.target.value.toUpperCase())
                        }
                        className="font-mono text-xs uppercase"
                      />
                    )}
                  />
                  {errors.key && (
                    <p className="text-[11px] text-destructive">
                      {errors.key.message}
                    </p>
                  )}
                </div>

                <div className="space-y-1.5">
                  <Label htmlFor="cms-group">{t.form.group}</Label>
                  <Controller
                    name="groupKey"
                    control={control}
                    render={({ field }) => (
                      <Select
                        value={field.value}
                        onValueChange={(val) => {
                          if (val) field.onChange(val)
                        }}
                      >
                        <SelectTrigger id="cms-group" className="h-8 w-full">
                          <SelectValue placeholder={t.form.selectGroup} />
                        </SelectTrigger>
                        <SelectContent>
                          {CMS_GROUP_OPTIONS.map((group) => (
                            <SelectItem key={group.value} value={group.value}>
                              {t.groups[group.value] ?? group.label}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    )}
                  />
                  {errors.groupKey && (
                    <p className="text-[11px] text-destructive">
                      {errors.groupKey.message}
                    </p>
                  )}
                </div>
              </div>

              {/* Labels TH / EN */}
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                <div className="space-y-1.5">
                  <Label htmlFor="cms-label-th">{t.form.labelTh}</Label>
                  <Controller
                    name="labelTh"
                    control={control}
                    render={({ field }) => (
                      <Input
                        {...field}
                        id="cms-label-th"
                        placeholder="ข้อความภาษาไทย"
                      />
                    )}
                  />
                  {errors.labelTh && (
                    <p className="text-[11px] text-destructive">
                      {errors.labelTh.message}
                    </p>
                  )}
                </div>

                <div className="space-y-1.5">
                  <Label htmlFor="cms-label-en">{t.form.labelEn}</Label>
                  <Controller
                    name="labelEn"
                    control={control}
                    render={({ field }) => (
                      <Input
                        {...field}
                        id="cms-label-en"
                        placeholder="English label"
                      />
                    )}
                  />
                  {errors.labelEn && (
                    <p className="text-[11px] text-destructive">
                      {errors.labelEn.message}
                    </p>
                  )}
                </div>
              </div>

              {/* Content Type Selector */}
              <div className="space-y-1.5">
                <Label>{t.form.contentType}</Label>
                <Controller
                  name="type"
                  control={control}
                  render={({ field }) => (
                    <div className="grid grid-cols-3 gap-2">
                      {CMS_TYPE_OPTIONS.map((option) => {
                        const Icon = TYPE_META[option.value].icon
                        const isSelected = field.value === option.value

                        return (
                          <Button
                            key={option.value}
                            type="button"
                            variant={isSelected ? "default" : "outline"}
                            size="sm"
                            onClick={() => field.onChange(option.value)}
                            className="cursor-pointer gap-1.5"
                          >
                            <Icon className="size-3.5" />
                            <span>{t.types[option.value] ?? option.label}</span>
                          </Button>
                        )
                      })}
                    </div>
                  )}
                />
              </div>

              {/* Conditional: URL for Link */}
              {watchedType === "link" && (
                <div className="space-y-1.5">
                  <Label htmlFor="cms-url">{t.form.destinationUrl}</Label>
                  <Controller
                    name="url"
                    control={control}
                    render={({ field }) => (
                      <Input
                        {...field}
                        id="cms-url"
                        placeholder="https://example.com or /products"
                      />
                    )}
                  />
                  {errors.url && (
                    <p className="text-[11px] text-destructive">
                      {errors.url.message}
                    </p>
                  )}
                </div>
              )}

              {/* Conditional: Image Upload & URL for Img */}
              {watchedType === "img" && (
                <div className="space-y-2">
                  <Label htmlFor="cms-image">{t.form.image}</Label>
                  <Controller
                    name="image"
                    control={control}
                    render={({ field }) => (
                      <div className="space-y-2.5">
                        <input
                          ref={fileInputRef}
                          type="file"
                          accept="image/*"
                          className="hidden"
                          onChange={(e) => handleFileSelect(e, field.onChange)}
                        />

                        {field.value ? (
                          <div className="relative overflow-hidden rounded-lg border border-border/60 bg-muted/30">
                            <img
                              src={field.value}
                              alt="CMS preview"
                              className="h-36 w-full object-cover"
                            />
                            <Button
                              type="button"
                              variant="destructive"
                              size="icon-sm"
                              onClick={() =>
                                handleRemoveImage(field.onChange, field.value)
                              }
                              className="absolute top-2 right-2 cursor-pointer"
                              aria-label="Remove image"
                            >
                              <X className="size-3.5" />
                            </Button>
                          </div>
                        ) : (
                          <button
                            type="button"
                            onClick={() => fileInputRef.current?.click()}
                            className="flex w-full cursor-pointer flex-col items-center justify-center gap-1.5 rounded-lg border border-dashed border-border bg-muted/20 py-6 text-xs text-muted-foreground transition-colors hover:border-primary/50 hover:bg-muted/40"
                          >
                            <Upload className="size-4" />
                            <span>{t.form.uploadHint}</span>
                          </button>
                        )}

                        <div className="flex items-center gap-2">
                          <Input
                            id="cms-image"
                            value={
                              field.value?.startsWith("blob:")
                                ? ""
                                : (field.value ?? "")
                            }
                            onChange={(e) => field.onChange(e.target.value)}
                            placeholder={t.form.pasteImageUrl}
                            className="text-xs"
                          />
                          <Button
                            type="button"
                            variant="outline"
                            size="sm"
                            onClick={() => fileInputRef.current?.click()}
                            className="shrink-0 cursor-pointer"
                          >
                            {a.browse}
                          </Button>
                        </div>
                      </div>
                    )}
                  />
                  {errors.image && (
                    <p className="text-[11px] text-destructive">
                      {errors.image.message}
                    </p>
                  )}
                </div>
              )}

              <DialogFooter>
                <Button
                  type="button"
                  variant="outline"
                  onClick={closeDialog}
                  disabled={isSubmitting}
                  className="cursor-pointer"
                >
                  <span>{a.cancel}</span>
                </Button>
                <Button
                  type="submit"
                  disabled={isSubmitting}
                  className="cursor-pointer gap-1.5"
                >
                  {isSubmitting && (
                    <Loader2 className="size-3.5 animate-spin" />
                  )}
                  <span>{editingItem ? a.saveChanges : t.createKey}</span>
                </Button>
              </DialogFooter>
            </form>
          </DialogContent>
        </Dialog>
      </div>
    </PageContent>
  )
}
