import apiClient from "@/config/axios.config"

export type ActivityEntity =
  "order" | "product" | "category" | "coupon" | "user" | "cms" | "shipping_rate"

export type ActivityAction = "create" | "update" | "delete" | "status_change"

export interface IActivityLogActor {
  id: string
  email: string
  firstName?: string | null
  lastName?: string | null
  role: string
}

export interface IActivityLogChanges {
  before?: Record<string, unknown>
  after?: Record<string, unknown>
}

export interface IActivityLog {
  id: string
  actorId: string
  actor: IActivityLogActor
  action: ActivityAction
  entity: ActivityEntity
  entityId: string
  summary: string
  changes: IActivityLogChanges | null
  createdAt: string
}

export interface GetActivityLogsParams {
  page?: number
  limit?: number
  entity?: ActivityEntity | string
  action?: ActivityAction | string
  actorId?: string
  search?: string
}

export interface GetActivityLogsResponse {
  success: boolean
  data: {
    items: IActivityLog[]
    total: number
    page: number
    limit: number
    totalPages: number
  }
}

export const getActivityLogs = async (
  params?: GetActivityLogsParams
): Promise<GetActivityLogsResponse> => {
  const response = await apiClient.get<GetActivityLogsResponse>(
    "/activity-logs",
    { params }
  )
  return response.data
}
