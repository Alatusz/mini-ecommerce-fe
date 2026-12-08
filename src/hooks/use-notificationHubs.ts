// Libraries
import { useMutation, useQuery } from "@tanstack/react-query"

// Config & Lib
import { QUERY_KEYS } from "@/lib/constants"
import { queryClient } from "@/lib/queryClient"

// Services
import {
  getNotificationsService,
  readAllNotificationsService,
  readNotificationByIdService,
} from "@/services/notification.services"

export function useNotificationsQuery(limit = 20, enabled = true) {
  return useQuery({
    queryKey: [QUERY_KEYS.NOTIFICATIONS, { limit }],
    queryFn: () => getNotificationsService(limit),
    refetchInterval: 30_000,
    staleTime: 10_000,
    enabled,
  })
}

export function useReadNotificationMutation() {
  return useMutation({
    mutationFn: (id: string) => readNotificationByIdService(id),
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: [QUERY_KEYS.NOTIFICATIONS],
      })
    },
  })
}

export function useReadAllNotificationsMutation() {
  return useMutation({
    mutationFn: () => readAllNotificationsService(),
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: [QUERY_KEYS.NOTIFICATIONS],
      })
    },
  })
}
