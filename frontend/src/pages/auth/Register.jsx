import { useState } from 'react'
import { Link, useNavigate } from 'react-router'

import { useForm, useWatch } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'

import {
  ArrowRight,
  Check,
  CircleAlert,
  Eye,
  EyeOff,
  Info,
  LoaderCircle,
  LockKeyhole,
  Mail,
  MailCheck,
  Phone,
  ShieldCheck,
  UserRound,
} from 'lucide-react'

// Registration validation

const registrationSchema = z
  .object({
    fullName: z
      .string()
      .trim()
      .min(2, 'Please enter your full name.')
      .max(100, 'Name cannot exceed 100 characters.'),

    email: z
      .string()
      .trim()
      .min(1, 'Email address is required.')
      .email('Please enter a valid email address.'),

    phone: z
      .string()
      .trim()
      .min(1, 'Phone number is required.')
      .refine((value) => {
        const number = value.replace(/[\s()-]/g, '')

        return (
          /^01[3-9]\d{8}$/.test(number) ||
          /^\+[1-9]\d{7,14}$/.test(number)
        )
      }, 'Please enter a valid phone number.'),

    password: z
      .string()
      .min(15, 'Password must contain at least 15 characters.')
      .max(128, 'Password cannot exceed 128 characters.'),

    confirmPassword: z
      .string()
      .min(1, 'Please confirm your password.'),

    acceptTerms: z
      .boolean()
      .refine(
        (value) => value,
        'Please accept the terms and privacy policy.'
      ),
  })
  .refine(
    (data) => data.password === data.confirmPassword,
    {
      message: 'Passwords do not match.',
      path: ['confirmPassword'],
    }
  )

// Password strength estimate

function getPasswordStrength(password) {
  if (!password) {
    return {
      score: 0,
      label: '',
      color: 'bg-muted',
    }
  }

  if (password.length < 10) {
    return {
      score: 1,
      label: 'Short',
      color: 'bg-red-500',
    }
  }

  if (password.length < 15) {
    return {
      score: 2,
      label: 'Needs more characters',
      color: 'bg-orange-500',
    }
  }

  if (password.length < 20) {
    return {
      score: 3,
      label: 'Good length',
      color: 'bg-teal-500',
    }
  }

  return {
    score: 4,
    label: 'Excellent length',
    color: 'bg-emerald-500',
  }
}

// Reusable field error

function FieldError({ id, message }) {
  if (!message) return null

  return (
    <p
      id={id}
      role="alert"
      className="
        mt-2 flex items-start gap-1.5
        text-sm text-destructive
      "
    >
      <CircleAlert
        size={15}
        className="mt-0.5 shrink-0"
        aria-hidden="true"
      />

      {message}
    </p>
  )
}

// Reusable input field

function FormField({
  id,
  label,
  icon,
  type = 'text',
  placeholder,
  autoComplete,
  registration,
  error,
  passwordField = false,
  hintId,
}) {
  const [visible, setVisible] = useState(false)

  const Icon = icon

  return (
    <div>

      <label
        htmlFor={id}
        className="
          mb-2 block text-sm
          font-semibold text-foreground
        "
      >
        {label}
      </label>

      <div className="relative">

        <Icon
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
          id={id}
          type={passwordField && visible ? 'text' : type}
          placeholder={placeholder}
          autoComplete={autoComplete}
          required
          aria-invalid={Boolean(error)}
          aria-describedby={
            [
              hintId,
              error ? `${id}-error` : null,
            ]
              .filter(Boolean)
              .join(' ') || undefined
          }
          {...registration}
          className={`
            h-13 w-full rounded-2xl
            border bg-card
            pl-12 text-base
            text-foreground
            shadow-soft outline-none
            placeholder:text-muted-foreground
            focus:border-primary
            focus:ring-4
            focus:ring-primary/15
            ${
              passwordField ? 'pr-14' : 'pr-4'
            }
            ${
              error
                ? 'border-destructive'
                : 'border-input'
            }
          `}
        />

        {passwordField && (

          <button
            type="button"
            onClick={() =>
              setVisible((previous) => !previous)
            }
            aria-label={
              `${visible ? 'Hide' : 'Show'} ${label.toLowerCase()}`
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

            {visible ? (
              <EyeOff size={20} aria-hidden="true" />
            ) : (
              <Eye size={20} aria-hidden="true" />
            )}

          </button>

        )}

      </div>

      <FieldError
        id={`${id}-error`}
        message={error?.message}
      />

    </div>
  )
}

// Registration page

export default function Register() {
      const navigate = useNavigate()
  const [notice, setNotice] = useState('')

  const {
    register,
    handleSubmit,
    control,
    formState: {
      errors,
      isSubmitting,
    },
  } = useForm({
    resolver: zodResolver(registrationSchema),

    defaultValues: {
      fullName: '',
      email: '',
      phone: '',
      password: '',
      confirmPassword: '',
      acceptTerms: false,
    },

    mode: 'onTouched',
    reValidateMode: 'onChange',
  })

  const password = useWatch({
    control,
    name: 'password',
  })

  const confirmPassword = useWatch({
    control,
    name: 'confirmPassword',
  })

  const strength = getPasswordStrength(password)

  const passwordsMatch =
    password.length > 0 &&
    confirmPassword.length > 0 &&
    password === confirmPassword

  // Frontend preview only

function onSubmit(data) {
  const [username, domain] = data.email.split('@')

  const maskedEmail =
    `${username.charAt(0)}****@${domain}`

  navigate('/verify-email', {
    state: {
      maskedEmail,
    },
  })
}

  return (
    <div className="w-full">

      {/* Registration badge */}

      <div
        className="
          mb-5 inline-flex items-center gap-2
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

        <ShieldCheck size={16} aria-hidden="true" />

        Patient registration

      </div>

      {/* Heading */}

      <div className="mb-7">

        <h1
          className="
            text-3xl font-extrabold
            leading-tight tracking-tight
            text-foreground sm:text-4xl
          "
        >
          Create your account
          <span className="text-primary">.</span>
        </h1>

        <p
          className="
            mt-3 text-sm leading-6
            text-muted-foreground
            sm:text-base
          "
        >
          Join Health Care Plus and take the
          first step toward managing your care.
        </p>

      </div>

      {/* Registration form */}

      <form
        onSubmit={handleSubmit(onSubmit)}
        onChange={() => setNotice('')}
        noValidate
        className="space-y-5"
      >

        {/* Full name */}

        <FormField
          id="register-name"
          label="Full name"
          icon={UserRound}
          placeholder="Enter your full name"
          autoComplete="name"
          registration={register('fullName')}
          error={errors.fullName}
        />

        {/* Email */}

        <FormField
          id="register-email"
          label="Email address"
          icon={Mail}
          type="email"
          placeholder="you@example.com"
          autoComplete="email"
          registration={register('email')}
          error={errors.email}
        />

        {/* Phone */}

        <FormField
          id="register-phone"
          label="Phone number"
          icon={Phone}
          type="tel"
          placeholder="+880 1XXXXXXXXX"
          autoComplete="tel"
          registration={register('phone')}
          error={errors.phone}
        />

        {/* Password */}

        <div>

          <FormField
            id="register-password"
            label="Password"
            icon={LockKeyhole}
            type="password"
            placeholder="Create a password"
            autoComplete="new-password"
            passwordField
            hintId="password-hint"
            registration={register('password', {
              deps: ['confirmPassword'],
            })}
            error={errors.password}
          />

          {/* Password strength indicator */}

          <div className="mt-3">

            <div
              className="flex gap-1.5"
              aria-hidden="true"
            >

              {[1, 2, 3, 4].map((level) => (

                <div
                  key={level}
                  className={`
                    h-1.5 flex-1 rounded-full
                    ${
                      level <= strength.score
                        ? strength.color
                        : 'bg-muted'
                    }
                  `}
                />

              ))}

            </div>

            <div
              id="password-hint"
              className="
                mt-2 flex flex-wrap
                items-center justify-between
                gap-2 text-xs
                text-muted-foreground
              "
            >

              <span>Use at least 15 characters</span>

              {password && (
                <span
                  aria-live="polite"
                  className="font-semibold"
                >
                  {strength.label}
                </span>
              )}

            </div>

          </div>

        </div>

        {/* Confirm password */}

        <div>

          <FormField
            id="register-confirm-password"
            label="Confirm password"
            icon={LockKeyhole}
            type="password"
            placeholder="Re-enter your password"
            autoComplete="new-password"
            passwordField
            registration={register('confirmPassword')}
            error={errors.confirmPassword}
          />

          {passwordsMatch && !errors.confirmPassword && (

            <p
              className="
                mt-2 flex items-center gap-1.5
                text-xs font-medium text-success
              "
            >

              <Check size={15} aria-hidden="true" />

              Passwords match

            </p>

          )}

        </div>

        {/* Email verification notice */}

        <div
          className="
            flex items-start gap-3
            rounded-2xl border
            border-teal-200
            bg-teal-50/70 p-4
            dark:border-teal-900
            dark:bg-teal-950/30
          "
        >

          <MailCheck
            size={21}
            aria-hidden="true"
            className="
              mt-0.5 shrink-0
              text-teal-700 dark:text-teal-400
            "
          />

          <div>

            <p className="text-sm font-semibold">
              Email verification
            </p>

            <p
              className="
                mt-1 text-xs leading-5
                text-muted-foreground
              "
            >
              Your email address will need to be
              verified before account activation.
            </p>

          </div>

        </div>

        {/* Terms and privacy */}

        <div>

          <label
            htmlFor="accept-terms"
            className="
              flex cursor-pointer
              items-start gap-3
              text-sm leading-6
              text-muted-foreground
            "
          >

            <input
              id="accept-terms"
              type="checkbox"
              required
              aria-invalid={Boolean(errors.acceptTerms)}
              aria-describedby={
                errors.acceptTerms
                  ? 'terms-error'
                  : undefined
              }
              {...register('acceptTerms')}
              className="
                mt-1 size-4.5 shrink-0
                cursor-pointer accent-primary
                focus-visible:outline-2
                focus-visible:outline-offset-4
                focus-visible:outline-ring
              "
            />

            <span>
              I agree to the{' '}
              <span className="font-semibold text-foreground">
                Terms of Service
              </span>
              {' '}and{' '}
              <span className="font-semibold text-foreground">
                Privacy Policy
              </span>.
            </span>

          </label>

          <FieldError
            id="terms-error"
            message={errors.acceptTerms?.message}
          />

        </div>

        {/* Create account button */}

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

              Creating account...
            </>

          ) : (

            <>
              Create account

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

      {/* Preview message */}

      {notice && (

        <div
          role="status"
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

      {/* Existing account */}

      <div className="mt-7 text-center">

        <p
          className="
            text-sm leading-6
            text-muted-foreground
          "
        >

          Already have an account?{' '}

          <Link
            to="/login"
            className="
              rounded-md font-bold
              text-primary hover:underline
              underline-offset-4
            "
          >
            Sign in
          </Link>

        </p>

      </div>

    </div>
  )
}