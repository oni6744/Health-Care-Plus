import {
  useEffect,
  useRef,
  useState,
} from 'react'

import {
  Link,
  useLocation,
} from 'react-router'

import {
  ArrowLeft,
  ArrowRight,
  CircleAlert,
  Clock3,
  Info,
  MailCheck,
  RefreshCw,
  ShieldCheck,
} from 'lucide-react'

const OTP_LENGTH = 6
const RESEND_DELAY = 60

export default function VerifyEmail() {
  const location = useLocation()
  const isPasswordReset =
  location.state?.purpose === 'password-reset'

  const maskedEmail =
    location.state?.maskedEmail || 'p****@example.com'
  const originalEmail = location.state?.email || ''

  const [otp, setOtp] = useState(
    () => Array(OTP_LENGTH).fill('')
  )

  const [error, setError] = useState('')
  const [notice, setNotice] = useState('')

  const [countdown, setCountdown] = useState(
    RESEND_DELAY
  )

  const inputRefs = useRef([])

  const isComplete = otp.every(
    (digit) => digit !== ''
  )

  // Focus the first input

  useEffect(() => {
    inputRefs.current[0]?.focus()
  }, [])

  // Resend countdown

  useEffect(() => {
    if (countdown <= 0) return

    const timer = window.setTimeout(() => {
      setCountdown((previous) =>
        Math.max(previous - 1, 0)
      )
    }, 1000)

    return () => {
      window.clearTimeout(timer)
    }
  }, [countdown])

  // Move focus to a particular input

  function focusInput(index) {
    const input = inputRefs.current[index]

    if (input) {
      input.focus()
      input.select()
    }
  }

  // Handle digit input

  function handleChange(index, value) {
    setError('')
    setNotice('')

    if (value === '') {
      const updatedOtp = [...otp]

      updatedOtp[index] = ''

      setOtp(updatedOtp)

      return
    }

    const digits = value.replace(/\D/g, '')

    if (!digits) return

    if (digits.length > 1) {
      fillDigits(digits)
      return
    }

    const updatedOtp = [...otp]

    updatedOtp[index] = digits

    setOtp(updatedOtp)

    if (index < OTP_LENGTH - 1) {
      focusInput(index + 1)
    }
  }

  // Fill multiple digits

  function fillDigits(value) {
    const digits = value
      .replace(/\D/g, '')
      .slice(0, OTP_LENGTH)

    if (!digits) return

    const updatedOtp = Array(OTP_LENGTH).fill('')

    digits.split('').forEach((digit, index) => {
      updatedOtp[index] = digit
    })

    setOtp(updatedOtp)
    setError('')
    setNotice('')

    focusInput(
      Math.min(digits.length, OTP_LENGTH - 1)
    )
  }

  // Handle pasted verification codes

  function handlePaste(event) {
    event.preventDefault()

    const pastedValue =
      event.clipboardData.getData('text')

    fillDigits(pastedValue)
  }

  // Keyboard navigation

  function handleKeyDown(event, index) {
    if (event.key === 'Backspace') {
      event.preventDefault()

      const updatedOtp = [...otp]

      if (updatedOtp[index]) {
        updatedOtp[index] = ''
      } else if (index > 0) {
        updatedOtp[index - 1] = ''
        focusInput(index - 1)
      }

      setOtp(updatedOtp)
      setError('')
      setNotice('')

      return
    }

    if (
      event.key === 'ArrowLeft' &&
      index > 0
    ) {
      event.preventDefault()
      focusInput(index - 1)
    }

    if (
      event.key === 'ArrowRight' &&
      index < OTP_LENGTH - 1
    ) {
      event.preventDefault()
      focusInput(index + 1)
    }
  }

  // Frontend validation only

  function handleVerification(event) {
    event.preventDefault()

    setError('')
    setNotice('')

    if (!isComplete) {
      setError(
        'Please enter all six digits of the verification code.'
      )

      const emptyIndex = otp.findIndex(
        (digit) => digit === ''
      )

      if (emptyIndex !== -1) {
        focusInput(emptyIndex)
      }

      return
    }

    setNotice(
      'Six digits entered successfully. Email verification will be available after backend integration.'
    )
  }

  // Preview resend interaction

  function handleResend() {
    if (countdown > 0) return

    setOtp(Array(OTP_LENGTH).fill(''))
    setError('')
    setCountdown(RESEND_DELAY)

    setNotice(
      'Resend preview activated. No email has been sent yet.'
    )

    focusInput(0)
  }

  return (
    <div className="w-full">

      {/* Verification illustration */}

      <div
        className="
          relative mb-8 flex
          size-24 items-center justify-center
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

          <MailCheck
            size={36}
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

      {/* Verification heading */}

      <div>

        <h1
          className="
            text-3xl font-extrabold
            tracking-tight text-foreground
            sm:text-4xl
          "
        >
          {isPasswordReset
  ? 'Verify your identity'
  : 'Verify your email'}
<span className="text-primary">.</span>
        </h1>

        <p
          className="
            mt-4 text-sm leading-6
            text-muted-foreground
            sm:text-base
          "
        >
          Enter the six-digit verification code
          for your email address.
        </p>

        <div
          className="
            mt-3 flex flex-wrap
            items-center gap-3
          "
        >

          <span
            className="
              break-all text-sm
              font-bold text-foreground
              sm:text-base
            "
          >
            {maskedEmail}
          </span>

          <Link
  to={isPasswordReset ? '/forgot-password' : '/register'}
  state={isPasswordReset ? { email: originalEmail } : undefined}
            className="
              rounded-md text-sm
              font-semibold text-primary
              hover:underline
              underline-offset-4
            "
          >
            Change email
          </Link>

        </div>

      </div>

      {/* Preview notice */}

      <div
        className="
          mt-6 flex items-start gap-3
          rounded-2xl border border-border
          bg-muted/60 p-4
        "
      >

        <Info
          size={18}
          aria-hidden="true"
          className="mt-0.5 shrink-0 text-primary"
        />

        <p
          className="
            text-xs leading-5
            text-muted-foreground
          "
        >
          Development preview. No email has been sent.
          Use any six dummy digits to test this interface.
        </p>

      </div>

      {/* Verification form */}

      <form
        onSubmit={handleVerification}
        noValidate
        className="mt-8"
      >

        <fieldset>

          <legend
            className="
              mb-3 text-sm
              font-semibold text-foreground
            "
          >
            Verification code
          </legend>

          {/* OTP input boxes */}

          <div
            className="
              grid grid-cols-6 gap-2
              sm:gap-3
            "
          >

            {otp.map((digit, index) => (

              <input
                key={index}
                ref={(element) => {
                  inputRefs.current[index] = element
                }}
                type="text"
                inputMode="numeric"
                maxLength={index === 0 ? 6 : 1}
                autoComplete={
                  index === 0
                    ? 'one-time-code'
                    : 'off'
                }
                value={digit}
                aria-label={`Digit ${index + 1} of 6`}
                aria-invalid={Boolean(error)}
                aria-describedby={
                  error ? 'otp-error' : undefined
                }
                onChange={(event) =>
                  handleChange(
                    index,
                    event.target.value
                  )
                }
                onKeyDown={(event) =>
                  handleKeyDown(event, index)
                }
                onPaste={handlePaste}
                onFocus={(event) =>
                  event.target.select()
                }
                className={`
                  h-13 min-w-0 w-full
                  rounded-xl border-2
                  text-center text-xl
                  font-bold tabular-nums
                  text-foreground
                  outline-none
                  sm:h-16 sm:rounded-2xl
                  sm:text-2xl
                  focus:border-primary
                  focus:ring-4
                  focus:ring-primary/15
                  ${
                    error
                      ? 'border-destructive bg-card'
                      : digit
                        ? 'border-primary bg-accent/50'
                        : 'border-input bg-card'
                  }
                `}
              />

            ))}

          </div>

          {/* Error message */}

          {error && (

            <p
              id="otp-error"
              role="alert"
              className="
                mt-3 flex items-start gap-2
                text-sm text-destructive
              "
            >

              <CircleAlert
                size={16}
                aria-hidden="true"
                className="mt-0.5 shrink-0"
              />

              {error}

            </p>

          )}

        </fieldset>

        {/* Verify button */}

        <button
          type="submit"
          className="
            group mt-7 inline-flex
            h-14 w-full items-center
            justify-center gap-3
            rounded-2xl
            bg-primary px-6
            text-base font-bold
            text-primary-foreground
            shadow-lg shadow-teal-700/15
            hover:bg-primary/90
            motion-safe:transition-transform
            motion-safe:duration-200
            motion-safe:active:scale-[0.98]
          "
        >

          {isPasswordReset ? 'Verify code' : 'Verify email'}

          <ArrowRight
            size={20}
            aria-hidden="true"
            className="
              motion-safe:transition-transform
              motion-safe:duration-200
              motion-safe:group-hover:translate-x-1
            "
          />

        </button>

      </form>

      {/* Status notification */}

      {notice && (

        <div
          role="status"
          className="
            mt-5 flex items-start gap-3
            rounded-2xl border
            border-blue-200 bg-blue-50
            p-4 text-sm leading-6
            text-blue-900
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

      {/* Resend code */}

      <div
        className="
          mt-7 flex flex-col
          items-center gap-3
          text-center
        "
      >

        <p className="text-sm text-muted-foreground">
          Didn't receive the code?
        </p>

        {countdown > 0 ? (

          <div
            className="
              inline-flex min-h-11
              items-center gap-2
              rounded-full bg-muted
              px-5 py-2
              text-sm font-semibold
              text-muted-foreground
            "
          >

            <Clock3 size={16} aria-hidden="true" />

            Resend in

            <span
              className="
                font-bold tabular-nums
                text-primary
              "
            >
              {Math.floor(countdown / 60)
                .toString()
                .padStart(2, '0')}
              :
              {(countdown % 60)
                .toString()
                .padStart(2, '0')}
            </span>

          </div>

        ) : (

          <button
            type="button"
            onClick={handleResend}
            className="
              inline-flex min-h-11
              items-center gap-2
              rounded-xl px-4
              text-sm font-bold
              text-primary
              hover:bg-accent
            "
          >

            <RefreshCw
              size={16}
              aria-hidden="true"
            />

            Resend code

          </button>

        )}

      </div>

      {/* Security reminder */}

      <div
        className="
          mt-8 flex items-start gap-3
          rounded-2xl border border-border
          bg-card p-4 shadow-soft
        "
      >

        <ShieldCheck
          size={20}
          aria-hidden="true"
          className="mt-0.5 shrink-0 text-primary"
        />

        <div>

          <p className="text-sm font-semibold">
            Keep your code private
          </p>

          <p
            className="
              mt-1 text-xs leading-5
              text-muted-foreground
            "
          >
            Never share your verification code
            with anyone.
          </p>

        </div>

      </div>

      {/* Back to login */}

      <div className="mt-7 text-center">

        <Link
          to="/login"
          className="
            inline-flex min-h-11
            items-center gap-2
            rounded-lg text-sm
            font-semibold
            text-muted-foreground
            hover:text-primary
          "
        >

          <ArrowLeft
            size={17}
            aria-hidden="true"
          />

          Back to sign in

        </Link>

      </div>

    </div>
  )
}
