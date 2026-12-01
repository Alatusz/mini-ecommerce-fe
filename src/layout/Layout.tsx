import { Outlet } from "react-router-dom"
import Navbar from "./Navbar"
import Footer from "./Footer"

function MainLayout() {
  return (
    <div className="flex min-h-screen flex-col bg-background text-foreground">
      {/* NAV */}
      <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur">
        <Navbar />
      </header>
      {/* BODY */}
      <main className="container mx-auto flex-1 px-4 py-6">
        <Outlet />
      </main>
      {/* FOOTER */}
      <Footer />
    </div>
  )
}

export default MainLayout
