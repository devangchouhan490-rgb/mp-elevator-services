import { Button } from "@/components/ui/button";
import { Link, useNavigate, useRouterState } from "@tanstack/react-router";
import { Menu, Phone, X } from "lucide-react";
import { useState } from "react";

const NAV_LINKS = [
  { label: "Services", href: "#services" },
  { label: "Why Us", href: "#why-us" },
  { label: "Coverage", href: "#coverage" },
  { label: "Contact", href: "#contact" },
];

function scrollToSection(id: string) {
  document
    .getElementById(id.replace("#", ""))
    ?.scrollIntoView({ behavior: "smooth" });
}

export function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const navigate = useNavigate();
  const routerState = useRouterState();
  const isHomePage = routerState.location.pathname === "/";

  function handleNavClick(href: string) {
    if (isHomePage) {
      scrollToSection(href);
    } else {
      navigate({ to: "/" }).then(() => {
        setTimeout(() => scrollToSection(href), 100);
      });
    }
  }

  return (
    <header className="sticky top-0 z-50 bg-card border-b border-border shadow-xs">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link
            to="/"
            className="flex items-center gap-2.5 group"
            data-ocid="nav-logo"
          >
            <div className="w-8 h-8 rounded bg-primary flex items-center justify-center flex-shrink-0">
              <svg
                viewBox="0 0 24 24"
                fill="none"
                className="w-4 h-4"
                aria-hidden="true"
              >
                <rect
                  x="4"
                  y="2"
                  width="6"
                  height="20"
                  rx="1"
                  fill="currentColor"
                  className="text-primary-foreground"
                  opacity="0.9"
                />
                <rect
                  x="14"
                  y="2"
                  width="6"
                  height="20"
                  rx="1"
                  fill="currentColor"
                  className="text-accent"
                />
                <path
                  d="M7 8 L7 16 M7 12 L10 9 M7 12 L10 15"
                  stroke="currentColor"
                  className="text-primary-foreground"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </div>
            <div>
              <span className="font-display text-lg font-bold text-foreground leading-none">
                MP Elevators
              </span>
              <span className="hidden sm:block text-muted-foreground text-[10px] font-body leading-none mt-0.5">
                Reliable Lift Services
              </span>
            </div>
          </Link>

          {/* Desktop Nav */}
          <nav
            className="hidden md:flex items-center gap-1"
            aria-label="Main navigation"
          >
            {NAV_LINKS.map((link) => (
              <button
                key={link.label}
                type="button"
                onClick={() => handleNavClick(link.href)}
                data-ocid={`nav-${link.label.toLowerCase()}`}
                className="px-3 py-2 text-sm font-body font-medium text-muted-foreground hover:text-foreground transition-colors duration-200 rounded hover:bg-muted/50"
              >
                {link.label}
              </button>
            ))}
            <Link
              to="/areas"
              data-ocid="nav-areas"
              className="px-3 py-2 text-sm font-body font-medium text-muted-foreground hover:text-foreground transition-colors duration-200 rounded hover:bg-muted/50"
            >
              Areas
            </Link>
          </nav>

          {/* Desktop CTA */}
          <div className="hidden md:flex items-center gap-3">
            <a
              href="tel:+91XXXXXXXX"
              data-ocid="nav-phone"
              className="flex items-center gap-1.5 text-sm font-body font-medium text-muted-foreground hover:text-foreground transition-colors duration-200"
            >
              <Phone className="h-3.5 w-3.5 text-accent" />
              +91 XXXXXXXX
            </a>
            <Button
              data-ocid="nav-cta"
              className="btn-primary text-sm px-4 py-2 h-auto"
              onClick={() => handleNavClick("#contact")}
            >
              Get Quote
            </Button>
          </div>

          {/* Mobile Toggle */}
          <button
            type="button"
            className="md:hidden p-2 text-muted-foreground hover:text-foreground transition-colors duration-200"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileOpen}
            data-ocid="nav-mobile-toggle"
          >
            {mobileOpen ? (
              <X className="h-5 w-5" />
            ) : (
              <Menu className="h-5 w-5" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {mobileOpen && (
        <div
          className="md:hidden bg-card border-t border-border shadow-elevated"
          data-ocid="nav-mobile-menu"
        >
          <div className="container mx-auto px-4 py-3 flex flex-col gap-1">
            {NAV_LINKS.map((link) => (
              <button
                key={link.label}
                type="button"
                onClick={() => {
                  handleNavClick(link.href);
                  setMobileOpen(false);
                }}
                data-ocid={`nav-mobile-${link.label.toLowerCase()}`}
                className="text-left px-3 py-2.5 text-sm font-body font-medium text-muted-foreground hover:text-foreground hover:bg-muted/50 rounded transition-colors duration-200"
              >
                {link.label}
              </button>
            ))}
            <Link
              to="/areas"
              data-ocid="nav-mobile-areas"
              className="text-left px-3 py-2.5 text-sm font-body font-medium text-muted-foreground hover:text-foreground hover:bg-muted/50 rounded transition-colors duration-200"
              onClick={() => setMobileOpen(false)}
            >
              Areas
            </Link>
            <div className="pt-2 pb-1 border-t border-border mt-1 flex flex-col gap-2">
              <a
                href="tel:+91XXXXXXXX"
                className="flex items-center gap-2 px-3 py-2 text-sm font-body text-muted-foreground hover:text-foreground"
                onClick={() => setMobileOpen(false)}
              >
                <Phone className="h-4 w-4 text-accent" />
                +91 XXXXXXXX
              </a>
              <Button
                className="btn-primary w-full h-auto py-2.5"
                onClick={() => {
                  handleNavClick("#contact");
                  setMobileOpen(false);
                }}
              >
                Get a Free Quote
              </Button>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
