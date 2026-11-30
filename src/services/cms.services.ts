import apiClient from "@/config/axios.config"

export interface ICmsItem {
  id?: string
  labelTh: string
  labelEn: string
  type: "text" | "link"
  url?: string | null
  sortOrder?: number
}

export const getCmsService = async () => {
  const response = await apiClient.get("/cms")
  return response.data
}

export const updateCmsService = async (items: ICmsItem[]) => {
  const response = await apiClient.put("/cms", { items })
  return response.data
}
