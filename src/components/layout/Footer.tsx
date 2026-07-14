import Link from "next/link";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faHeart,
  faEnvelope,
  faPhone,
  faLocationDot,
} from "@fortawesome/free-solid-svg-icons";
import {
  faInstagram,
  faPinterest,
  faFacebook,
} from "@fortawesome/free-brands-svg-icons";

export function Footer() {
  return (
    <footer className="bg-muted/80 border-t border-border">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {/* Brand */}
          <div className="space-y-3">
            <div className="flex items-center gap-2">
              <FontAwesomeIcon icon={faHeart} className="size-5 text-primary" />
              <span className="font-serif text-lg font-bold text-foreground">
                EverAfter
              </span>
            </div>
            <p className="text-sm text-muted-foreground">
              Crafting timeless weddings &amp; unforgettable events with love, elegance, and meticulous attention to detail.
            </p>
            <div className="flex gap-3">
              <a href="#" className="text-muted-foreground hover:text-primary transition-colors">
                <FontAwesomeIcon icon={faInstagram} className="size-4" />
              </a>
              <a href="#" className="text-muted-foreground hover:text-primary transition-colors">
                <FontAwesomeIcon icon={faPinterest} className="size-4" />
              </a>
              <a href="#" className="text-muted-foreground hover:text-primary transition-colors">
                <FontAwesomeIcon icon={faFacebook} className="size-4" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-semibold text-sm mb-3">Quick Links</h4>
            <nav className="flex flex-col gap-2 text-sm text-muted-foreground">
              <Link href="/services" className="hover:text-primary transition-colors">Services</Link>
              <Link href="/about" className="hover:text-primary transition-colors">About Us</Link>
              <Link href="/projects" className="hover:text-primary transition-colors">Portfolio</Link>
              <Link href="/pricing" className="hover:text-primary transition-colors">Pricing</Link>
              <Link href="/faq" className="hover:text-primary transition-colors">FAQ</Link>
            </nav>
          </div>

          {/* Services */}
          <div>
            <h4 className="font-semibold text-sm mb-3">Our Services</h4>
            <nav className="flex flex-col gap-2 text-sm text-muted-foreground">
              <Link href="/services/full-wedding-planning" className="hover:text-primary transition-colors">Full Wedding Planning</Link>
              <Link href="/services/day-of-coordination" className="hover:text-primary transition-colors">Day-of Coordination</Link>
              <Link href="/services/corporate-events" className="hover:text-primary transition-colors">Corporate Events</Link>
              <Link href="/services/social-gatherings" className="hover:text-primary transition-colors">Social Gatherings</Link>
            </nav>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-semibold text-sm mb-3">Contact</h4>
            <div className="flex flex-col gap-2 text-sm text-muted-foreground">
              <span className="flex items-center gap-2">
                <FontAwesomeIcon icon={faPhone} className="size-3 text-primary" />
                (555) 234-5678
              </span>
              <span className="flex items-center gap-2">
                <FontAwesomeIcon icon={faEnvelope} className="size-3 text-primary" />
                hello@everafterevents.com
              </span>
              <span className="flex items-center gap-2">
                <FontAwesomeIcon icon={faLocationDot} className="size-3 text-primary" />
                San Francisco, CA
              </span>
            </div>
          </div>
        </div>

        <div className="mt-10 pt-6 border-t border-border text-center text-xs text-muted-foreground">
          &copy; {new Date().getFullYear()} EverAfter Weddings &amp; Events. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
