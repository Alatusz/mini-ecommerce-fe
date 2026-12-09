import { useQuery, keepPreviousData } from "@tanstack/react-query"
import { QUERY_KEYS } from "@/lib/constants"
import {
  getActivityLogs,
  type ActivityAction,
  type ActivityEntity,
  type GetActivityLogsParams,
  type IActivityLog,
  type IActivityLogActor,
  type IActivityLogChanges,
} from "@/services/activityLog.services"

export type {
  ActivityAction,
  ActivityEntity,
  GetActivityLogsParams,
  IActivityLog,
  IActivityLogActor,
  IActivityLogChanges,
}

export const ACTIVITY_ENTITY_OPTIONS: {
  value: ActivityEntity
  label: string
}[] = [
  { value: "order", label: "Order" },
  { value: "product", label: "Product" },
  { value: "category", label: "Category" },
  { value: "coupon", label: "Coupon" },
  { value: "user", label: "User" },
  { value: "cms", label: "CMS" },
  { value: "shipping_rate", label: "Shipping Rate" },
]

export const ACTIVITY_ACTION_OPTIONS: {
  value: ActivityAction
  label: string
}[] = [
  { value: "create", label: "Create" },
  { value: "update", label: "Update" },
  { value: "delete", label: "Delete" },
  { value: "status_change", label: "Status Change" },
]

export function useActivityLogsQuery(params: GetActivityLogsParams) {
  return useQuery({
    queryKey: [QUERY_KEYS.DASHBOARD.ACTIVITY_LOGS, params],
    queryFn: () =>
      getActivityLogs({
        page: params.page,
        limit: params.limit,
        entity: params.entity || undefined,
        action: params.action || undefined,
        actorId: params.actorId || undefined,
        search: params.search || undefined,
      }),
    placeholderData: keepPreviousData,
  })
}
