import { Routes, Route, Navigate } from "react-router-dom"
import Layout from "@/components/Layout"
import Home from "@/pages/Home"
import Services from "@/pages/Services"
import ServicePage from "@/pages/ServicePage"
import Walls from "@/pages/Walls"
import FinanceWall from "@/pages/FinanceWall"
import WallPage from "@/pages/WallPage"
import About from "@/pages/About"
import Contact from "@/pages/Contact"
import Sekora from "@/pages/Sekora"
import { LIVE_WALLS } from "@/data/walls"

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<Home />} />
        <Route path="services" element={<Services />} />
        <Route path="services/:slug" element={<ServicePage />} />
        <Route path="walls" element={<Walls />} />
        <Route path="walls/finance" element={<FinanceWall />} />
        {LIVE_WALLS.filter((w) => w.page).map((w) => (
          <Route key={w.slug} path={`walls/${w.slug}`} element={<WallPage slug={w.slug} />} />
        ))}
        {/* Walls that are not open yet (and old links to them) go to the Walls page */}
        <Route path="walls/*" element={<Navigate to="/walls" replace />} />
        <Route path="sekora" element={<Sekora />} />
        <Route path="about" element={<About />} />
        <Route path="contact" element={<Contact />} />
        {/* Anything unknown (including the retired /work) lands on Home */}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Route>
    </Routes>
  )
}
