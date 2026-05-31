'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { Button } from '@/components/ui/button'
import { User, LogOut, Menu, X } from 'lucide-react'

// Interface for user data stored in localStorage
interface UserData {
  name: string
  email: string
  isLoggedIn: boolean
}

export function Navigation() {
  const router = useRouter()
  const [user, setUser] = useState<UserData | null>(null)
  const [isMounted, setIsMounted] = useState(false)
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  // Check if user is logged in on mount
  useEffect(() => {
    setIsMounted(true)
    const stored = localStorage.getItem('cowork_user')
    if (stored) {
      try {
        const userData = JSON.parse(stored)
        if (userData.isLoggedIn) {
          setUser(userData)
        }
      } catch {
        // Invalid data, ignore
      }
    }
  }, [])

  // Listen for storage changes (e.g., login/logout from other tabs)
  useEffect(() => {
    const handleStorageChange = () => {
      const stored = localStorage.getItem('cowork_user')
      if (stored) {
        try {
          const userData = JSON.parse(stored)
          if (userData.isLoggedIn) {
            setUser(userData)
          } else {
            setUser(null)
          }
        } catch {
          setUser(null)
        }
      } else {
        setUser(null)
      }
    }

    window.addEventListener('storage', handleStorageChange)
    return () => window.removeEventListener('storage', handleStorageChange)
  }, [])

  // Handle logout
  const handleLogout = () => {
    localStorage.removeItem('cowork_user')
    setUser(null)
    router.push('/')
  }

  // Get user initials for avatar
  const getInitials = (name: string) => {
    return name
      .split(' ')
      .map(word => word[0])
      .join('')
      .toUpperCase()
      .slice(0, 2)
  }

  return (
    <nav className="sticky top-0 z-50 w-full bg-background/95 backdrop-blur border-b border-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <Link href="/" className="font-bold text-2xl text-primary">
            Cowork
          </Link>

          {/* Navigation Links - Desktop */}
          <div className="hidden md:flex gap-8">
            <Link href="/" className="text-foreground hover:text-primary transition-colors">
              Home
            </Link>
            <Link href="/services" className="text-foreground hover:text-primary transition-colors">
              Services
            </Link>
            <Link href="/amenities" className="text-foreground hover:text-primary transition-colors">
              Amenities
            </Link>
            <Link href="/locations" className="text-foreground hover:text-primary transition-colors">
              Locations
            </Link>
            <Link href="/about" className="text-foreground hover:text-primary transition-colors">
              About
            </Link>
            <Link href="/contact" className="text-foreground hover:text-primary transition-colors">
              Contact
            </Link>
          </div>

          {/* Auth Buttons - Desktop */}
          <div className="hidden md:flex gap-3 items-center">
            {isMounted && user ? (
              /* Logged in state - show user info and logout */
              <div className="flex items-center gap-3">
                {/* User avatar with initials */}
                <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-primary/10 border border-primary/20">
                  <div className="w-7 h-7 rounded-full bg-primary text-primary-foreground flex items-center justify-center text-xs font-bold">
                    {getInitials(user.name)}
                  </div>
                  <span className="text-sm font-medium text-foreground max-w-[120px] truncate">
                    {user.name}
                  </span>
                </div>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={handleLogout}
                  className="text-muted-foreground hover:text-destructive cursor-pointer"
                >
                  <LogOut className="w-4 h-4" />
                  Logout
                </Button>
              </div>
            ) : isMounted ? (
              /* Logged out state - show login/signup buttons */
              <>
                <Link href="/login">
                  <Button variant="outline" className="cursor-pointer">
                    <User className="w-4 h-4" />
                    Login
                  </Button>
                </Link>
                <Link href="/signup">
                  <Button className="bg-accent hover:bg-accent/90 text-accent-foreground cursor-pointer">
                    Sign Up
                  </Button>
                </Link>
              </>
            ) : (
              /* Placeholder while loading to prevent layout shift */
              <div className="w-[180px]" />
            )}
          </div>

          {/* Mobile Menu Button */}
          <Button
            variant="ghost"
            className="md:hidden cursor-pointer"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </Button>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className="md:hidden border-t border-border py-4 space-y-3 animate-in slide-in-from-top-2">
            <Link href="/" className="block px-3 py-2 text-foreground hover:text-primary hover:bg-primary/5 rounded-lg transition-colors" onClick={() => setMobileMenuOpen(false)}>
              Home
            </Link>
            <Link href="/services" className="block px-3 py-2 text-foreground hover:text-primary hover:bg-primary/5 rounded-lg transition-colors" onClick={() => setMobileMenuOpen(false)}>
              Services
            </Link>
            <Link href="/amenities" className="block px-3 py-2 text-foreground hover:text-primary hover:bg-primary/5 rounded-lg transition-colors" onClick={() => setMobileMenuOpen(false)}>
              Amenities
            </Link>
            <Link href="/locations" className="block px-3 py-2 text-foreground hover:text-primary hover:bg-primary/5 rounded-lg transition-colors" onClick={() => setMobileMenuOpen(false)}>
              Locations
            </Link>
            <Link href="/about" className="block px-3 py-2 text-foreground hover:text-primary hover:bg-primary/5 rounded-lg transition-colors" onClick={() => setMobileMenuOpen(false)}>
              About
            </Link>
            <Link href="/contact" className="block px-3 py-2 text-foreground hover:text-primary hover:bg-primary/5 rounded-lg transition-colors" onClick={() => setMobileMenuOpen(false)}>
              Contact
            </Link>

            {/* Mobile Auth Buttons */}
            <div className="border-t border-border pt-3 space-y-2">
              {isMounted && user ? (
                <>
                  <div className="flex items-center gap-2 px-3 py-2">
                    <div className="w-8 h-8 rounded-full bg-primary text-primary-foreground flex items-center justify-center text-xs font-bold">
                      {getInitials(user.name)}
                    </div>
                    <div>
                      <p className="text-sm font-medium text-foreground">{user.name}</p>
                      <p className="text-xs text-muted-foreground">{user.email}</p>
                    </div>
                  </div>
                  <Button
                    variant="outline"
                    className="w-full cursor-pointer"
                    onClick={() => {
                      handleLogout()
                      setMobileMenuOpen(false)
                    }}
                  >
                    <LogOut className="w-4 h-4" />
                    Logout
                  </Button>
                </>
              ) : isMounted ? (
                <>
                  <Link href="/login" onClick={() => setMobileMenuOpen(false)}>
                    <Button variant="outline" className="w-full cursor-pointer">
                      <User className="w-4 h-4" />
                      Login
                    </Button>
                  </Link>
                  <Link href="/signup" onClick={() => setMobileMenuOpen(false)}>
                    <Button className="w-full bg-accent hover:bg-accent/90 text-accent-foreground cursor-pointer mt-2">
                      Sign Up
                    </Button>
                  </Link>
                </>
              ) : null}
            </div>
          </div>
        )}
      </div>
    </nav>
  )
}
