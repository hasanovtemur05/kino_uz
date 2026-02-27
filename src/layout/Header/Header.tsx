'use client'

import { useState, useEffect } from "react"
import { useTheme } from "@/src/providers/CustomTheme"
import {
  MdDarkMode, MdLightMode,
  MdLocalMovies,
  MdFavorite, MdSettings,
  MdLogout, MdPeople,
} from "react-icons/md"
import { HiMenuAlt3 } from "react-icons/hi"
import { IoClose } from "react-icons/io5"
import { AiFillHome } from "react-icons/ai"
import { BsCompass, BsClock, BsCollectionPlay } from "react-icons/bs"
import { FaUserFriends } from "react-icons/fa"
import Link from "next/link"
import MovieSearch from "@/src/ui/SearchInput"

// ============ MENU DATA ============
const menuSections = [
  {
    title: "MENU",
    items: [
      { label: "Home",        href: "/",          icon: <AiFillHome /> },
      { label: "Community",   href: "/community", icon: <MdPeople /> },
      { label: "Discovery",   href: "/discovery", icon: <BsCompass /> },
      { label: "Coming soon", href: "/coming",    icon: <BsClock /> },
    ],
  },
  {
    title: "SOCIAL",
    items: [
      { label: "Friends", href: "/friends", icon: <FaUserFriends /> },
      { label: "Parties",  href: "/parties", icon: <BsCollectionPlay /> },
      { label: "Media",    href: "/media",   icon: <MdLocalMovies /> },
    ],
  },
  {
    title: "GENERAL",
    items: [
      { label: "Setting", href: "/settings", icon: <MdSettings /> },
      { label: "Log Out", href: "/logout",   icon: <MdLogout /> },
    ],
  },
]

const fakeMovies = [
  "Avatar",
  "Avengers",
  "Batman",
  "Superman",
  "Interstellar",
  "Inception",
  "Joker",
]

const NAV_ITEMS = menuSections.flatMap(s => s.items).slice(0, 4)

// ============ HEADER ============
export default function Header() {
  const { theme, toggleTheme } = useTheme()
  const [isOpen, setIsOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [results, setResults] = useState<string[]>([])

  // Lock body scroll when sidebar open
  useEffect(() => {
    document.body.style.overflow = isOpen ? "hidden" : ""
    return () => { document.body.style.overflow = "" }
  }, [isOpen])

  // Shadow on scroll
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8)
    window.addEventListener("scroll", onScroll, { passive: true })
    return () => window.removeEventListener("scroll", onScroll)
  }, [])

  // Close sidebar on ESC
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setIsOpen(false)
    document.addEventListener("keydown", onKey)
    return () => document.removeEventListener("keydown", onKey)
  }, [])

  const handleSearch = (text: string) => {
  if (!text.trim()) {
    setResults([])
    return
  }

  const filtered = fakeMovies.filter(movie =>
    movie.toLowerCase().includes(text.toLowerCase())
  )

  setResults(filtered)
}

  return (
    <>
      {/* ───────────── TOP NAVBAR ───────────── */}
      <header
        className="fixed top-0 inset-x-0 z-30 flex items-center justify-between"
        style={{
          margin: "0 auto",
          height: "clamp(56px, 7vh, 72px)",
          padding: "0 clamp(16px, 4vw, 48px)",
          backgroundColor: "hsl(var(--card))",
          borderBottom: "1px solid hsl(var(--border))",
          transition: "box-shadow 0.3s ease, background-color 0.4s ease",
          boxShadow: scrolled ? "0 4px 24px rgba(0,0,0,0.12)" : "0 1px 6px rgba(0,0,0,0.06)",
        }}
      >
        {/* Logo */}
        <Link
          href="/"
          className="flex items-center gap-2 flex-shrink-0 select-none"
          style={{ textDecoration: "none" }}
        >
          <span style={{ fontSize: "clamp(20px, 2.5vw, 28px)" }}>🎬</span>
          <span
            className="font-black tracking-tight text-[#EE1B1E] whitespace-nowrap"
            style={{ fontSize: "clamp(16px, 2vw, 22px)" }}
          >
            KinoBank
          </span>
        </Link>

        {/* Desktop Navigation — only md+ */}
        <nav
          className="hidden md:flex items-center"
          style={{ gap: "clamp(20px, 3vw, 40px)", marginLeft: "clamp(24px, 4vw, 56px)" }}
        >
          {NAV_ITEMS.map((item) => (
            <NavLink key={item.label} href={item.href} icon={item.icon}>
              {item.label}
            </NavLink>
          ))}
        </nav>

        {/* Spacer */}
        <div className="flex-1" />

        {/* Search — visible on all sizes, shrinks gracefully */}
        <div className="flex-shrink min-w-0 mx-3 md:mx-4" style={{ maxWidth: "clamp(140px, 30vw, 320px)", width: "100%" }}>
          <MovieSearch onSearch={handleSearch}  />
        </div>

        {/* Right controls */}
        <div className="flex items-center gap-2 flex-shrink-0">
          {/* Desktop theme toggle */}
          <button
            onClick={toggleTheme}
            aria-label="Toggle theme"
            className="hidden md:flex items-center justify-center rounded-xl transition-all duration-200"
            style={{
              width: 40,
              height: 40,
              backgroundColor: "hsl(var(--secondary))",
              color: "#EE1B1E",
              fontSize: 20,
            }}
            onMouseEnter={e => {
              (e.currentTarget as HTMLElement).style.backgroundColor = "rgba(238,27,30,0.15)"
              ;(e.currentTarget as HTMLElement).style.transform = "scale(1.08)"
            }}
            onMouseLeave={e => {
              (e.currentTarget as HTMLElement).style.backgroundColor = "hsl(var(--secondary))"
              ;(e.currentTarget as HTMLElement).style.transform = "scale(1)"
            }}
          >
            {theme === "light" ? <MdLightMode /> : <MdDarkMode />}
          </button>

          {/* Mobile hamburger — only below md */}
          <button
            onClick={() => setIsOpen(true)}
            aria-label="Open menu"
            className="md:hidden flex items-center justify-center rounded-xl transition-all duration-200"
            style={{
              width: 40,
              height: 40,
              color: "#EE1B1E",
              backgroundColor: "rgba(238,27,30,0.08)",
            }}
            onMouseEnter={e => {
              (e.currentTarget as HTMLElement).style.backgroundColor = "rgba(238,27,30,0.18)"
            }}
            onMouseLeave={e => {
              (e.currentTarget as HTMLElement).style.backgroundColor = "rgba(238,27,30,0.08)"
            }}
          >
            <HiMenuAlt3 style={{ fontSize: 22 }} />
          </button>
        </div>
      </header>

      {/* ───────────── BACKDROP ───────────── */}
      <div
        onClick={() => setIsOpen(false)}
        aria-hidden="true"
        style={{
          position: "fixed",
          inset: 0,
          zIndex: 40,
          backgroundColor: "rgba(0,0,0,0.6)",
          backdropFilter: "blur(6px)",
          WebkitBackdropFilter: "blur(6px)",
          opacity: isOpen ? 1 : 0,
          pointerEvents: isOpen ? "auto" : "none",
          transition: "opacity 0.45s ease",
        }}
      />

      {/* ───────────── SIDEBAR ───────────── */}
      <aside
        style={{
          position: "fixed",
          top: 0,
          left: 0,
          zIndex: 50,
          height: "100dvh",          /* dynamic viewport height — safe on mobile */
          width: "min(85vw, 280px)",
          display: "flex",
          flexDirection: "column",
          backgroundColor: "hsl(var(--card))",
          borderRight: "1px solid hsl(var(--border))",
          boxShadow: isOpen ? "12px 0 48px rgba(0,0,0,0.28)" : "none",
          transform: isOpen ? "translateX(0)" : "translateX(-100%)",
          transition: isOpen
            ? "transform 0.55s cubic-bezier(0.16, 1, 0.3, 1), box-shadow 0.55s ease"
            : "transform 0.38s cubic-bezier(0.4, 0, 1, 1), box-shadow 0.38s ease",
          willChange: "transform",
        }}
      >
        {/* Sidebar header */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            padding: "0 16px",
            height: "clamp(56px, 7vh, 72px)",
            borderBottom: "1px solid hsl(var(--border))",
            flexShrink: 0,
          }}
        >
          <Link
            href="/"
            onClick={() => setIsOpen(false)}
            style={{ display: "flex", alignItems: "center", gap: 8, textDecoration: "none" }}
          >
            <span style={{ fontSize: 20 }}>🎬</span>
            <span className="font-black text-[#EE1B1E] tracking-tight" style={{ fontSize: 17 }}>KinoBank</span>
          </Link>
          <button
            onClick={() => setIsOpen(false)}
            aria-label="Close menu"
            style={{
              width: 36,
              height: 36,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              borderRadius: 10,
              color: "hsl(var(--foreground))",
              background: "transparent",
              border: "none",
              cursor: "pointer",
              transition: "background 0.2s",
            }}
            onMouseEnter={e => {
              (e.currentTarget as HTMLElement).style.backgroundColor = "hsl(var(--secondary))"
            }}
            onMouseLeave={e => {
              (e.currentTarget as HTMLElement).style.backgroundColor = "transparent"
            }}
          >
            <IoClose style={{ fontSize: 22 }} />
          </button>
        </div>

        {/* Menu sections */}
        <nav
          style={{
            flex: 1,
            overflowY: "auto",
            overflowX: "hidden",
            padding: "12px 8px",
            display: "flex",
            flexDirection: "column",
            gap: 20,
            /* custom scrollbar */
            scrollbarWidth: "thin",
          }}
        >
          {menuSections.map((section, sIdx) => (
            <div key={section.title}>
              {/* Section label */}
              <p
                style={{
                  fontSize: 10,
                  fontWeight: 700,
                  letterSpacing: "0.12em",
                  color: "hsl(var(--muted-foreground))",
                  paddingLeft: 10,
                  marginBottom: 4,
                }}
              >
                {section.title}
              </p>

              <div style={{ display: "flex", flexDirection: "column", gap: 2 }}>
                {section.items.map((item, iIdx) => {
                  const delay = sIdx * 70 + iIdx * 55 + 100
                  return (
                    <Link
                      key={item.label}
                      href={item.href}
                      onClick={() => setIsOpen(false)}
                      style={{
                        display: "flex",
                        alignItems: "center",
                        gap: 12,
                        padding: "10px 12px",
                        borderRadius: 12,
                        fontSize: 14,
                        fontWeight: 500,
                        color: "hsl(var(--foreground))",
                        textDecoration: "none",
                        opacity: isOpen ? 1 : 0,
                        transform: isOpen ? "translateX(0)" : "translateX(-18px)",
                        transition: isOpen
                          ? `opacity 0.38s ease ${delay}ms, transform 0.38s cubic-bezier(0.16,1,0.3,1) ${delay}ms, background-color 0.15s, color 0.15s`
                          : "opacity 0.12s ease, transform 0.12s ease, background-color 0.15s, color 0.15s",
                      }}
                      onMouseEnter={e => {
                        const el = e.currentTarget as HTMLElement
                        el.style.backgroundColor = "rgba(238,27,30,0.1)"
                        el.style.color = "#EE1B1E"
                      }}
                      onMouseLeave={e => {
                        const el = e.currentTarget as HTMLElement
                        el.style.backgroundColor = "transparent"
                        el.style.color = "hsl(var(--foreground))"
                      }}
                    >
                      <span style={{ color: "#EE1B1E", fontSize: 17, flexShrink: 0, lineHeight: 1 }}>
                        {item.icon}
                      </span>
                      <span style={{ overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>
                        {item.label}
                      </span>
                    </Link>
                  )
                })}
              </div>
            </div>
          ))}
        </nav>

        {/* Theme toggle — bottom */}
        <div
          style={{
            padding: "12px 8px",
            borderTop: "1px solid hsl(var(--border))",
            flexShrink: 0,
            opacity: isOpen ? 1 : 0,
            transform: isOpen ? "translateY(0)" : "translateY(10px)",
            transition: isOpen
              ? "opacity 0.4s ease 580ms, transform 0.4s ease 580ms"
              : "opacity 0.12s ease, transform 0.12s ease",
          }}
        >
          <button
            onClick={toggleTheme}
            style={{
              display: "flex",
              alignItems: "center",
              gap: 12,
              width: "100%",
              padding: "10px 12px",
              borderRadius: 12,
              fontSize: 14,
              fontWeight: 500,
              color: "hsl(var(--foreground))",
              background: "transparent",
              border: "none",
              cursor: "pointer",
              transition: "background-color 0.2s",
              textAlign: "left",
            }}
            onMouseEnter={e => {
              (e.currentTarget as HTMLElement).style.backgroundColor = "hsl(var(--secondary))"
            }}
            onMouseLeave={e => {
              (e.currentTarget as HTMLElement).style.backgroundColor = "transparent"
            }}
          >
            {theme === "light"
              ? <><MdLightMode style={{ color: "#EE1B1E", fontSize: 18, flexShrink: 0 }} /><span>Light mode</span></>
              : <><MdDarkMode  style={{ color: "#EE1B1E", fontSize: 18, flexShrink: 0 }} /><span>Dark mode</span></>
            }
          </button>
        </div>
      </aside>

      {/* ─── Spacer so page content doesn't hide under header ─── */}
      <div style={{ height: "clamp(56px, 7vh, 72px)" }} aria-hidden="true" />
    </>
  )
}

// ─── Reusable desktop nav link ───
function NavLink({
  href,
  icon,
  children,
}: {
  href: string
  icon: React.ReactNode
  children: React.ReactNode
}) {
  return (
    <Link
      href={href}
      style={{
        display: "flex",
        alignItems: "center",
        gap: 6,
        fontSize: "clamp(13px, 1.1vw, 15px)",
        fontWeight: 500,
        color: "hsl(var(--foreground))",
        textDecoration: "none",
        whiteSpace: "nowrap",
        transition: "color 0.2s",
        padding: "4px 2px",
      }}
      onMouseEnter={e => {
        (e.currentTarget as HTMLElement).style.color = "#EE1B1E"
      }}
      onMouseLeave={e => {
        (e.currentTarget as HTMLElement).style.color = "hsl(var(--foreground))"
      }}
    >
      <span style={{ color: "#EE1B1E", fontSize: "clamp(14px, 1.2vw, 16px)", lineHeight: 1 }}>{icon}</span>
      {children}
    </Link>
  )
}