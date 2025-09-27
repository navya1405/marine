"use client"

import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Waves, User, Menu } from "lucide-react"
import { useState } from "react"

export function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container mx-auto px-4">
        <div className="flex h-16 items-center justify-between">
          {/* Logo and Title */}
          <Link href="/" className="flex items-center space-x-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary text-primary-foreground">
              <Waves className="h-6 w-6" />
            </div>
            <div className="hidden md:block">
              <h1 className="text-lg font-bold text-foreground">CMLRE</h1>
              <p className="text-xs text-muted-foreground">Centre for Marine Living Resources and Ecology</p>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-6">
            <Link href="/" className="text-sm font-medium text-foreground hover:text-primary transition-colors">
              Home
            </Link>
            <Link href="/analysis" className="text-sm font-medium text-foreground hover:text-primary transition-colors">
              Analysis
            </Link>
            <Link href="/market" className="text-sm font-medium text-foreground hover:text-primary transition-colors">
              Market
            </Link>
            <Link href="/mapping" className="text-sm font-medium text-foreground hover:text-primary transition-colors">
              Mapping
            </Link>
          </nav>

          {/* Login Button */}
          <div className="flex items-center space-x-4">
            <Link href="/login">
              <Button variant="outline" size="sm" className="hidden md:flex items-center space-x-2 bg-transparent">
                <User className="h-4 w-4" />
                <span>Login</span>
              </Button>
            </Link>

            {/* Mobile Menu Button */}
            <Button variant="ghost" size="sm" className="md:hidden" onClick={() => setIsMenuOpen(!isMenuOpen)}>
              <Menu className="h-5 w-5" />
            </Button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <div className="md:hidden border-t py-4">
            <nav className="flex flex-col space-y-3">
              <Link href="/" className="text-sm font-medium text-foreground hover:text-primary transition-colors">
                Home
              </Link>
              <Link
                href="/analysis"
                className="text-sm font-medium text-foreground hover:text-primary transition-colors"
              >
                Analysis
              </Link>
              <Link href="/market" className="text-sm font-medium text-foreground hover:text-primary transition-colors">
                Market
              </Link>
              <Link
                href="/mapping"
                className="text-sm font-medium text-foreground hover:text-primary transition-colors"
              >
                Mapping
              </Link>
              <Link href="/login" className="text-sm font-medium text-foreground hover:text-primary transition-colors">
                Login
              </Link>
            </nav>
          </div>
        )}
      </div>
    </header>
  )
}
