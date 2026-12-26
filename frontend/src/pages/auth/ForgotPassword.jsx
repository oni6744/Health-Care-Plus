import { Link, useLocation, useNavigate } from 'react-router'

import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'

import {
  ArrowLeft,
  ArrowRight,
  CircleAlert,
  KeyRound,
  LoaderCircle,
  Mail,
  ShieldCheck,
} from 'lucide-react'

// Email validation

const forgotPasswordSchema = z.object({
  email: z
    .string()
    .trim()
    .min(1, 'Email address is required.')
    .email('Please enter a valid email address.'),
})

export default function ForgotPassword() {
  const navigate = useNavigate()
  const location = useLocation()

  const {
    register,
    handleSubmit,
    formState: {
      errors,
      isSubmitting,
    },
  } = useForm({
    resolver: zodResolver(forgotPasswordSchema),

    defaultValues: {
      email: location.state?.email || '',
    },

    mode: 'onTouched',
  })

  // Frontend preview only

  function onSubmit(data) {
    const [username, domain] = data.email.split('@')

    const maskedEmail =
      `${username.charAt(0)}****@${domain}`

    navigate('/verify-email', {
      state: {
        maskedEmail,
        email: data.email.trim(),
        purpose: 'password-reset',
      },
    })
  }

  return (
    <div className="w-full">

      {/* Password recovery illustration */}

      <div
        className="
          relative mb-8 flex
          size-24 items-center
          justify-center
        "
      >

        <div
          aria-hidden="true"
          className="
            absolute inset-0 rounded-3xl
            bg-teal-100/70
            dark:bg-teal-950/70
          "
        />

        <div
          aria-hidden="true"
          className="
            relative flex size-18
            items-center justify-center
            rounded-2xl
            bg-linear-to-br
            from-teal-600 to-teal-800
            text-white
            shadow-lg shadow-teal-700/20
          "
        >

          <KeyRound
            size={34}
            strokeWidth={1.8}
          />

        </div>

        <div
          aria-hidden="true"
          className="
            absolute -bottom-1 -right-1
            flex size-8 items-center
            justify-center rounded-full
            border-4 border-background
            bg-blue-600 text-white
          "
        >

          <ShieldCheck size={15} />

        </div>

      </div>

      {/* Heading */}

      <div className="mb-8">

        <h1
          className="
            text-3xl font-extrabold
            leading-tight tracking-tight
            text-foreground
            sm:text-4xl
          "
        >
          Forgot password
          <span className="text-primary">?</span>
        </h1>

        <p
          className="
            mt-4 text-sm leading-7
            text-muted-foreground
            sm:text-base
          "
        >
          Enter the email address associated with
          your account to start the password
          recovery process.
        </p>

      </div>

      {/* Password recovery form */}

      <form
        onSubmit={handleSubmit(onSubmit)}
        noValidate
        className="space-y-6"
      >

        {/* Email address */}

        <div>

          <label
            htmlFor="recovery-email"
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
              id="recovery-email"
              type="email"
              inputMode="email"
              autoComplete="email"
              placeholder="you@example.com"
              required
              aria-invalid={Boolean(errors.email)}
              aria-describedby={
                errors.email
                  ? 'recovery-email-error'
                  : undefined
              }
              {...register('email')}
              className={`
                h-14 w-full rounded-2xl
                border bg-card
                pl-12 pr-4 text-base
                text-foreground
                shadow-soft outline-none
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
              id="recovery-email-error"
              role="alert"
              className="
                mt-2 flex items-start gap-2
                text-sm text-destructive
              "
            >

              <CircleAlert
                size={16}
                aria-hidden="true"
                className="mt-0.5 shrink-0"
              />

              {errors.email.message}

            </p>

          )}

        </div>

        {/* Continue button */}

        <button
          type="submit"
          disabled={isSubmitting}
          aria-busy={isSubmitting}
          className="
            group inline-flex h-14 w-full
            items-center justify-center gap-3
            rounded-2xl bg-primary
            px-6 text-base font-bold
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

              Please wait...

            </>

          ) : (

            <>

              Continue to verification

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

      {/* Recovery information */}

      <div
        className="
          mt-7 flex items-start gap-3
          rounded-2xl border
          border-teal-200
          bg-teal-50/70 p-5
          dark:border-teal-900
          dark:bg-teal-950/30
        "
      >

        <ShieldCheck
          size={22}
          aria-hidden="true"
          className="
            mt-0.5 shrink-0
            text-teal-700
            dark:text-teal-400
          "
        />

        <div>

          <h2 className="text-sm font-semibold">
            Account recovery
          </h2>

          <p
            className="
              mt-1.5 text-sm leading-6
              text-muted-foreground
            "
          >
            When email recovery is enabled,
            a six-digit verification code will
            be sent if an account exists for
            this email address.
          </p>

          <p
            className="
              mt-2 text-xs leading-5
              text-muted-foreground
            "
          >
            Development preview. No email will
            be sent during this test.
          </p>

        </div>

      </div>

      {/* Back to login */}

      <div className="mt-8 text-center">

        <Link
          to="/login"
          className="
            group inline-flex min-h-11
            items-center gap-2
            rounded-lg px-3
            text-sm font-semibold
            text-muted-foreground
            hover:text-primary
          "
        >

          <ArrowLeft
            size={18}
            aria-hidden="true"
            className="
              motion-safe:transition-transform
              motion-safe:duration-200
              motion-safe:group-hover:-translate-x-1
            "
          />

          Back to sign in

        </Link>

      </div>

    </div>
  )
}
