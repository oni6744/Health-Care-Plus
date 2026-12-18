import { Routes, Route } from 'react-router'

import PublicLayout from '@/layouts/PublicLayout'
import Home from '@/Home'
import NotFound from '@/pages/errors/NotFound'

function AppRoutes() {
  return (
    <Routes>

      {/* Public Pages */}
      <Route element={<PublicLayout />}>
        <Route index element={<Home />} />
      </Route>

      {/* 404 Error Page */}
      <Route path="*" element={<NotFound />} />

    </Routes>
  )
}

export default AppRoutes
