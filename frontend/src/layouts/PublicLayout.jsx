import { Outlet } from 'react-router'

import Navbar from '@/components/layout/Navbar'

function PublicLayout() {
  return (
    <div className="flex min-h-screen flex-col bg-background text-foreground transition-colors duration-300">

      {/* Shared Navigation */}

      <Navbar />

      {/* Current Page */}

      <div className="flex-1">
        <Outlet />
      </div>

      {/* Shared footer will be added later */}

    </div>
  )
}

export default PublicLayout