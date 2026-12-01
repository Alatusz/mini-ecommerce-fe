// Libraries
import { useMutation, useQuery } from "@tanstack/react-query"
import { z } from "zod"

// Config & Lib
import { QUERY_KEYS } from "@/lib/constants"
import { queryClient } from "@/lib/queryClient"

// Services
import {
  getCmsService,
  patchCmsService,
  type CmsType,
  type ICmsItem,
  type PatchCmsPayload,
} from "@/services/cms.services"

export const CMS_GROUP_OPTIONS = [
  { value: "hero_section", label: "Hero Section" },
  { value: "main_content_section", label: "Main Content" },
  { value: "footer_section", label: "Footer Section" },
  { value: "general", label: "General" },
] as const

export const CMS_TYPE_OPTIONS: { value: CmsType; label: string }[] = [
  { value: "text", label: "Text" },
  { value: "link", label: "Link" },
  { value: "img", label: "Image" },
]

export const cmsFormSchema = z
  .object({
    key: z
      .string()
      .trim()
      .min(1, "Key is required")
      .regex(
        /^[A-Za-z0-9_-]+$/,
        "Use letters, numbers, underscores, or hyphens only"
      ),
    groupKey: z.string().trim().min(1, "Group is required"),
    labelTh: z.string().trim().min(1, "Thai label is required"),
    labelEn: z.string().trim().min(1, "English label is required"),
    type: z.enum(["text", "link", "img"]),
    url: z.string().trim().optional().default(""),
    image: z.string().trim().optional().default(""),
  })
  .superRefine((data, ctx) => {
    if (data.type === "link") {
      if (!data.url) {
        ctx.addIssue({
          code: "custom",
          path: ["url"],
          message: "URL is required when type is Link",
        })
      } else if (/^javascript:/i.test(data.url)) {
        ctx.addIssue({
          code: "custom",
          path: ["url"],
          message: "Invalid URL protocol",
        })
      }
    }

    if (data.type === "img" && !data.image) {
      ctx.addIssue({
        code: "custom",
        path: ["image"],
        message: "Image is required when type is Image",
      })
    }
  })

export type CmsFormValues = z.output<typeof cmsFormSchema>

interface CmsListResponse {
  success: boolean
  data: ICmsItem[]
}

interface PatchCmsMutationArgs {
  key: string
  data: PatchCmsPayload
}

export function useCmsListQuery(groupKey?: string) {
  const normalizedGroup =
    groupKey && groupKey !== "all" ? groupKey : undefined

  return useQuery<CmsListResponse>({
    queryKey: [QUERY_KEYS.DASHBOARD.CMS_LIST, { groupKey: normalizedGroup }],
    queryFn: () => getCmsService(normalizedGroup),
    staleTime: 1000 * 60 * 2,
  })
}

export function usePatchCmsMutation() {
  return useMutation({
    mutationFn: ({ key, data }: PatchCmsMutationArgs) =>
      patchCmsService(key, data),
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: [QUERY_KEYS.DASHBOARD.CMS_LIST],
      })
    },
  })
}
