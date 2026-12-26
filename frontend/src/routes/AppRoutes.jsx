import { lazy, Suspense } from 'react'
import { Routes, Route } from 'react-router'

import PublicLayout from '@/layouts/PublicLayout'
import Home from '@/Home'

import PageLoader from '@/components/shared/PageLoader'

// Authentication layout

const AuthLayout = lazy(() =>
  import('@/layouts/AuthLayout')
)

// Authentication pages

const Login = lazy(() =>
  import('@/pages/auth/Login')
)

const Register = lazy(() =>
  import('@/pages/auth/Register')
)

const VerifyEmail = lazy(() =>
  import('@/pages/auth/VerifyEmail')
)

const ForgotPassword = lazy(() =>
  import('@/pages/auth/ForgotPassword')
)

// Error pages

const NotFound = lazy(() =>
  import('@/pages/errors/NotFound')
)

export default function AppRoutes() {
  return (
    <Routes>

      {/* Public pages */}

      <Route element={<PublicLayout />}>

        <Route
          index
          element={<Home />}
        />

      </Route>

      {/* Authentication pages */}

      <Route
        element={
          <Suspense fallback={<PageLoader />}>
            <AuthLayout />
          </Suspense>
        }
      >

        <Route
          path="/login"
          element={<Login />}
        />

        <Route
          path="/register"
          element={<Register />}
        />

        <Route
          path="/verify-email"
          element={<VerifyEmail />}
        />

        <Route
          path="/forgot-password"
          element={<ForgotPassword />}
        />

      </Route>

      {/* Error page */}

      <Route
        path="*"
        element={
          <Suspense fallback={<PageLoader />}>
            <NotFound />
          </Suspense>
        }
      />

    </Routes>
  )
}