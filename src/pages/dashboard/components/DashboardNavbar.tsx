import { Link, useLocation } from "react-router-dom"
import {
  Search,
  Store,
  LogOut,
  User as UserIcon,
  Settings,
} from "lucide-react"

import { useAuth } from "@/context/AuthContext"
import { SidebarTrigger } from "@/components/ui/sidebar"
import { Separator } from "@/components/ui/separator"
import { NotificationDropdown } from "@/components/common/NotificationDropdown"
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import ThemeToggle from "@/components/shares/Theme-toggle"
import LanguageToggle from "@/components/shares/Language-toggle"
import { useLanguage } from "@/context/LanguageContext"

interface DashboardNavbarProps {
  searchQuery?: string
  setSearchQuery?: (query: string) => void
  activeMenu?: string
}

export function DashboardNavbar({
  searchQuery = "",
  setSearchQuery,
  activeMenu: propActiveMenu,
}: DashboardNavbarProps = {}) {
  const { user, logout } = useAuth()
  const { dict } = useLanguage()
  const n = dict.navbar
  const location = useLocation()

  let activeMenu = propActiveMenu
  if (!activeMenu) {
    if (location.pathname === "/dashboard" || location.pathname === "/dashboard/") {
      activeMenu = "dashboard"
    } else if (location.pathname.startsWith("/dashboard/order")) {
      activeMenu = "orders"
    } else if (location.pathname.startsWith("/dashboard/category")) {
      activeMenu = "categories"
    } else if (location.pathname.startsWith("/dashboard/product")) {
      activeMenu = "products"
    } else if (location.pathname.startsWith("/dashboard/coupon")) {
      activeMenu = "coupons"
    } else if (location.pathname.startsWith("/dashboard/shipping")) {
      activeMenu = "shipping"
    } else if (location.pathname.startsWith("/dashboard/user-management")) {
      activeMenu = "customers"
    } else if (location.pathname.startsWith("/dashboard/settings/cms")) {
      activeMenu = "cms"
    } else if (
      location.pathname.startsWith("/dashboard/settings/activity-log")
    ) {
      activeMenu = "activityLog"
    } else if (location.pathname.startsWith("/dashboard/settings")) {
      activeMenu = "settings"
    } else {
      activeMenu = "dashboard"
    }
  }

  const menuTitles: Record<string, string> = n.titles

  const formattedMenuTitle =
    menuTitles[activeMenu] ||
    activeMenu.charAt(0).toUpperCase() + activeMenu.slice(1)

  return (
    <header className="sticky top-0 z-20 flex h-16 shrink-0 items-center justify-between gap-4 border-b border-border/60 bg-background/95 px-6 backdrop-blur-md">
      {/* ── Left: Sidebar Trigger & Breadcrumb ── */}
      <div className="flex items-center gap-3">
        <SidebarTrigger className="cursor-pointer" />
        <Separator orientation="vertical" className="h-4" />

        <Breadcrumb>
          <BreadcrumbList>
            <BreadcrumbItem>
              <BreadcrumbLink render={<Link to="/" />}>{n.store}</BreadcrumbLink>
            </BreadcrumbItem>
            <BreadcrumbSeparator />
            <BreadcrumbItem>
              <BreadcrumbLink render={<Link to="/dashboard" />}>
                {n.admin}
              </BreadcrumbLink>
            </BreadcrumbItem>
            <BreadcrumbSeparator />
            {location.pathname.startsWith("/dashboard/order/edit") ? (
              <>
                <BreadcrumbItem>
                  <BreadcrumbLink render={<Link to="/dashboard/order" />}>
                    {n.titles.orders}
                  </BreadcrumbLink>
                </BreadcrumbItem>
                <BreadcrumbSeparator />
                <BreadcrumbItem>
                  <BreadcrumbPage>{n.breadcrumbs.editOrder}</BreadcrumbPage>
                </BreadcrumbItem>
              </>
            ) : location.pathname === "/dashboard/category/create" ? (
              <>
                <BreadcrumbItem>
                  <BreadcrumbLink render={<Link to="/dashboard/category" />}>
                    {n.titles.categories}
                  </BreadcrumbLink>
                </BreadcrumbItem>
                <BreadcrumbSeparator />
                <BreadcrumbItem>
                  <BreadcrumbPage>{n.breadcrumbs.createCategory}</BreadcrumbPage>
                </BreadcrumbItem>
              </>
            ) : location.pathname.startsWith("/dashboard/category/edit") ? (
              <>
                <BreadcrumbItem>
                  <BreadcrumbLink render={<Link to="/dashboard/category" />}>
                    {n.titles.categories}
                  </BreadcrumbLink>
                </BreadcrumbItem>
                <BreadcrumbSeparator />
                <BreadcrumbItem>
                  <BreadcrumbPage>{n.breadcrumbs.editCategory}</BreadcrumbPage>
                </BreadcrumbItem>
              </>
            ) : location.pathname === "/dashboard/product/create" ? (
              <>
                <BreadcrumbItem>
                  <BreadcrumbLink render={<Link to="/dashboard/product" />}>
                    {n.titles.products}
                  </BreadcrumbLink>
                </BreadcrumbItem>
                <BreadcrumbSeparator />
                <BreadcrumbItem>
                  <BreadcrumbPage>{n.breadcrumbs.createProduct}</BreadcrumbPage>
                </BreadcrumbItem>
              </>
            ) : location.pathname.startsWith("/dashboard/product/edit") ? (
              <>
                <BreadcrumbItem>
                  <BreadcrumbLink render={<Link to="/dashboard/product" />}>
                    {n.titles.products}
                  </BreadcrumbLink>
                </BreadcrumbItem>
                <BreadcrumbSeparator />
                <BreadcrumbItem>
                  <BreadcrumbPage>{n.breadcrumbs.editProduct}</BreadcrumbPage>
                </BreadcrumbItem>
              </>
            ) : location.pathname === "/dashboard/coupon/create" ? (
              <>
                <BreadcrumbItem>
                  <BreadcrumbLink render={<Link to="/dashboard/coupon" />}>
                    {n.titles.coupons}
                  </BreadcrumbLink>
                </BreadcrumbItem>
                <BreadcrumbSeparator />
                <BreadcrumbItem>
                  <BreadcrumbPage>{n.breadcrumbs.createCoupon}</BreadcrumbPage>
                </BreadcrumbItem>
              </>
            ) : location.pathname.startsWith("/dashboard/coupon/edit") ? (
              <>
                <BreadcrumbItem>
                  <BreadcrumbLink render={<Link to="/dashboard/coupon" />}>
                    {n.titles.coupons}
                  </BreadcrumbLink>
                </BreadcrumbItem>
                <BreadcrumbSeparator />
                <BreadcrumbItem>
                  <BreadcrumbPage>{n.breadcrumbs.editCoupon}</BreadcrumbPage>
                </BreadcrumbItem>
              </>
            ) : location.pathname === "/dashboard/shipping/create" ? (
              <>
                <BreadcrumbItem>
                  <BreadcrumbLink render={<Link to="/dashboard/shipping" />}>
                    {n.titles.shipping}
                  </BreadcrumbLink>
                </BreadcrumbItem>
                <BreadcrumbSeparator />
                <BreadcrumbItem>
                  <BreadcrumbPage>{n.breadcrumbs.createShipping}</BreadcrumbPage>
                </BreadcrumbItem>
              </>
            ) : location.pathname.startsWith("/dashboard/shipping/edit") ? (
              <>
                <BreadcrumbItem>
                  <BreadcrumbLink render={<Link to="/dashboard/shipping" />}>
                    {n.titles.shipping}
                  </BreadcrumbLink>
                </BreadcrumbItem>
                <BreadcrumbSeparator />
                <BreadcrumbItem>
                  <BreadcrumbPage>{n.breadcrumbs.editShipping}</BreadcrumbPage>
                </BreadcrumbItem>
              </>
            ) : location.pathname.startsWith("/dashboard/settings/cms") ? (
              <>
                <BreadcrumbItem>
                  <BreadcrumbLink render={<Link to="/dashboard/settings" />}>
                    {n.titles.settings}
                  </BreadcrumbLink>
                </BreadcrumbItem>
                <BreadcrumbSeparator />
                <BreadcrumbItem>
                  <BreadcrumbPage>{n.titles.cms}</BreadcrumbPage>
                </BreadcrumbItem>
              </>
            ) : location.pathname.startsWith(
                "/dashboard/settings/activity-log"
              ) ? (
              <>
                <BreadcrumbItem>
                  <BreadcrumbLink render={<Link to="/dashboard/settings" />}>
                    {n.titles.settings}
                  </BreadcrumbLink>
                </BreadcrumbItem>
                <BreadcrumbSeparator />
                <BreadcrumbItem>
                  <BreadcrumbPage>{n.titles.activityLog}</BreadcrumbPage>
                </BreadcrumbItem>
              </>
            ) : (
              <BreadcrumbItem>
                <BreadcrumbPage>{formattedMenuTitle}</BreadcrumbPage>
              </BreadcrumbItem>
            )}
          </BreadcrumbList>
        </Breadcrumb>
      </div>

      {/* ── Right: Search & Actions & Admin Profile ── */}
      <div className="flex items-center gap-3">
        {/* Search Bar */}
        <div className="relative w-64">
          <Search className="absolute left-2.5 top-1/2 -translate-y-1/2 size-4 text-muted-foreground" />
          <Input
            placeholder={n.searchPlaceholder}
            value={searchQuery}
            onChange={(e) => setSearchQuery?.(e.target.value)}
            className="h-9 pl-8 text-xs bg-muted/40 rounded-lg border-border/60"
          />
        </div>

        {/* View Storefront Link */}
        <Link to="/" className="inline-flex">
          <Button variant="outline" size="sm" className="gap-1.5 cursor-pointer">
            <Store className="size-3.5" />
            <span>{n.viewStore}</span>
          </Button>
        </Link>

        {/* ── Notifications ── */}
        <NotificationDropdown />

        {/* Language & Theme Toggle */}
        <LanguageToggle />
        <ThemeToggle />

        {/* Admin Profile Dropdown */}
        <DropdownMenu>
          <DropdownMenuTrigger className="outline-none">
            <Avatar size="sm" className="cursor-pointer border border-border/60">
              <AvatarFallback className="bg-primary text-primary-foreground text-xs font-semibold">
                {user?.email?.charAt(0).toUpperCase() || "A"}
              </AvatarFallback>
            </Avatar>
          </DropdownMenuTrigger>

          <DropdownMenuContent align="end" className="w-56">
            <DropdownMenuGroup>
              <DropdownMenuLabel className="truncate font-semibold">
                {user?.email || "admin@example.com"}
              </DropdownMenuLabel>
              <span className="px-2 pb-1.5 text-[11px] text-muted-foreground block">
                {user?.role || "Administrator"}
              </span>
            </DropdownMenuGroup>

            <DropdownMenuSeparator />

            <DropdownMenuGroup>
              <DropdownMenuItem className="cursor-pointer">
                <UserIcon />
                <span>{n.adminProfile}</span>
              </DropdownMenuItem>
              <Link to="/dashboard/settings">
                <DropdownMenuItem className="cursor-pointer">
                  <Settings />
                  <span>{n.storeSettings}</span>
                </DropdownMenuItem>
              </Link>
              <Link to="/">
                <DropdownMenuItem className="cursor-pointer">
                  <Store />
                  <span>{n.goToStorefront}</span>
                </DropdownMenuItem>
              </Link>
            </DropdownMenuGroup>

            <DropdownMenuSeparator />

            <DropdownMenuItem
              variant="destructive"
              onClick={logout}
              className="cursor-pointer"
            >
              <LogOut />
              <span>{n.logout}</span>
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
    </header>
  )
}
