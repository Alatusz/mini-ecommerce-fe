// React
import { useNavigate } from "react-router-dom"

// Libraries
import { formatDistanceToNow } from "date-fns"
import { Bell, Check } from "lucide-react"

// Hooks
import { useAuth } from "@/context/AuthContext"
import { useLanguage } from "@/context/LanguageContext"
import {
  useNotificationsQuery,
  useReadAllNotificationsMutation,
  useReadNotificationMutation,
} from "@/hooks/use-notificationHubs"

// Types
import type { INotification } from "@/services/notification.services"

// Components
import { NotificationBadge } from "@/components/common/NotificationBadge"
import { Button } from "@/components/ui/button"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"

export function NotificationDropdown() {
  const { user } = useAuth()
  const { dict } = useLanguage()
  const nt = dict.notifications
  const navigate = useNavigate()

  const { data: notificationRes, isLoading } = useNotificationsQuery(
    20,
    Boolean(user)
  )
  const readNotificationMutation = useReadNotificationMutation()
  const readAllNotificationsMutation = useReadAllNotificationsMutation()

  const notifications = notificationRes?.data?.items ?? []
  const unreadCount = notificationRes?.data?.unreadCount ?? 0

  const handleMarkAllAsRead = () => {
    if (unreadCount === 0 || readAllNotificationsMutation.isPending) return
    readAllNotificationsMutation.mutate()
  }

  const handleNotificationClick = (item: INotification) => {
    if (!item.isRead) {
      readNotificationMutation.mutate(item.id)
    }
    if (item.link) {
      navigate(item.link)
    }
  }

  return (
    <DropdownMenu>
      <DropdownMenuTrigger
        render={
          <Button
            variant="ghost"
            size="icon-sm"
            className="relative cursor-pointer text-muted-foreground hover:text-foreground"
            title={`${nt.title} (${unreadCount})`}
          >
            <Bell className="size-4" />
            <NotificationBadge count={unreadCount} />
          </Button>
        }
      />

      <DropdownMenuContent
        align="end"
        className="w-80 border-border/80 p-0 shadow-xl"
      >
        <div className="flex items-center justify-between border-b border-border/60 bg-muted/30 px-4 py-3">
          <div className="flex items-center gap-2">
            <span className="text-xs font-semibold text-foreground">
              {nt.title}
            </span>
            {unreadCount > 0 && (
              <span className="rounded-full bg-red-500/15 px-2 py-0.5 text-[10px] font-bold text-red-600 dark:text-red-400">
                {unreadCount} {nt.new}
              </span>
            )}
          </div>
          {unreadCount > 0 && (
            <button
              type="button"
              onClick={handleMarkAllAsRead}
              disabled={readAllNotificationsMutation.isPending}
              className="flex cursor-pointer items-center gap-1 text-[11px] font-medium text-muted-foreground transition-colors hover:text-foreground disabled:opacity-50"
              title={nt.markAllRead}
            >
              <Check className="size-3" />
              <span>{nt.markAllRead}</span>
            </button>
          )}
        </div>

        <div className="max-h-72 divide-y divide-border/40 overflow-y-auto">
          {isLoading ? (
            <div className="p-4 text-center text-xs text-muted-foreground">
              {nt.loading}
            </div>
          ) : notifications.length === 0 ? (
            <div className="p-6 text-center text-xs text-muted-foreground">
              {nt.empty}
            </div>
          ) : (
            notifications.map((item) => (
              <div
                key={item.id}
                onClick={() => handleNotificationClick(item)}
                className={`flex cursor-pointer items-start gap-3 p-3 transition-colors hover:bg-muted/40 ${
                  !item.isRead ? "bg-muted/15" : "opacity-75"
                }`}
              >
                <span
                  className={`mt-1 size-2 shrink-0 rounded-full transition-all ${
                    !item.isRead
                      ? "bg-red-500 ring-2 ring-red-500/20"
                      : "bg-muted-foreground/30"
                  }`}
                />
                <div className="min-w-0 flex-1">
                  <div className="flex items-center justify-between gap-2">
                    <p
                      className={`truncate text-xs ${
                        !item.isRead
                          ? "font-semibold text-foreground"
                          : "font-normal text-muted-foreground"
                      }`}
                    >
                      {item.title}
                    </p>
                    <span className="shrink-0 text-[10px] text-muted-foreground">
                      {formatDistanceToNow(new Date(item.createdAt), {
                        addSuffix: true,
                      })}
                    </span>
                  </div>
                  <p className="mt-0.5 line-clamp-2 text-[11px] text-muted-foreground">
                    {item.message}
                  </p>
                </div>
              </div>
            ))
          )}
        </div>
      </DropdownMenuContent>
    </DropdownMenu>
  )
}
