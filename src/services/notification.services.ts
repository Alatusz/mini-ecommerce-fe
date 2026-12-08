// Config & Lib
import apiClient from "@/config/axios.config"

export type NotificationType =
  | "new_order"
  | "order_status"
  | "cancelled_order"
  | "low_stock"
  | "out_of_stock"
  | "export_csv"
  | "export_excel"

export interface INotification {
  id: string
  title: string
  message: string
  type: NotificationType
  isRead: boolean
  link?: string | null
  userId?: string | null
  targetRole: "customer" | "staff" | "admin"
  createdAt: string
}

export interface NotificationListResponse {
  success: boolean
  data: {
    items: INotification[]
    unreadCount: number
  }
}

export interface ReadNotificationResponse {
  success: boolean
  data: INotification
}

export interface ReadAllNotificationResponse {
  success: boolean
  data: {
    updateCount: number
  }
}

export const getNotificationsService = async (limit?: number) => {
  const response = await apiClient.get<NotificationListResponse>(
    "/notifications",
    {
      params: limit ? { limit } : undefined,
    }
  )
  return response.data
}

export const readNotificationByIdService = async (id: string) => {
  const response = await apiClient.patch<ReadNotificationResponse>(
    `/notifications/${id}/read`
  )
  return response.data
}

export const readAllNotificationsService = async () => {
  const response = await apiClient.patch<ReadAllNotificationResponse>(
    "/notifications/read-all"
  )
  return response.data
}
