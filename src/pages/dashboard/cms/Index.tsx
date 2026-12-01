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
              Content Management System
            </h1>
            <p className="text-xs text-muted-foreground">
              Manage bilingual storefront text, links, and banner images by
              section key.
            </p>
          </div>

          <Button onClick={openCreateDialog} className="cursor-pointer gap-1.5">
            <Plus className="size-4" />
            <span>Add CMS Key</span>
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
            All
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
              {group.label}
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
                  Failed to load CMS entries
                </p>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => refetch()}
                  className="cursor-pointer gap-1.5"
                >
                  <RefreshCw className="size-3.5" />
                  <span>Retry</span>
                </Button>
              </div>
            ) : items.length === 0 ? (
              <div className="flex flex-col items-center justify-center gap-3 py-14 text-center">
                <div className="flex size-10 items-center justify-center rounded-full bg-muted text-muted-foreground">
                  <FileText className="size-5" />
                </div>
                <div className="space-y-1">
                  <p className="text-sm font-medium text-foreground">
                    No CMS content found
                  </p>
                  <p className="text-xs text-muted-foreground">
                    Create your first CMS key to manage storefront copy, links,
                    or banners.
                  </p>
                </div>
                <Button
                  size="sm"
                  onClick={openCreateDialog}
                  className="cursor-pointer gap-1.5"
                >
                  <Plus className="size-3.5" />
                  <span>Add CMS Key</span>
                </Button>
              </div>
            ) : (
              <div className="overflow-x-auto">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead className="w-[160px]">Group</TableHead>
                      <TableHead className="w-[180px]">Key</TableHead>
                      <TableHead>Thai Label</TableHead>
                      <TableHead>English Label</TableHead>
                      <TableHead className="w-[90px]">Type</TableHead>
                      <TableHead className="w-[80px] text-right">
                        Action
                      </TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {items.map((item) => {
                      const meta = TYPE_META[item.type] ?? TYPE_META.text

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
                            {meta.label}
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
                              <span>Edit</span>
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
                {editingItem ? `Edit ${editingItem.key}` : "Add CMS Key"}
              </DialogTitle>
              <DialogDescription>
                {editingItem
                  ? "Update labels, content type, or media for this CMS key."
                  : "Create a new CMS entry. Existing keys will be updated automatically."}
              </DialogDescription>
            </DialogHeader>

            <form onSubmit={onSubmit} className="space-y-4">
              {/* Key & Group */}
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                <div className="space-y-1.5">
                  <Label htmlFor="cms-key">Key</Label>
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
                  <Label htmlFor="cms-group">Group</Label>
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
                          <SelectValue placeholder="Select group" />
                        </SelectTrigger>
                        <SelectContent>
                          {CMS_GROUP_OPTIONS.map((group) => (
                            <SelectItem key={group.value} value={group.value}>
                              {group.label}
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
                  <Label htmlFor="cms-label-th">Label (TH)</Label>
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
                  <Label htmlFor="cms-label-en">Label (EN)</Label>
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
                <Label>Content Type</Label>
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
                            <span>{option.label}</span>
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
                  <Label htmlFor="cms-url">Destination URL</Label>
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
                  <Label htmlFor="cms-image">Image</Label>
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
                            <span>Click to upload image (max 5MB)</span>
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
                            placeholder="Or paste image URL..."
                            className="text-xs"
                          />
                          <Button
                            type="button"
                            variant="outline"
                            size="sm"
                            onClick={() => fileInputRef.current?.click()}
                            className="shrink-0 cursor-pointer"
                          >
                            Browse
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
                  Cancel
                </Button>
                <Button
                  type="submit"
                  disabled={isSubmitting}
                  className="cursor-pointer gap-1.5"
                >
                  {isSubmitting && (
                    <Loader2 className="size-3.5 animate-spin" />
                  )}
                  <span>{editingItem ? "Save Changes" : "Create Key"}</span>
                </Button>
              </DialogFooter>
            </form>
          </DialogContent>
        </Dialog>
      </div>
    </PageContent>
  )
}
