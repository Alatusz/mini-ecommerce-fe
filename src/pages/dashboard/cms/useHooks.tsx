// React
import { useEffect, useRef, useState } from "react"

// Libraries
import { zodResolver } from "@hookform/resolvers/zod"
import { useForm } from "react-hook-form"
import type { z } from "zod"

// Config & Lib
import { showToast } from "@/lib/toast"

// Services
import { uploadImage } from "@/services/upload.services"

// Hooks
import {
  cmsFormSchema,
  useCmsListQuery,
  usePatchCmsMutation,
  type CmsFormValues,
} from "./useHubs"

// Types
import type { ICmsItem } from "@/services/cms.services"

const DEFAULT_FORM_VALUES: z.input<typeof cmsFormSchema> = {
  key: "",
  groupKey: "hero_section",
  labelTh: "",
  labelEn: "",
  type: "text",
  url: "",
  image: "",
}

export function useCmsPage() {
  const [selectedGroup, setSelectedGroup] = useState<string>("all")
  const [isDialogOpen, setIsDialogOpen] = useState(false)
  const [editingItem, setEditingItem] = useState<ICmsItem | null>(null)
  const [selectedFile, setSelectedFile] = useState<File | null>(null)
  const [isUploading, setIsUploading] = useState(false)
  const fileInputRef = useRef<HTMLInputElement>(null)

  const { data: cmsResponse, isLoading, isError, refetch } =
    useCmsListQuery(selectedGroup)
  const patchMutation = usePatchCmsMutation()

  const {
    control,
    handleSubmit,
    reset,
    watch,
    formState: { errors },
  } = useForm<z.input<typeof cmsFormSchema>, unknown, CmsFormValues>({
    defaultValues: DEFAULT_FORM_VALUES,
    resolver: zodResolver(cmsFormSchema),
    mode: "onSubmit",
  })

  const watchedType = watch("type")
  const watchedImage = watch("image")

  useEffect(() => {
    return () => {
      if (watchedImage?.startsWith("blob:")) {
        URL.revokeObjectURL(watchedImage)
      }
    }
  }, [watchedImage])

  const items = cmsResponse?.data ?? []

  const clearPendingFile = () => {
    if (watchedImage?.startsWith("blob:")) {
      URL.revokeObjectURL(watchedImage)
    }
    setSelectedFile(null)
    if (fileInputRef.current) {
      fileInputRef.current.value = ""
    }
  }

  const openCreateDialog = () => {
    clearPendingFile()
    setEditingItem(null)
    reset({
      ...DEFAULT_FORM_VALUES,
      groupKey: selectedGroup !== "all" ? selectedGroup : "hero_section",
    })
    setIsDialogOpen(true)
  }

  const openEditDialog = (item: ICmsItem) => {
    clearPendingFile()
    setEditingItem(item)
    reset({
      key: item.key,
      groupKey: item.groupKey || "general",
      labelTh: item.labelTh ?? "",
      labelEn: item.labelEn ?? "",
      type: item.type ?? "text",
      url: item.url ?? "",
      image: item.image ?? "",
    })
    setIsDialogOpen(true)
  }

  const closeDialog = () => {
    clearPendingFile()
    setIsDialogOpen(false)
    setEditingItem(null)
  }

  const handleFileSelect = (
    e: React.ChangeEvent<HTMLInputElement>,
    onChange: (val: string) => void
  ) => {
    const file = e.target.files?.[0]
    if (!file) return

    if (!file.type.startsWith("image/")) {
      showToast.error("Only image files are allowed")
      return
    }

    if (file.size > 5 * 1024 * 1024) {
      showToast.error("File size exceeds 5MB limit")
      return
    }

    if (watchedImage?.startsWith("blob:")) {
      URL.revokeObjectURL(watchedImage)
    }

    setSelectedFile(file)
    const localBlobUrl = URL.createObjectURL(file)
    onChange(localBlobUrl)

    if (fileInputRef.current) {
      fileInputRef.current.value = ""
    }
  }

  const handleRemoveImage = (
    onChange: (val: string) => void,
    currentValue?: string
  ) => {
    if (currentValue?.startsWith("blob:")) {
      URL.revokeObjectURL(currentValue)
    }
    setSelectedFile(null)
    onChange("")
    if (fileInputRef.current) {
      fileInputRef.current.value = ""
    }
  }

  const onSubmit = handleSubmit(async (values) => {
    try {
      let finalImageUrl = values.image || ""

      if (values.type === "img" && selectedFile) {
        setIsUploading(true)
        const uploaded = await uploadImage(selectedFile)
        finalImageUrl = uploaded.url
        setIsUploading(false)
      }

      const normalizedKey = values.key.trim().toUpperCase()

      await patchMutation.mutateAsync({
        key: normalizedKey,
        data: {
          groupKey: values.groupKey,
          labelTh: values.labelTh,
          labelEn: values.labelEn,
          type: values.type,
          url: values.type === "link" ? values.url : null,
          image: values.type === "img" ? finalImageUrl : null,
        },
      })

      showToast.success(
        editingItem
          ? `Updated CMS key "${normalizedKey}"`
          : `Saved CMS key "${normalizedKey}"`
      )
      closeDialog()
    } catch (err: unknown) {
      setIsUploading(false)
      const message =
        err instanceof Error ? err.message : "Failed to save CMS item"
      showToast.error(message)
    }
  })

  return {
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
    isSubmitting: isUploading || patchMutation.isPending,
  }
}
