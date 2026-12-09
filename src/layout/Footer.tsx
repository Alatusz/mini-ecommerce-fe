// React
import { Link } from "react-router-dom"

// Libraries
import { Clock, Mail, MapPin, Phone } from "lucide-react"

// Hooks
import { useLanguage } from "@/context/LanguageContext"
import { useCmsContent } from "@/hooks/use-cmsHubs"

// Assets
import Logo from "@/assets/alatusz-logo.svg"

function Footer() {
  const { dict } = useLanguage()
  const f = dict.storefront.footer
  const { getLabel, getUrl } = useCmsContent()

  return (
    <footer className="border-t border-border/60 bg-muted/20 text-foreground">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {/* 1. Brand */}
          <div className="space-y-3">
            <Link to="/" className="inline-flex items-center gap-2.5">
              <img
                src={Logo}
                alt={getLabel("FOOTER_BRAND_NAME", "Mini Ecommerce")}
                className="size-8 rounded-md object-contain"
              />
              <span className="text-base font-bold tracking-tight">
                {getLabel("FOOTER_BRAND_NAME", "Mini Ecommerce")}
              </span>
            </Link>
            <p className="text-xs leading-relaxed text-muted-foreground">
              {getLabel(
                "FOOTER_BRAND_DESC",
                "Curated tech, accessories, and everyday essentials with fast nationwide shipping and reliable after-sales support."
              )}
            </p>
          </div>

          {/* 2. Shop */}
          <div className="space-y-3">
            <h3 className="text-xs font-semibold tracking-wider text-foreground uppercase">
              {f.shop}
            </h3>
            <ul className="space-y-2 text-xs text-muted-foreground">
              <li>
                <Link
                  to={getUrl("FOOTER_LINK_HOME", "/")}
                  className="transition-colors hover:text-foreground"
                >
                  {getLabel("FOOTER_LINK_HOME", "Home")}
                </Link>
              </li>
              <li>
                <Link
                  to={getUrl("FOOTER_LINK_PRODUCTS", "/products")}
                  className="transition-colors hover:text-foreground"
                >
                  {getLabel("FOOTER_LINK_PRODUCTS", "All Products")}
                </Link>
              </li>
              <li>
                <Link
                  to={getUrl("FOOTER_LINK_ORDERS", "/my-orders")}
                  className="transition-colors hover:text-foreground"
                >
                  {getLabel("FOOTER_LINK_ORDERS", "My Orders")}
                </Link>
              </li>
              <li>
                <Link
                  to={getUrl("FOOTER_LINK_PROFILE", "/profile")}
                  className="transition-colors hover:text-foreground"
                >
                  {getLabel("FOOTER_LINK_PROFILE", "My Account")}
                </Link>
              </li>
            </ul>
          </div>

          {/* 3. Support & Policies */}
          <div className="space-y-3">
            <h3 className="text-xs font-semibold tracking-wider text-foreground uppercase">
              {f.supportPolicies}
            </h3>
            <ul className="space-y-2 text-xs text-muted-foreground">
              <li>
                <a
                  href={getUrl("FOOTER_POLICY_SHIPPING", "#shipping-policy")}
                  className="transition-colors hover:text-foreground"
                >
                  {getLabel("FOOTER_POLICY_SHIPPING", "Shipping & Delivery")}
                </a>
              </li>
              <li>
                <a
                  href={getUrl("FOOTER_POLICY_RETURN", "#return-policy")}
                  className="transition-colors hover:text-foreground"
                >
                  {getLabel("FOOTER_POLICY_RETURN", "Returns & Refunds")}
                </a>
              </li>
              <li>
                <a
                  href={getUrl("FOOTER_POLICY_PRIVACY", "#privacy-policy")}
                  className="transition-colors hover:text-foreground"
                >
                  {getLabel("FOOTER_POLICY_PRIVACY", "Privacy Policy")}
                </a>
              </li>
              <li>
                <a
                  href={getUrl("FOOTER_POLICY_TERMS", "#terms")}
                  className="transition-colors hover:text-foreground"
                >
                  {getLabel("FOOTER_POLICY_TERMS", "Terms of Service")}
                </a>
              </li>
            </ul>
          </div>

          {/* 4. Contact */}
          <div className="space-y-3">
            <h3 className="text-xs font-semibold tracking-wider text-foreground uppercase">
              {f.contactUs}
            </h3>
            <ul className="space-y-2.5 text-xs text-muted-foreground">
              <li className="flex items-center gap-2">
                <Phone className="size-3.5 shrink-0 text-muted-foreground" />
                <a
                  href={getUrl("FOOTER_CONTACT_PHONE", "tel:+6621234567")}
                  className="transition-colors hover:text-foreground"
                >
                  {getLabel("FOOTER_CONTACT_PHONE", "+66 2-123-4567")}
                </a>
              </li>
              <li className="flex items-center gap-2">
                <Mail className="size-3.5 shrink-0 text-muted-foreground" />
                <a
                  href={getUrl(
                    "FOOTER_CONTACT_EMAIL",
                    "mailto:support@alatusz.dev"
                  )}
                  className="transition-colors hover:text-foreground"
                >
                  {getLabel("FOOTER_CONTACT_EMAIL", "support@alatusz.dev")}
                </a>
              </li>
              <li className="flex items-center gap-2">
                <Clock className="size-3.5 shrink-0 text-muted-foreground" />
                <span>
                  {getLabel(
                    "FOOTER_CONTACT_HOURS",
                    "Mon–Fri, 09:00–18:00 (GMT+7)"
                  )}
                </span>
              </li>
              <li className="flex items-center gap-2">
                <MapPin className="size-3.5 shrink-0 text-muted-foreground" />
                <span>
                  {getLabel("FOOTER_CONTACT_LOCATION", "Bangkok, Thailand")}
                </span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-10 flex flex-col items-center justify-between gap-2 border-t border-border/60 pt-6 text-xs text-muted-foreground sm:flex-row">
          <p>
            {getLabel(
              "FOOTER_COPYRIGHT",
              `© ${new Date().getFullYear()} Alatusz.Dev. All rights reserved.`
            )}
          </p>
          <p>
            {getLabel(
              "FOOTER_PAYMENT_METHODS",
              "PromptPay · Visa · Mastercard · Cash on Delivery"
            )}
          </p>
        </div>
      </div>
    </footer>
  )
}

export default Footer
