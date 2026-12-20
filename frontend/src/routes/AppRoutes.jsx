import { lazy, Suspense } from 'react'
import { Routes, Route } from 'react-router'

import PublicLayout from '@/layouts/PublicLayout'
import Home from '@/Home'

import PageLoader from '@/components/shared/PageLoader'

// Lazy-loaded pages

const NotFound = lazy(() =>
  import('@/pages/errors/NotFound')
)

export default function AppRoutes() {
  return (
    <Routes>

      {/* Public Pages */}

      <Route element={<PublicLayout />}>

        <Route
          index
          element={<Home />}
        />

      </Route>

      {/* 404 Error Page */}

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