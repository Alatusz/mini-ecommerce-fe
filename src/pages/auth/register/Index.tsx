// React
import { useState } from "react"
import { Link } from "react-router-dom"

// Libraries
import { Controller } from "react-hook-form"
import { Eye, EyeOff, Loader2, Lock, Mail } from "lucide-react"

// Config & Lib
import BG from "@/assets/BG_AUTH.png"
import Google from "@/assets/google.svg"
import Logo from "@/assets/Logo-Brush.jpeg"

// Hooks
import { useLanguage } from "@/context/LanguageContext"
import { useRegister } from "./useHooks"

// Components
import { Button } from "@/components/ui/button"
import { Field, FieldError, FieldLabel } from "@/components/ui/field"
import { Input } from "@/components/ui/input"
import { Separator } from "@/components/ui/separator"

function RegisterPage() {
  const { dict } = useLanguage()
  const t = dict.auth.register
  const { control, handleSubmit, isSubmitting } = useRegister()
  const [showPassword, setShowPassword] = useState(false)
  const [showConfirmPassword, setShowConfirmPassword] = useState(false)

  return (
    <main className="grid min-h-screen w-full bg-background p-4 lg:h-screen lg:grid-cols-[48%_52%] lg:overflow-hidden">
      {/* Left Panel */}
      <section
        aria-label="Brand Showcase"
        className="hidden h-full flex-col justify-between gap-4 overflow-hidden rounded-2xl bg-slate-900 px-10 py-9 text-white lg:flex"
      >
        <Link to="/" className="inline-flex w-fit shrink-0 items-center gap-3">
          <img
            src={Logo}
            alt="Alatusz"
            className="h-10 rounded-xl object-contain"
          />
          <span className="text-sm font-semibold tracking-[0.24em] uppercase">
            ALATUSZ
          </span>
        </Link>

        {/* Center Visual (Constrained so >= lg never scrolls) */}
        <div className="flex min-h-0 flex-1 items-center justify-center py-2">
          <img
            src={BG}
            alt="Alatusz Lifestyle"
            className="max-h-[68vh] w-auto rounded-xl object-contain drop-shadow-[0_24px_48px_rgba(0,0,0,0.45)]"
          />
        </div>

        {/* Bottom Premium Editorial Copy */}
        <div className="shrink-0 space-y-3 border-t border-white/10 pt-6">
          <div className="flex items-center gap-2.5 text-[11px] font-medium tracking-[0.22em] text-slate-400 uppercase">
            <span className="h-px w-6 bg-slate-500" aria-hidden="true" />
            <span>Curated Commerce</span>
          </div>

          <h1 className="font-serif text-3xl leading-[1.12] font-medium tracking-tight text-white xl:text-4xl">
            Get Everything{" "}
            <span className="text-slate-300 italic">You Want.</span>
          </h1>

          <p className="max-w-sm text-sm leading-relaxed text-slate-400">
            Join Alatusz to save addresses, track every delivery in real time,
            and enjoy a calmer way to shop.
          </p>
        </div>
      </section>

      {/* Right Panel: Clean Register Form */}
      <section
        aria-label="Register Form"
        className="flex flex-col items-center justify-center bg-background px-6 py-8 sm:px-12 lg:overflow-y-auto"
      >
        <div className="w-full max-w-[420px] space-y-6">
          <Link to="/" className="inline-flex items-center gap-2.5 lg:hidden">
            <img
              src={Logo}
              alt="Alatusz"
              className="h-10 rounded-xl object-contain"
            />
          </Link>

          <header className="space-y-1.5 text-center">
            <h2 className="text-3xl font-bold tracking-tight text-foreground">
              {t.title}
            </h2>
            <p className="text-sm text-muted-foreground">{t.subtitle}</p>
          </header>

          <form onSubmit={handleSubmit} className="space-y-4">
            <Controller
              name="email"
              control={control}
              render={({ field, fieldState }) => (
                <Field data-invalid={fieldState.invalid}>
                  <FieldLabel
                    htmlFor={field.name}
                    className="text-sm font-semibold"
                  >
                    {t.email}
                  </FieldLabel>
                  <div className="relative flex items-center">
                    <Mail
                      aria-hidden="true"
                      className="pointer-events-none absolute left-3.5 size-4 text-muted-foreground"
                    />
                    <Input
                      {...field}
                      id={field.name}
                      type="email"
                      aria-invalid={fieldState.invalid}
                      placeholder="name@company.com"
                      autoComplete="email"
                      className="h-11 bg-muted/50 pl-10 text-sm focus-visible:border-slate-900 focus-visible:bg-background focus-visible:ring-slate-900/15 dark:focus-visible:border-slate-300 dark:focus-visible:ring-slate-300/20"
                    />
                  </div>
                  {fieldState.invalid && (
                    <FieldError errors={[fieldState.error]} />
                  )}
                </Field>
              )}
            />

            <Controller
              name="password"
              control={control}
              render={({ field, fieldState }) => (
                <Field data-invalid={fieldState.invalid}>
                  <FieldLabel
                    htmlFor={field.name}
                    className="text-sm font-semibold"
                  >
                    {t.password}
                  </FieldLabel>
                  <div className="relative flex items-center">
                    <Lock
                      aria-hidden="true"
                      className="pointer-events-none absolute left-3.5 size-4 text-muted-foreground"
                    />
                    <Input
                      {...field}
                      id={field.name}
                      type={showPassword ? "text" : "password"}
                      aria-invalid={fieldState.invalid}
                      placeholder="••••••••"
                      autoComplete="new-password"
                      className="h-11 bg-muted/50 pr-11 pl-10 text-sm focus-visible:border-slate-900 focus-visible:bg-background focus-visible:ring-slate-900/15 dark:focus-visible:border-slate-300 dark:focus-visible:ring-slate-300/20"
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword((prev) => !prev)}
                      aria-label={
                        showPassword ? "Hide password" : "Show password"
                      }
                      aria-pressed={showPassword}
                      className="absolute right-2 grid size-8 cursor-pointer place-items-center rounded-md text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
                    >
                      {showPassword ? (
                        <EyeOff className="size-4" aria-hidden="true" />
                      ) : (
                        <Eye className="size-4" aria-hidden="true" />
                      )}
                    </button>
                  </div>
                  {fieldState.invalid && (
                    <FieldError errors={[fieldState.error]} />
                  )}
                </Field>
              )}
            />

            <Controller
              name="confirmPassword"
              control={control}
              render={({ field, fieldState }) => (
                <Field data-invalid={fieldState.invalid}>
                  <FieldLabel
                    htmlFor={field.name}
                    className="text-sm font-semibold"
                  >
                    {t.confirmPassword}
                  </FieldLabel>
                  <div className="relative flex items-center">
                    <Lock
                      aria-hidden="true"
                      className="pointer-events-none absolute left-3.5 size-4 text-muted-foreground"
                    />
                    <Input
                      {...field}
                      id={field.name}
                      type={showConfirmPassword ? "text" : "password"}
                      aria-invalid={fieldState.invalid}
                      placeholder="••••••••"
                      autoComplete="new-password"
                      className="h-11 bg-muted/50 pr-11 pl-10 text-sm focus-visible:border-slate-900 focus-visible:bg-background focus-visible:ring-slate-900/15 dark:focus-visible:border-slate-300 dark:focus-visible:ring-slate-300/20"
                    />
                    <button
                      type="button"
                      onClick={() => setShowConfirmPassword((prev) => !prev)}
                      aria-label={
                        showConfirmPassword ? "Hide password" : "Show password"
                      }
                      aria-pressed={showConfirmPassword}
                      className="absolute right-2 grid size-8 cursor-pointer place-items-center rounded-md text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
                    >
                      {showConfirmPassword ? (
                        <EyeOff className="size-4" aria-hidden="true" />
                      ) : (
                        <Eye className="size-4" aria-hidden="true" />
                      )}
                    </button>
                  </div>
                  {fieldState.invalid && (
                    <FieldError errors={[fieldState.error]} />
                  )}
                </Field>
              )}
            />

            <Button
              type="submit"
              disabled={isSubmitting}
              className="h-11 w-full cursor-pointer gap-2 bg-slate-900 text-sm font-semibold text-white transition-colors hover:bg-slate-800 dark:bg-slate-100 dark:text-slate-900 dark:hover:bg-slate-200"
            >
              {isSubmitting && <Loader2 className="size-4 animate-spin" />}
              <span>{isSubmitting ? t.submitting : t.submit}</span>
            </Button>
          </form>

          <div className="relative flex items-center justify-center">
            <Separator />
            <span className="absolute bg-background px-3 text-xs text-muted-foreground uppercase">
              OR
            </span>
          </div>

          <Button
            type="button"
            variant="outline"
            className="h-11 w-full cursor-pointer gap-2.5 text-sm font-semibold"
          >
            <img src={Google} alt="Google" className="size-4" />
            <span>Sign up with Google</span>
          </Button>

          <p className="text-center text-sm text-muted-foreground">
            {t.hasAccount}{" "}
            <Link
              to="/login"
              className="font-semibold text-slate-900 underline-offset-4 hover:underline dark:text-slate-100"
            >
              {t.loginLink}
            </Link>
          </p>
        </div>
      </section>
    </main>
  )
}

export default RegisterPage
