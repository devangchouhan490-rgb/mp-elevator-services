import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { CITIES, EXTENDED_CITIES as EXTRA_CITIES } from "@/data/cities";
import { Link } from "@tanstack/react-router";
import {
  ArrowRight,
  Clock,
  DollarSign,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  ShieldCheck,
  Wrench,
  Zap,
} from "lucide-react";
import { motion } from "motion/react";

const PRIMARY_CITIES = CITIES;
const EXTENDED_CITIES = EXTRA_CITIES;

const FEATURES = [
  {
    icon: ShieldCheck,
    title: "High Safety Standards",
    desc: "All installations comply with BIS standards and undergo rigorous safety audits before handover to ensure occupant protection.",
  },
  {
    icon: Wrench,
    title: "Experienced Technicians",
    desc: "Our certified engineers bring 10+ years of expertise across residential, commercial, and industrial lift installations.",
  },
  {
    icon: Zap,
    title: "Fast Installation & Service",
    desc: "Streamlined project timelines with minimal disruption to your building operations — on schedule, every time.",
  },
  {
    icon: DollarSign,
    title: "Affordable Pricing",
    desc: "Transparent quotes with no hidden fees. Flexible AMC plans for long-term maintenance that fit your budget.",
  },
  {
    icon: Clock,
    title: "24/7 Customer Support",
    desc: "Round-the-clock helpline for emergency breakdowns, routine queries, and service requests across all areas.",
  },
];

const CONTACT_ITEMS = [
  {
    icon: Phone,
    label: "Call Us",
    value: "+91 XXXXXXXX",
    href: "tel:+91XXXXXXXX",
    ocid: "contact-phone",
    external: false,
  },
  {
    icon: MessageCircle,
    label: "WhatsApp",
    value: "+91 XXXXXXXX",
    href: "https://wa.me/91XXXXXXXX",
    ocid: "contact-whatsapp",
    external: true,
  },
  {
    icon: Mail,
    label: "Email",
    value: "support@yourelevator.com",
    href: "mailto:support@yourelevator.com",
    ocid: "contact-email",
    external: false,
  },
];

function scrollTo(id: string) {
  document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
}

function ContactForm() {
  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        const form = e.currentTarget;
        const data = new FormData(form);
        const name = data.get("name");
        const city = data.get("city");
        const phone = data.get("phone");
        const message = data.get("message");
        window.open(
          `mailto:support@yourelevator.com?subject=Service Enquiry from ${name} (${city})&body=Name: ${name}%0ACity: ${city}%0APhone: ${phone}%0A%0AMessage: ${message}`,
          "_blank",
        );
      }}
      className="space-y-5"
    >
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <div>
          <label
            className="block text-sm font-body font-medium text-foreground mb-1.5"
            htmlFor="name"
          >
            Your Name
          </label>
          <input
            id="name"
            name="name"
            required
            data-ocid="form-name"
            type="text"
            placeholder="Ramesh Kumar"
            className="w-full rounded border border-input bg-background px-3 py-2.5 text-sm font-body text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring transition-smooth"
          />
        </div>
        <div>
          <label
            className="block text-sm font-body font-medium text-foreground mb-1.5"
            htmlFor="city"
          >
            Your City
          </label>
          <input
            id="city"
            name="city"
            required
            data-ocid="form-city"
            type="text"
            placeholder="Indore"
            className="w-full rounded border border-input bg-background px-3 py-2.5 text-sm font-body text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring transition-smooth"
          />
        </div>
      </div>
      <div>
        <label
          className="block text-sm font-body font-medium text-foreground mb-1.5"
          htmlFor="phone"
        >
          Phone Number
        </label>
        <input
          id="phone"
          name="phone"
          type="tel"
          data-ocid="form-phone"
          placeholder="+91 98765 43210"
          className="w-full rounded border border-input bg-background px-3 py-2.5 text-sm font-body text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring transition-smooth"
        />
      </div>
      <div>
        <label
          className="block text-sm font-body font-medium text-foreground mb-1.5"
          htmlFor="message"
        >
          Message
        </label>
        <textarea
          id="message"
          name="message"
          required
          data-ocid="form-message"
          rows={4}
          placeholder="Tell us about your building and elevator requirements..."
          className="w-full rounded border border-input bg-background px-3 py-2.5 text-sm font-body text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring transition-smooth resize-none"
        />
      </div>
      <Button
        type="submit"
        data-ocid="form-submit"
        className="btn-primary w-full sm:w-auto text-base px-8 py-3 h-auto"
      >
        Send Enquiry <ArrowRight className="ml-2 h-4 w-4" />
      </Button>
    </form>
  );
}

export function HomePage() {
  return (
    <div className="flex flex-col">
      {/* ── Hero ──────────────────────────────────────────────────── */}
      <section
        id="hero"
        className="relative min-h-[90vh] flex items-center bg-primary overflow-hidden"
      >
        <div
          className="absolute inset-0 bg-cover bg-center opacity-20"
          style={{
            backgroundImage:
              "url('/assets/generated/elevator-hero.dim_1200x600.jpg')",
          }}
          aria-hidden="true"
        />
        <div
          className="absolute inset-0 bg-gradient-to-r from-primary via-primary/90 to-primary/60"
          aria-hidden="true"
        />
        <div className="relative container mx-auto px-4 py-24 flex flex-col lg:flex-row items-center gap-12">
          <motion.div
            className="flex-1 text-primary-foreground"
            initial={{ opacity: 0, x: -40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7, ease: "easeOut" }}
          >
            <Badge className="mb-5 bg-accent/20 text-accent border-accent/40 font-body text-xs uppercase tracking-wider px-3 py-1">
              Madhya Pradesh's Trusted Elevator Partner
            </Badge>
            <h1 className="font-display text-4xl lg:text-6xl font-bold leading-tight mb-6 text-primary-foreground">
              Reliable Elevator Services
              <br />
              <span className="text-accent">Across Madhya Pradesh</span>
            </h1>
            <p className="text-lg text-primary-foreground/80 max-w-xl mb-3 leading-relaxed font-body">
              We provide professional lift installation, maintenance, and
              support across MP and nearby regions.
            </p>
            <p className="text-base text-primary-foreground/65 max-w-xl mb-10 leading-relaxed font-body">
              From major cities to developing districts, our elevator solutions
              are designed to meet every building need with safety, quality, and
              reliability.
            </p>
            <div className="flex flex-wrap gap-4">
              <Button
                type="button"
                data-ocid="hero-cta-quote"
                className="btn-primary text-base px-6 py-3 h-auto"
                onClick={() => scrollTo("contact")}
              >
                Get a Quote <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
              <Button
                type="button"
                variant="outline"
                data-ocid="hero-cta-coverage"
                className="border-primary-foreground/30 text-primary-foreground hover:bg-primary-foreground/10 text-base px-6 py-3 h-auto"
                onClick={() => scrollTo("coverage")}
              >
                Explore Coverage
              </Button>
            </div>
          </motion.div>

          <motion.div
            className="flex-shrink-0 hidden lg:grid grid-cols-2 gap-3 w-72"
            initial={{ opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7, delay: 0.2, ease: "easeOut" }}
          >
            {[
              { label: "Cities Served", value: "20+" },
              { label: "Projects Completed", value: "500+" },
              { label: "Years Experience", value: "15+" },
              { label: "Support Hours", value: "24/7" },
            ].map((stat) => (
              <div
                key={stat.label}
                className="bg-primary-foreground/10 border border-primary-foreground/20 rounded p-4 text-center"
              >
                <div className="font-display text-3xl font-bold text-accent">
                  {stat.value}
                </div>
                <div className="text-primary-foreground/70 text-xs mt-1 font-body">
                  {stat.label}
                </div>
              </div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ── Service Areas Highlight ──────────────────────────────── */}
      <section id="service-areas" className="py-20 bg-muted/30">
        <div className="container mx-auto px-4">
          <motion.div
            className="max-w-3xl mx-auto text-center mb-14"
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <p className="text-accent font-body text-sm font-semibold uppercase tracking-wider mb-2">
              Service Network
            </p>
            <h2 className="font-display text-3xl lg:text-4xl font-bold text-foreground mb-4">
              Serving Across Madhya Pradesh &amp; Nearby Areas
            </h2>
            <p className="text-muted-foreground font-body leading-relaxed">
              We proudly serve major cities and districts including Indore,
              Bhopal, Ujjain, Gwalior, Jabalpur, Dewas, Ratlam, Sagar, Satna,
              Rewa, Khandwa, and Neemuch. Our team ensures fast, reliable, and
              efficient service in both urban and rural areas.
            </p>
          </motion.div>

          <div className="flex flex-wrap justify-center gap-3">
            {PRIMARY_CITIES.map((city, i) => (
              <motion.div
                key={city.name}
                data-ocid={`area-chip-${city.name.toLowerCase()}`}
                className="flex items-center gap-2 bg-card border border-border rounded px-4 py-2.5 shadow-card hover:border-accent/50 hover:shadow-elevated transition-smooth"
                initial={{ opacity: 0, scale: 0.92 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.35, delay: i * 0.04 }}
              >
                <MapPin className="h-3.5 w-3.5 text-accent flex-shrink-0" />
                <span className="font-body font-semibold text-foreground text-sm">
                  {city.name}
                </span>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Why Choose Us ────────────────────────────────────────── */}
      <section id="why-us" className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <motion.div
            className="text-center mb-14"
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <p className="text-accent font-body text-sm font-semibold uppercase tracking-wider mb-2">
              Our Advantages
            </p>
            <h2 className="font-display text-3xl lg:text-4xl font-bold text-foreground">
              Why Choose Our Elevator Services?
            </h2>
          </motion.div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {FEATURES.map((feat, i) => (
              <motion.div
                key={feat.title}
                data-ocid={`feature-card-${i}`}
                className="bg-card border border-border rounded p-6 shadow-card hover:shadow-elevated transition-smooth"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.08 }}
              >
                <div className="w-10 h-10 rounded bg-accent/10 border border-accent/20 flex items-center justify-center mb-4">
                  <feat.icon className="h-5 w-5 text-accent" />
                </div>
                <h3 className="font-display text-base font-semibold text-foreground mb-2">
                  {feat.title}
                </h3>
                <p className="text-muted-foreground text-sm leading-relaxed font-body">
                  {feat.desc}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── City Service Grid ─────────────────────────────────────── */}
      <section id="coverage" className="py-20 bg-muted/30">
        <div className="container mx-auto px-4">
          <motion.div
            className="text-center mb-14"
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <p className="text-accent font-body text-sm font-semibold uppercase tracking-wider mb-2">
              Coverage Map
            </p>
            <h2 className="font-display text-3xl lg:text-4xl font-bold text-foreground">
              Explore Services in Your City
            </h2>
          </motion.div>

          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4 mb-10">
            {PRIMARY_CITIES.map((city, i) => (
              <motion.div
                key={city.name}
                data-ocid={`city-card-${city.name.toLowerCase()}`}
                initial={{ opacity: 0, scale: 0.96 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: i * 0.05 }}
              >
                <Link
                  to="/city/$citySlug"
                  params={{ citySlug: city.slug }}
                  className="group flex flex-col bg-card border border-border rounded p-4 hover:border-accent/50 hover:shadow-elevated transition-smooth h-full"
                >
                  <div className="flex items-center gap-2 mb-1.5">
                    <MapPin className="h-3.5 w-3.5 text-accent flex-shrink-0" />
                    <span className="font-body font-semibold text-foreground text-sm group-hover:text-accent transition-smooth">
                      {city.name}
                    </span>
                  </div>
                  <p className="text-muted-foreground text-xs leading-snug font-body pl-5">
                    {city.desc}
                  </p>
                </Link>
              </motion.div>
            ))}
          </div>

          <motion.div
            className="bg-card border border-border rounded p-6"
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <p className="font-display text-base font-semibold text-foreground mb-4">
              More Areas We Cover
            </p>
            <div className="flex flex-wrap gap-2">
              {EXTENDED_CITIES.map((city) => (
                <Badge
                  key={city}
                  variant="secondary"
                  data-ocid={`extended-city-${city.toLowerCase()}`}
                  className="font-body text-sm px-3 py-1.5 bg-muted/50 border border-border text-foreground hover:border-accent/50 transition-smooth cursor-pointer"
                >
                  {city}
                </Badge>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* ── Trust Banner ─────────────────────────────────────────── */}
      <section className="py-20 bg-primary">
        <div className="container mx-auto px-4">
          <motion.div
            className="max-w-3xl mx-auto text-center"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <p className="text-accent font-body text-sm font-semibold uppercase tracking-wider mb-3">
              Our Promise
            </p>
            <h2 className="font-display text-2xl lg:text-4xl font-bold text-primary-foreground mb-6">
              Trusted Elevator Partner in Your Area
            </h2>
            <p className="text-primary-foreground/75 font-body leading-relaxed mb-10 text-lg">
              We are committed to delivering high-quality elevator solutions
              tailored to your location and building requirements. Our growing
              presence across multiple districts reflects our trusted service
              and customer satisfaction.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <Button
                type="button"
                data-ocid="trust-cta-quote"
                className="btn-primary text-base px-7 py-3 h-auto"
                onClick={() => scrollTo("contact")}
              >
                Get a Free Quote <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
              <Button
                type="button"
                variant="outline"
                data-ocid="trust-cta-coverage"
                className="border-primary-foreground/30 text-primary-foreground hover:bg-primary-foreground/10 text-base px-7 py-3 h-auto"
                onClick={() => scrollTo("coverage")}
              >
                View All Locations
              </Button>
            </div>
          </motion.div>
        </div>
      </section>

      {/* ── Contact ───────────────────────────────────────────────── */}
      <section id="contact" className="py-20 bg-background">
        <div className="container mx-auto px-4 max-w-4xl">
          <motion.div
            className="text-center mb-14"
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <p className="text-accent font-body text-sm font-semibold uppercase tracking-wider mb-2">
              Reach Out
            </p>
            <h2 className="font-display text-3xl lg:text-4xl font-bold text-foreground">
              Get in Touch With Us
            </h2>
            <p className="text-muted-foreground mt-3 max-w-lg mx-auto font-body">
              Have questions or need service in your area? Contact our team
              today.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
            {CONTACT_ITEMS.map((item, i) => (
              <motion.a
                key={item.label}
                href={item.href}
                data-ocid={item.ocid}
                target={item.external ? "_blank" : undefined}
                rel={item.external ? "noopener noreferrer" : undefined}
                className="bg-card border border-border rounded p-6 flex flex-col items-center text-center hover:border-accent/50 hover:shadow-elevated transition-smooth group"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: i * 0.1 }}
              >
                <div className="w-12 h-12 rounded bg-accent/10 border border-accent/20 flex items-center justify-center mb-4 group-hover:bg-accent/20 transition-smooth">
                  <item.icon className="h-5 w-5 text-accent" />
                </div>
                <p className="font-body text-xs text-muted-foreground uppercase tracking-wider mb-1.5">
                  {item.label}
                </p>
                <p className="font-body font-semibold text-foreground break-all text-sm">
                  {item.value}
                </p>
              </motion.a>
            ))}
          </div>

          <motion.div
            className="bg-card border border-border rounded p-8 shadow-card"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h3 className="font-display text-xl font-semibold text-foreground mb-6">
              Send Us a Message
            </h3>
            <ContactForm />
          </motion.div>
        </div>
      </section>
    </div>
  );
}
