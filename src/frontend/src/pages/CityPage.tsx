import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { CITIES_MAP } from "@/data/cities";
import { Link, useParams } from "@tanstack/react-router";
import {
  ArrowLeft,
  CheckCircle2,
  ChevronRight,
  Clock,
  DollarSign,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  RefreshCw,
  ShieldCheck,
  Wrench,
  Zap,
} from "lucide-react";
import { motion } from "motion/react";

const SERVICES = [
  { icon: Wrench, label: "Elevator Installation" },
  { icon: ShieldCheck, label: "AMC (Annual Maintenance Contract)" },
  { icon: Zap, label: "Repair & Maintenance" },
  { icon: RefreshCw, label: "Modernization of Old Lifts" },
  { icon: Clock, label: "Emergency Support" },
];

const WHY_US = [
  { icon: ShieldCheck, label: "High Safety Standards" },
  { icon: Wrench, label: "Experienced Technicians" },
  { icon: Zap, label: "Fast Service Response" },
  { icon: DollarSign, label: "Affordable Pricing" },
  { icon: Clock, label: "24/7 Customer Support" },
];

const CONTACT_ITEMS = [
  {
    icon: Phone,
    label: "Call Us",
    value: "+91 XXXXXXXX",
    href: "tel:+91XXXXXXXX",
    external: false,
    ocid: "city-contact-phone",
  },
  {
    icon: MessageCircle,
    label: "WhatsApp",
    value: "+91 XXXXXXXX",
    href: "https://wa.me/91XXXXXXXX",
    external: true,
    ocid: "city-contact-whatsapp",
  },
  {
    icon: Mail,
    label: "Email",
    value: "support@yourelevator.com",
    href: "mailto:support@yourelevator.com",
    external: false,
    ocid: "city-contact-email",
  },
];

export function CityPage() {
  const { citySlug } = useParams({ from: "/city/$citySlug" });
  const city = CITIES_MAP[citySlug];

  if (!city) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[60vh] gap-6 px-4 text-center">
        <MapPin className="h-12 w-12 text-muted-foreground" />
        <div>
          <h1 className="font-display text-2xl font-bold text-foreground mb-2">
            City Not Found
          </h1>
          <p className="text-muted-foreground font-body mb-6">
            We couldn't find service information for "
            <span className="font-semibold">{citySlug}</span>". Please check the
            URL or explore all our service areas.
          </p>
          <Link to="/areas">
            <Button data-ocid="city-not-found-back" className="btn-primary">
              <ArrowLeft className="mr-2 h-4 w-4" /> View All Areas
            </Button>
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="flex flex-col">
      {/* ── City Header ──────────────────────────────────────────── */}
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
            className="flex items-center gap-1.5 text-primary-foreground/60 text-sm font-body mb-6 flex-wrap"
          >
            <Link
              to="/"
              className="hover:text-primary-foreground transition-colors"
            >
              Home
            </Link>
            <ChevronRight className="h-3.5 w-3.5 flex-shrink-0" />
            <Link
              to="/areas"
              className="hover:text-primary-foreground transition-colors"
            >
              Areas
            </Link>
            <ChevronRight className="h-3.5 w-3.5 flex-shrink-0" />
            <span className="text-primary-foreground font-medium">
              {city.name}
            </span>
          </nav>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <Badge className="mb-4 bg-accent/20 text-accent border-accent/40 font-body text-xs uppercase tracking-wider px-3 py-1">
              {city.name}, Madhya Pradesh
            </Badge>
            <h1 className="font-display text-3xl lg:text-5xl font-bold text-primary-foreground mb-4">
              Elevator Services in{" "}
              <span className="text-accent">{city.name}</span>
            </h1>
            <p className="text-primary-foreground/75 font-body text-lg max-w-2xl leading-relaxed">
              We provide professional elevator installation, repair,
              maintenance, and AMC services in {city.name}. Our expert team
              ensures safe, smooth, and efficient lift operation for all types
              of buildings.
            </p>
          </motion.div>
        </div>
      </section>

      {/* ── City Intro ───────────────────────────────────────────── */}
      <section className="py-14 bg-muted/30">
        <div className="container mx-auto px-4 max-w-3xl text-center">
          <motion.p
            className="text-muted-foreground font-body leading-relaxed text-base"
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            Whether it is a residential building, commercial complex, hospital,
            or industrial setup, we deliver customized elevator solutions in{" "}
            <strong className="text-foreground">{city.name}</strong>. From
            initial consultation to installation and long-term maintenance, our
            team is dedicated to quality and safety at every step.
          </motion.p>
        </div>
      </section>

      {/* ── Services ─────────────────────────────────────────────── */}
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
              What We Offer
            </p>
            <h2 className="font-display text-2xl lg:text-3xl font-bold text-foreground">
              Our Services in {city.name}
            </h2>
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 max-w-4xl mx-auto">
            {SERVICES.map((svc, i) => (
              <motion.div
                key={svc.label}
                data-ocid={`city-service-${i}`}
                className="bg-card border border-border rounded p-5 flex items-center gap-4 hover:border-accent/50 hover:shadow-elevated transition-smooth"
                initial={{ opacity: 0, x: -16 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: i * 0.07 }}
              >
                <div className="w-9 h-9 rounded bg-accent/10 border border-accent/20 flex items-center justify-center flex-shrink-0">
                  <svc.icon className="h-4 w-4 text-accent" />
                </div>
                <span className="font-body font-medium text-foreground text-sm">
                  {svc.label}
                </span>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Nearby Areas ─────────────────────────────────────────── */}
      <section className="py-16 bg-muted/30">
        <div className="container mx-auto px-4">
          <motion.div
            className="text-center mb-10"
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <p className="text-accent font-body text-sm font-semibold uppercase tracking-wider mb-2">
              Extended Coverage
            </p>
            <h2 className="font-display text-2xl lg:text-3xl font-bold text-foreground mb-3">
              Service Areas Near {city.name}
            </h2>
            <p className="text-muted-foreground font-body max-w-xl mx-auto text-sm">
              We also provide our services in nearby locations of {city.name}{" "}
              including:
            </p>
          </motion.div>

          <div className="flex flex-wrap justify-center gap-3 max-w-3xl mx-auto">
            {city.nearbyAreas.map((area, i) => (
              <motion.div
                key={area}
                data-ocid={`city-nearby-${area.toLowerCase().replace(/\s+/g, "-")}`}
                className="flex items-center gap-1.5 bg-card border border-border rounded px-4 py-2 hover:border-accent/50 transition-smooth"
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.3, delay: i * 0.05 }}
              >
                <MapPin className="h-3 w-3 text-accent flex-shrink-0" />
                <span className="font-body text-sm font-medium text-foreground">
                  {area}
                </span>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Why Choose Us ────────────────────────────────────────── */}
      <section className="py-16 bg-background">
        <div className="container mx-auto px-4 max-w-4xl">
          <motion.div
            className="text-center mb-10"
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <p className="text-accent font-body text-sm font-semibold uppercase tracking-wider mb-2">
              Our Strengths
            </p>
            <h2 className="font-display text-2xl lg:text-3xl font-bold text-foreground">
              Why Choose Us in {city.name}?
            </h2>
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {WHY_US.map((item, i) => (
              <motion.div
                key={item.label}
                data-ocid={`city-why-${i}`}
                className="flex items-center gap-3 bg-card border border-border rounded p-4 hover:border-accent/50 transition-smooth"
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: i * 0.07 }}
              >
                <CheckCircle2 className="h-5 w-5 text-accent flex-shrink-0" />
                <span className="font-body font-medium text-foreground text-sm">
                  {item.label}
                </span>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Trust Statement ──────────────────────────────────────── */}
      <section className="py-16 bg-primary">
        <div className="container mx-auto px-4 max-w-3xl text-center">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <p className="text-accent font-body text-sm font-semibold uppercase tracking-wider mb-3">
              Our Commitment
            </p>
            <h2 className="font-display text-2xl lg:text-3xl font-bold text-primary-foreground mb-5">
              Trusted Elevator Services in {city.name}
            </h2>
            <p className="text-primary-foreground/75 font-body leading-relaxed text-base">
              We are committed to delivering high-quality and reliable elevator
              solutions. Our growing presence and satisfied customers in{" "}
              {city.name} make us a trusted service provider in the region. From
              residential societies to large commercial complexes, we stand
              behind every installation and maintenance contract we offer.
            </p>
          </motion.div>
        </div>
      </section>

      {/* ── Contact ──────────────────────────────────────────────── */}
      <section className="py-16 bg-background">
        <div className="container mx-auto px-4 max-w-3xl">
          <motion.div
            className="text-center mb-10"
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <p className="text-accent font-body text-sm font-semibold uppercase tracking-wider mb-2">
              Reach Out
            </p>
            <h2 className="font-display text-2xl lg:text-3xl font-bold text-foreground mb-2">
              Get in Touch for Elevator Services in {city.name}
            </h2>
            <p className="text-muted-foreground font-body text-sm">
              Need installation, maintenance, or support? Contact us today.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-5 mb-8">
            {CONTACT_ITEMS.map((item, i) => (
              <motion.a
                key={item.label}
                href={item.href}
                data-ocid={item.ocid}
                target={item.external ? "_blank" : undefined}
                rel={item.external ? "noopener noreferrer" : undefined}
                className="bg-card border border-border rounded p-5 flex flex-col items-center text-center hover:border-accent/50 hover:shadow-elevated transition-smooth group"
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: i * 0.1 }}
              >
                <div className="w-11 h-11 rounded bg-accent/10 border border-accent/20 flex items-center justify-center mb-3 group-hover:bg-accent/20 transition-smooth">
                  <item.icon className="h-5 w-5 text-accent" />
                </div>
                <p className="font-body text-xs text-muted-foreground uppercase tracking-wider mb-1">
                  {item.label}
                </p>
                <p className="font-body font-semibold text-foreground text-sm break-all">
                  {item.value}
                </p>
              </motion.a>
            ))}
          </div>

          {/* Back navigation */}
          <motion.div
            className="flex justify-center"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4 }}
          >
            <Link to="/areas">
              <Button
                variant="outline"
                data-ocid="city-back-to-areas"
                className="font-body border-border text-foreground hover:border-accent/50 transition-smooth"
              >
                <ArrowLeft className="mr-2 h-4 w-4" /> Back to All Areas
              </Button>
            </Link>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
