import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { z } from "zod"
import { login } from "@/services/auth.services"
import { showToast } from "@/lib/toast"
import { useLocation, useNavigate } from "react-router-dom"
import { useAuth } from "@/context/AuthContext"

export const loginSchema = z.object({
  email: z.string().min(1, "กรุณากรอกอีเมล").email("รูปแบบอีเมลไม่ถูกต้อง"),
  password: z.string().trim().min(6, "รหัสผ่านต้องมีอย่างน้อย 6 ตัวอักษร"),
})

export type LoginFormValues = z.infer<typeof loginSchema>

const DEMO_ACCOUNT = {
  admin: { email: "alatusz.dev@gmail.com", password: "123456" },
  customer: { email: "alatusz.user@gmail.com", password: "123456" },
} as const

export function useLogin() {
  const navigate = useNavigate()
  const location = useLocation()
  const redirectTo =
    (location.state as { from?: { pathname?: string } } | null)?.from
      ?.pathname || "/"

  const { setUser } = useAuth()

  const {
    control,
    register,
    setValue,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<LoginFormValues>({
    resolver: zodResolver(loginSchema),
    defaultValues: {
      email: "",
      password: "",
    },
  })

  const handleFillDemo = (role: keyof typeof DEMO_ACCOUNT) => {
    const account = DEMO_ACCOUNT[role]

    setValue("email", account.email, { shouldValidate: true })
    setValue("password", account.password, { shouldValidate: true })
  }

  const onSubmit = async (data: LoginFormValues) => {
    try {
      const res = await login(data)

      setUser({
        id: res.data.id,
        email: res.data.email,
        role: res.data.role,
      })

      showToast.success("User logged in successfully")
      navigate(redirectTo, { replace: true })
    } catch (error: any) {
      showToast.error(error.response?.data?.message || "Failed to login user")
    }
  }

  return {
    control,
    register,
    handleSubmit: handleSubmit(onSubmit),
    errors,
    isSubmitting,
    handleFillDemo,
  }
}
