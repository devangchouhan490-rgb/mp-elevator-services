import { Link, useNavigate, useRouterState } from "@tanstack/react-router";
import { Mail, MapPin, MessageCircle, Phone } from "lucide-react";

const QUICK_LINKS = [
  { label: "Services", href: "#services", isRoute: false },
  { label: "Why Choose Us", href: "#why-us", isRoute: false },
  { label: "Coverage Areas", href: "/areas", isRoute: true },
  { label: "Contact", href: "#contact", isRoute: false },
];

const CITIES = [
  "Indore",
  "Bhopal",
  "Ujjain",
  "Gwalior",
  "Jabalpur",
  "Dewas",
  "Ratlam",
  "Sagar",
];

function ScrollLink({
  href,
  isRoute,
  children,
}: {
  href: string;
  isRoute: boolean;
  children: React.ReactNode;
}) {
  const navigate = useNavigate();
  const routerState = useRouterState();
  const isHomePage = routerState.location.pathname === "/";

  if (isRoute) {
    return (
      <Link
        to={href as "/areas"}
        className="text-primary-foreground/65 hover:text-accent text-sm font-body transition-colors duration-200"
      >
        {children}
      </Link>
    );
  }

  function handleClick() {
    if (isHomePage) {
      document
        .getElementById(href.replace("#", ""))
        ?.scrollIntoView({ behavior: "smooth" });
    } else {
      navigate({ to: "/" }).then(() => {
        setTimeout(() => {
          document
            .getElementById(href.replace("#", ""))
            ?.scrollIntoView({ behavior: "smooth" });
        }, 100);
      });
    }
  }

  return (
    <button
      type="button"
      onClick={handleClick}
      className="text-primary-foreground/65 hover:text-accent text-sm font-body transition-colors duration-200"
    >
      {children}
    </button>
  );
}

export function Footer() {
  const year = new Date().getFullYear();
  const hostname =
    typeof window !== "undefined" ? window.location.hostname : "";

  return (
    <footer className="bg-primary text-primary-foreground">
      <div className="container mx-auto px-4 py-14">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 mb-10">
          {/* Brand */}
          <div className="lg:col-span-1">
            <div className="flex items-center gap-2.5 mb-4">
              <div className="w-8 h-8 rounded bg-accent/20 border border-accent/30 flex items-center justify-center flex-shrink-0">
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
              <span className="font-display text-lg font-bold">
                MP Elevators
              </span>
            </div>
            <p className="text-primary-foreground/65 text-sm font-body leading-relaxed">
              Professional elevator installation, maintenance, and support
              across Madhya Pradesh and nearby regions.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-display text-sm font-semibold uppercase tracking-wider text-accent mb-4">
              Quick Links
            </h4>
            <ul className="space-y-2">
              {QUICK_LINKS.map((link) => (
                <li key={link.label}>
                  <ScrollLink href={link.href} isRoute={link.isRoute}>
                    {link.label}
                  </ScrollLink>
                </li>
              ))}
            </ul>
          </div>

          {/* Cities */}
          <div>
            <h4 className="font-display text-sm font-semibold uppercase tracking-wider text-accent mb-4">
              Key Cities
            </h4>
            <ul className="grid grid-cols-2 gap-x-2 gap-y-1.5">
              {CITIES.map((city) => (
                <li key={city} className="flex items-center gap-1">
                  <MapPin className="h-3 w-3 text-accent/60 flex-shrink-0" />
                  <span className="text-primary-foreground/65 text-sm font-body">
                    {city}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-display text-sm font-semibold uppercase tracking-wider text-accent mb-4">
              Contact
            </h4>
            <ul className="space-y-3">
              <li>
                <a
                  href="tel:+91XXXXXXXX"
                  data-ocid="footer-phone"
                  className="flex items-center gap-2 text-primary-foreground/65 hover:text-accent text-sm font-body transition-colors duration-200"
                >
                  <Phone className="h-4 w-4 text-accent flex-shrink-0" />
                  +91 XXXXXXXX
                </a>
              </li>
              <li>
                <a
                  href="https://wa.me/91XXXXXXXX"
                  target="_blank"
                  rel="noopener noreferrer"
                  data-ocid="footer-whatsapp"
                  className="flex items-center gap-2 text-primary-foreground/65 hover:text-accent text-sm font-body transition-colors duration-200"
                >
                  <MessageCircle className="h-4 w-4 text-accent flex-shrink-0" />
                  WhatsApp Us
                </a>
              </li>
              <li>
                <a
                  href="mailto:support@yourelevator.com"
                  data-ocid="footer-email"
                  className="flex items-center gap-2 text-primary-foreground/65 hover:text-accent text-sm font-body transition-colors duration-200 break-all"
                >
                  <Mail className="h-4 w-4 text-accent flex-shrink-0" />
                  support@yourelevator.com
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-primary-foreground/10 pt-6 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-primary-foreground/50 text-xs font-body text-center sm:text-left">
            © {year} MP Elevators. All rights reserved. Serving Madhya Pradesh
            with pride.
          </p>
          <p className="text-primary-foreground/40 text-xs font-body">
            Built with love using{" "}
            <a
              href={`https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(hostname)}`}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-accent transition-colors duration-200"
            >
              caffeine.ai
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
