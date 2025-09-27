import Link from "next/link"
import { Waves, Mail, Phone, MapPin } from "lucide-react"

export function Footer() {
  return (
    <footer className="bg-muted/50 border-t">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Organization Info */}
          <div className="space-y-4">
            <div className="flex items-center space-x-2">
              <Waves className="h-6 w-6 text-primary" />
              <span className="font-bold text-lg">CMLRE</span>
            </div>
            <p className="text-sm text-muted-foreground">
              Centre for Marine Living Resources and Ecology - Advancing marine science and conservation through
              research and innovation.
            </p>
          </div>

          {/* Quick Links */}
          <div className="space-y-4">
            <h3 className="font-semibold text-foreground">Quick Links</h3>
            <div className="space-y-2">
              <Link
                href="/analysis"
                className="block text-sm text-muted-foreground hover:text-primary transition-colors"
              >
                Data Analysis
              </Link>
              <Link href="/market" className="block text-sm text-muted-foreground hover:text-primary transition-colors">
                Market Intelligence
              </Link>
              <Link
                href="/mapping"
                className="block text-sm text-muted-foreground hover:text-primary transition-colors"
              >
                Ocean Mapping
              </Link>
            </div>
          </div>

          {/* Resources */}
          <div className="space-y-4">
            <h3 className="font-semibold text-foreground">Resources</h3>
            <div className="space-y-2">
              <Link href="#" className="block text-sm text-muted-foreground hover:text-primary transition-colors">
                Research Publications
              </Link>
              <Link href="#" className="block text-sm text-muted-foreground hover:text-primary transition-colors">
                Data Portal
              </Link>
              <Link href="#" className="block text-sm text-muted-foreground hover:text-primary transition-colors">
                API Documentation
              </Link>
            </div>
          </div>

          {/* Contact */}
          <div className="space-y-4">
            <h3 className="font-semibold text-foreground">Contact</h3>
            <div className="space-y-2">
              <div className="flex items-center space-x-2 text-sm text-muted-foreground">
                <Mail className="h-4 w-4" />
                <span>kkotra@gitam.in</span>
              </div>
              <div className="flex items-center space-x-2 text-sm text-muted-foreground">
                <Phone className="h-4 w-4" />
                <span>8688574963</span>
              </div>
              <div className="flex items-center space-x-2 text-sm text-muted-foreground">
                <MapPin className="h-4 w-4" />
                <span>Hyderabad, India</span>
              </div>
            </div>
          </div>
        </div>

        <div className="border-t mt-8 pt-8 text-center">
          <p className="text-sm text-muted-foreground">
            © 2024 Centre for Marine Living Resources and Ecology. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  )
}
