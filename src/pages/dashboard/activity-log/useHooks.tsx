import { useEffect, useState } from "react"
import { useActivityLogsQuery, type IActivityLog } from "./useHubs"

const DEFAULT_LIMIT = 20

export function useActivityLog() {
  const [entity, setEntity] = useState<string>("all")
  const [action, setAction] = useState<string>("all")
  const [search, setSearch] = useState<string>("")
  const [debouncedSearch, setDebouncedSearch] = useState<string>("")
  const [page, setPage] = useState<number>(1)
  const [selectedLog, setSelectedLog] = useState<IActivityLog | null>(null)

  useEffect(() => {
    const timer = window.setTimeout(() => {
      setDebouncedSearch(search.trim())
      setPage(1)
    }, 300)

    return () => window.clearTimeout(timer)
  }, [search])

  const { data, isLoading, isFetching, isError, refetch } =
    useActivityLogsQuery({
      page,
      limit: DEFAULT_LIMIT,
      entity: entity === "all" ? undefined : entity,
      action: action === "all" ? undefined : action,
      search: debouncedSearch || undefined,
    })

  const items: IActivityLog[] = data?.data?.items ?? []
  const total: number = data?.data?.total ?? 0
  const currentPage: number = data?.data?.page ?? page
  const limit: number = data?.data?.limit ?? DEFAULT_LIMIT
  const totalPages: number = Math.max(1, data?.data?.totalPages ?? 1)

  const hasActiveFilters =
    entity !== "all" || action !== "all" || search.trim().length > 0

  const handleEntityChange = (value: string | null) => {
    setEntity(value || "all")
    setPage(1)
  }

  const handleActionChange = (value: string | null) => {
    setAction(value || "all")
    setPage(1)
  }

  const handleSearchChange = (value: string) => {
    setSearch(value)
  }

  const handleResetFilters = () => {
    setEntity("all")
    setAction("all")
    setSearch("")
    setDebouncedSearch("")
    setPage(1)
  }

  const handlePageChange = (nextPage: number) => {
    if (nextPage < 1 || nextPage > totalPages) return
    setPage(nextPage)
  }

  return {
    items,
    total,
    page: currentPage,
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
  }
}
