// The frame shared by all public pages: one header and one footer.
import { Suspense } from 'react'
import { Outlet } from 'react-router-dom'
import Header from '../components/Header.jsx'
import Footer from '../components/Footer.jsx'

export default function SiteLayout() {
  return (
    // overflow-x-clip: decorative blurred lights may be wider than the screen
    <div className="min-h-screen overflow-x-clip">
      <Header />
      <Suspense fallback={<div className="min-h-screen" />}>
        <Outlet />
      </Suspense>
      <Footer />
    </div>
  )
}
