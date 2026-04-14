import { Badge } from "@/components/ui/badge";
import { CITIES } from "@/data/cities";
import { Link } from "@tanstack/react-router";
import { ArrowRight, ChevronRight, MapPin } from "lucide-react";
import { motion } from "motion/react";

export function AreasPage() {
  return (
    <div className="flex flex-col">
      {/* ── Page Header ──────────────────────────────────────────── */}
      <section className="bg-primary py-16 relative overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center opacity-15"
          style={{
            backgroundImage:
              "url('/assets/generated/elevator-hero.dim_1200x600.jpg')",
          }}
          aria-hidden="true"
        />
        <div
          className="absolute inset-0 bg-gradient-to-r from-primary via-primary/90 to-primary/70"
          aria-hidden="true"
        />
        <div className="relative container mx-auto px-4">
          {/* Breadcrumb */}
          <nav
            aria-label="Breadcrumb"
            className="flex items-center gap-1.5 text-primary-foreground/60 text-sm font-body mb-6"
          >
            <Link
              to="/"
              className="hover:text-primary-foreground transition-colors"
            >
              Home
            </Link>
            <ChevronRight className="h-3.5 w-3.5" />
            <span className="text-primary-foreground font-medium">Areas</span>
          </nav>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <Badge className="mb-4 bg-accent/20 text-accent border-accent/40 font-body text-xs uppercase tracking-wider px-3 py-1">
              Service Coverage
            </Badge>
            <h1 className="font-display text-3xl lg:text-5xl font-bold text-primary-foreground mb-4">
              Reliable Elevator Services
              <br />
              <span className="text-accent">Across Madhya Pradesh</span>
            </h1>
            <p className="text-primary-foreground/75 font-body text-lg max-w-2xl leading-relaxed">
              We provide professional elevator installation, maintenance, and
              support across Madhya Pradesh and nearby regions. Our services
              deliver safety, reliability, and long-term performance for every
              type of building.
            </p>
          </motion.div>
        </div>
      </section>

      {/* ── Context ──────────────────────────────────────────────── */}
      <section className="py-14 bg-muted/30">
        <div className="container mx-auto px-4 max-w-4xl text-center">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <p className="text-accent font-body text-sm font-semibold uppercase tracking-wider mb-2">
              Our Reach
            </p>
            <h2 className="font-display text-2xl lg:text-3xl font-bold text-foreground mb-4">
              Serving Across Madhya Pradesh &amp; Nearby Areas
            </h2>
            <p className="text-muted-foreground font-body leading-relaxed">
              From major cities to developing districts, we ensure high-quality
              elevator solutions for residential, commercial, and industrial
              needs. We proudly serve major cities including Indore, Bhopal,
              Ujjain, Gwalior, Jabalpur, Dewas, Ratlam, Sagar, Satna, Rewa,
              Khandwa, Neemuch, and many more. Our team ensures fast response,
              expert service, and complete customer satisfaction in every
              location.
            </p>
          </motion.div>
        </div>
      </section>

      {/* ── City Cards Grid ──────────────────────────────────────── */}
      <section className="py-16 bg-background">
        <div className="container mx-auto px-4">
          <motion.div
            className="text-center mb-12"
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <p className="text-accent font-body text-sm font-semibold uppercase tracking-wider mb-2">
              Select Your City
            </p>
            <h2 className="font-display text-2xl lg:text-3xl font-bold text-foreground">
              Explore Services in Your City
            </h2>
          </motion.div>

          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
            {CITIES.map((city, i) => (
              <motion.div
                key={city.slug}
                data-ocid={`area-city-card-${city.slug}`}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: i * 0.05 }}
              >
                <Link
                  to="/city/$citySlug"
                  params={{ citySlug: city.slug }}
                  className="group flex flex-col bg-card border border-border rounded p-4 hover:border-accent/50 hover:shadow-elevated transition-smooth cursor-pointer h-full"
                >
                  <div className="flex items-center gap-2 mb-2">
                    <MapPin className="h-3.5 w-3.5 text-accent flex-shrink-0" />
                    <span className="font-body font-semibold text-foreground text-sm group-hover:text-accent transition-smooth">
                      {city.name}
                    </span>
                  </div>
                  <p className="text-muted-foreground text-xs leading-snug font-body pl-5 flex-1">
                    {city.desc}
                  </p>
                  <div className="mt-3 pl-5 flex items-center gap-1 text-accent text-xs font-body font-medium opacity-0 group-hover:opacity-100 transition-smooth">
                    View services <ArrowRight className="h-3 w-3" />
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
