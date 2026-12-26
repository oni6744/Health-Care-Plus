import { useState } from 'react'
import { Link } from 'react-router'

import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'

import {
  ArrowRight,
  CircleAlert,
  Eye,
  EyeOff,
  Info,
  LoaderCircle,
  LockKeyhole,
  Mail,
  ShieldCheck,
} from 'lucide-react'

// Login form validation

const loginSchema = z.object({
  email: z
    .string()
    .trim()
    .min(1, 'Email address is required.')
    .email('Please enter a valid email address.'),

  password: z
    .string()
    .min(1, 'Password is required.'),

  rememberMe: z.boolean(),
})

export default function Login() {
  const [showPassword, setShowPassword] = useState(false)

  const [notice, setNotice] = useState('')

  const {
    register,
    handleSubmit,
    formState: {
      errors,
      isSubmitting,
    },
  } = useForm({
    resolver: zodResolver(loginSchema),

    defaultValues: {
      email: '',
      password: '',
      rememberMe: false,
    },

    mode: 'onTouched',
  })

  // Frontend preview only.
  // Authentication API will be connected later.

  function onSubmit() {
    setNotice(
      'Form validation passed. Account sign-in is currently under development.'
    )
  }





  function clearNotice() {
    if (notice) {
      setNotice('')
    }
  }

  return (
    <div className="w-full">

      {/* Account badge */}

      <div
        className="
          mb-6 inline-flex items-center gap-2
          rounded-full border
          border-teal-200 bg-teal-50
          px-3.5 py-2
          text-xs font-semibold
          text-teal-800
          dark:border-teal-800
          dark:bg-teal-950/60
          dark:text-teal-300
        "
      >

        <ShieldCheck
          size={16}
          aria-hidden="true"
        />

        Patient portal

      </div>

      {/* Login heading */}

      <div className="mb-8">

        <h1
          className="
            text-3xl font-extrabold
            leading-tight tracking-tight
            text-foreground
            sm:text-4xl
          "
        >
          Welcome back<span className="text-primary">.</span>
        </h1>

        <p
          className="
            mt-3 text-sm leading-6
            text-muted-foreground
            sm:text-base
          "
        >
          Sign in to your Health Care Plus account
          to continue your healthcare journey.
        </p>

      </div>

      {/* Login form */}

      <form
        onSubmit={handleSubmit(onSubmit)}
        onChange={clearNotice}
        noValidate
        className="space-y-6"
      >

        {/* Email address */}

        <div>

          <label
            htmlFor="login-email"
            className="
              mb-2 block text-sm
              font-semibold text-foreground
            "
          >
            Email address
          </label>

          <div className="relative">

            <Mail
              size={19}
              aria-hidden="true"
              className="
                pointer-events-none absolute
                left-4 top-1/2
                -translate-y-1/2
                text-muted-foreground
              "
            />

            <input
              id="login-email"
              type="email"
              inputMode="email"
              autoComplete="username"
              placeholder="you@example.com"
              required
              aria-invalid={Boolean(errors.email)}
              aria-describedby={
                errors.email
                  ? 'login-email-error'
                  : undefined
              }
              {...register('email')}
              className={`
                h-14 w-full rounded-2xl
                border bg-card
                pl-12 pr-4 text-base
                text-foreground
                shadow-soft
                outline-none
                placeholder:text-muted-foreground
                focus:border-primary
                focus:ring-4
                focus:ring-primary/15
                disabled:cursor-not-allowed
                disabled:opacity-60
                ${
                  errors.email
                    ? 'border-destructive'
                    : 'border-input'
                }
              `}
            />

          </div>

          {errors.email && (

            <p
              id="login-email-error"
              role="alert"
              className="
                mt-2 flex items-center gap-1.5
                text-sm text-destructive
              "
            >

              <CircleAlert
                size={15}
                aria-hidden="true"
              />

              {errors.email.message}

            </p>

          )}

        </div>

        {/* Password */}

        <div>

          <label
            htmlFor="login-password"
            className="
              mb-2 block text-sm
              font-semibold text-foreground
            "
          >
            Password
          </label>

          <div className="relative">

            <LockKeyhole
              size={19}
              aria-hidden="true"
              className="
                pointer-events-none absolute
                left-4 top-1/2
                -translate-y-1/2
                text-muted-foreground
              "
            />

            <input
              id="login-password"
              type={showPassword ? 'text' : 'password'}
              autoComplete="current-password"
              placeholder="Enter your password"
              required
              aria-invalid={Boolean(errors.password)}
              aria-describedby={
                errors.password
                  ? 'login-password-error'
                  : undefined
              }
              {...register('password')}
              className={`
                h-14 w-full rounded-2xl
                border bg-card
                pl-12 pr-14 text-base
                text-foreground
                shadow-soft
                outline-none
                placeholder:text-muted-foreground
                focus:border-primary
                focus:ring-4
                focus:ring-primary/15
                disabled:cursor-not-allowed
                disabled:opacity-60
                ${
                  errors.password
                    ? 'border-destructive'
                    : 'border-input'
                }
              `}
            />

            {/* Password visibility toggle */}

            <button
              type="button"
              onClick={() =>
                setShowPassword((previous) => !previous)
              }
              aria-label={
                showPassword
                  ? 'Hide password'
                  : 'Show password'
              }
              title={
                showPassword
                  ? 'Hide password'
                  : 'Show password'
              }
              className="
                absolute right-1.5 top-1/2
                flex size-11 -translate-y-1/2
                items-center justify-center
                rounded-xl
                text-muted-foreground
                hover:bg-muted
                hover:text-primary
              "
            >

              {showPassword ? (
                <EyeOff
                  size={20}
                  aria-hidden="true"
                />
              ) : (
                <Eye
                  size={20}
                  aria-hidden="true"
                />
              )}

            </button>

          </div>

          {errors.password && (

            <p
              id="login-password-error"
              role="alert"
              className="
                mt-2 flex items-center gap-1.5
                text-sm text-destructive
              "
            >

              <CircleAlert
                size={15}
                aria-hidden="true"
              />

              {errors.password.message}

            </p>

          )}

        </div>

        {/* Remember me and forgot password */}

        <div
          className="
            flex flex-wrap items-center
            justify-between gap-3
          "
        >

          <label
            htmlFor="remember-me"
            className="
              inline-flex min-h-11 cursor-pointer
              items-center gap-2.5
              text-sm font-medium
              text-muted-foreground
            "
          >

            <input
              id="remember-me"
              type="checkbox"
              {...register('rememberMe')}
              className="
                size-4.5 cursor-pointer
                rounded border-input
                accent-primary
                focus-visible:outline-2
                focus-visible:outline-offset-4
                focus-visible:outline-ring
              "
            />

            Remember me

          </label>

          <Link
  to="/forgot-password"
  className="
    inline-flex min-h-11
    items-center rounded-md
    text-sm font-semibold
    text-primary
    hover:underline
    underline-offset-4
  "
>
  Forgot password?
</Link>

        </div>

        {/* Sign in button */}

        <button
          type="submit"
          disabled={isSubmitting}
          aria-busy={isSubmitting}
          className="
            group inline-flex h-14 w-full
            items-center justify-center gap-3
            rounded-2xl
            bg-primary px-6
            text-base font-bold
            text-primary-foreground
            shadow-lg shadow-teal-700/15
            hover:bg-primary/90
            disabled:cursor-not-allowed
            disabled:opacity-60
            motion-safe:transition-transform
            motion-safe:duration-200
            motion-safe:active:scale-[0.98]
          "
        >

          {isSubmitting ? (

            <>
              <LoaderCircle
                size={20}
                aria-hidden="true"
                className="motion-safe:animate-spin"
              />

              Signing in...
            </>

          ) : (

            <>
              Sign in

              <ArrowRight
                size={20}
                aria-hidden="true"
                className="
                  motion-safe:transition-transform
                  motion-safe:duration-200
                  motion-safe:group-hover:translate-x-1
                "
              />
            </>

          )}

        </button>

      </form>

      {/* Frontend preview message */}

      {notice && (

        <div
          role="status"
          aria-live="polite"
          className="
            mt-5 flex items-start gap-3
            rounded-2xl
            border border-blue-200
            bg-blue-50 p-4
            text-sm leading-6 text-blue-900
            dark:border-blue-900
            dark:bg-blue-950/40
            dark:text-blue-200
          "
        >

          <Info
            size={20}
            aria-hidden="true"
            className="mt-0.5 shrink-0"
          />

          <p>{notice}</p>

        </div>

      )}



      {/* Registration */}

      <div className="mt-8 text-center">

        <p
          className="
            text-sm leading-6
            text-muted-foreground
          "
        >

          Don't have an account?{' '}

          <Link
  to="/register"
  className="
    inline-block rounded-md
    font-bold text-primary
    hover:underline
    underline-offset-4
  "
>
  Create account
</Link>

        </p>

      </div>

    </div>
  )
}