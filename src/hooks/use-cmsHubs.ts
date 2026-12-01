// React
import { useMemo } from "react"

// Libraries
import { useQuery } from "@tanstack/react-query"

// Config & Lib
import { QUERY_KEYS } from "@/lib/constants"

// Services
import { getCmsService, type ICmsItem } from "@/services/cms.services"

// Hooks
import { useLanguage } from "@/context/LanguageContext"

interface CmsListResponse {
  success: boolean
  data: ICmsItem[]
}

export function useCmsContent(groupKey?: string) {
  const { lang } = useLanguage()

  const query = useQuery<CmsListResponse>({
    queryKey: [QUERY_KEYS.DASHBOARD.CMS_LIST, { groupKey }],
    queryFn: () => getCmsService(groupKey),
    staleTime: 1000 * 60 * 5,
  })

  const cmsMap = useMemo(() => {
    const map: Record<string, ICmsItem> = {}
    for (const item of query.data?.data ?? []) {
      map[item.key] = item
    }
    return map
  }, [query.data?.data])

  const getLabel = (key: string, fallback: string) => {
    const item = cmsMap[key]
    if (!item) return fallback
    return (
      (lang === "TH" ? item.labelTh : item.labelEn) ||
      item.labelEn ||
      item.labelTh ||
      fallback
    )
  }

  const getUrl = (key: string, fallback: string) => {
    return cmsMap[key]?.url || fallback
  }

  const getImage = (key: string, fallback: string) => {
    return cmsMap[key]?.image || fallback
  }

  return {
    cmsMap,
    getLabel,
    getUrl,
    getImage,
    isLoading: query.isLoading,
  }
}
