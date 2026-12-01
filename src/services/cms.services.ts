import apiClient from "@/config/axios.config"

export type CmsType = "text" | "link" | "img"

export interface ICmsItem {
  id?: string
  groupKey: string
  key: string
  labelTh: string
  labelEn: string
  type: CmsType
  url?: string | null
  image?: string | null
  updatedAt?: string
}

export type PatchCmsPayload = Partial<
  Omit<ICmsItem, "id" | "key" | "updatedAt">
>

export const getCmsService = async (groupKey?: string) => {
  const response = await apiClient.get("/cms", {
    params: groupKey ? { groupKey } : undefined,
  })
  return response.data
}

export const patchCmsService = async (key: string, data: PatchCmsPayload) => {
  const response = await apiClient.patch(`/cms/${key}`, data)
  
  return response.data
}
