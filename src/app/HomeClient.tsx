"use client";

import { useRef } from "react";
import Autoplay from "embla-carousel-autoplay";
import Link from "next/link";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faHeart,
  faCalendarCheck,
  faStar,
  faQuoteLeft,
  faArrowRight,
  faChampagneGlasses,
} from "@fortawesome/free-solid-svg-icons";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import { TestimonialCarousel } from "@/components/TestimonialCarousel";
import { services } from "@/lib/data";

const stats = [
  { value: "350+", label: "Events Planned" },
  { value: "12", label: "Years Experience" },
  { value: "98%", label: "Client Satisfaction" },
  { value: "50+", label: "Venue Partners" },
];

const testimonials = [
  {
    quote: "EverAfter made our wedding absolutely magical. Every detail was perfect, and we didn't worry about a single thing on our big day.",
    name: "Sarah & Michael",
    event: "Full Wedding Planning",
  },
  {
    quote: "Our corporate gala was stunning. The team handled everything professionally, and our CEO was blown away. Worth every penny.",
    name: "Jennifer L.",
    event: "Corporate Event",
  },
  {
    quote: "We planned our Napa destination wedding from New York, and EverAfter made it feel effortless. They handled everything locally.",
    name: "David & Rachel",
    event: "Destination Wedding",
  },
  {
    quote: "Our intimate elopement was more beautiful than we ever imagined. They understood exactly what we wanted — simple, romantic, perfect.",
    name: "Emma & Jake",
    event: "Intimate Elopement",
  },
  {
    quote: "From the floral installations to the tablescapes, every design element was breathtaking. Our guests still talk about how beautiful it was.",
    name: "Priya & Marcus",
    event: "Event Styling & Design",
  },
];

export function HomeClient() {
  return (
    <>
      {/* Hero Section */}
      <section className="relative py-24 sm:py-32 overflow-hidden">
        <div
          className="absolute inset-0 z-0 opacity-20"
          style={{
            backgroundImage: "radial-gradient(circle at 20% 50%, oklch(0.55 0.22 15 / 0.3), transparent 50%), radial-gradient(circle at 80% 20%, oklch(0.82 0.16 85 / 0.25), transparent 50%), radial-gradient(circle at 50% 80%, oklch(0.72 0.12 310 / 0.2), transparent 50%)",
          }}
        />
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="max-w-3xl mx-auto text-center">
            <Badge variant="secondary" className="mb-6 px-4 py-1.5 text-sm">
              <FontAwesomeIcon icon={faHeart} className="size-3 mr-1.5 text-primary" />
              San Francisco Bay Area
            </Badge>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-serif font-bold tracking-tight text-foreground leading-tight">
              Crafting Timeless
              <br />
              <span className="text-primary">Weddings &amp; Celebrations</span>
            </h1>
            <p className="mt-6 text-lg text-muted-foreground max-w-2xl mx-auto leading-relaxed">
              From intimate elopements to grand ballroom galas, we design and execute celebrations
              that reflect your unique love story — with elegance, warmth, and meticulous attention to detail.
            </p>
            <div className="mt-8 flex flex-wrap justify-center gap-4">
              <Link href="/contact" className="inline-flex">
                <Button size="lg" className="gap-2">
                  <FontAwesomeIcon icon={faCalendarCheck} className="size-4" />
                  Start Planning
                </Button>
              </Link>
              <Link href="/services" className="inline-flex">
                <Button size="lg" variant="outline" className="gap-2">
                  <FontAwesomeIcon icon={faChampagneGlasses} className="size-4" />
                  Explore Services
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="py-12 bg-muted/50">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 text-center">
            {stats.map((s) => (
              <div key={s.label}>
                <div className="text-3xl font-bold text-primary">{s.value}</div>
                <div className="text-sm text-muted-foreground mt-1">{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Services Preview */}
      <section className="py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-14">
            <Badge variant="secondary" className="mb-3">Our Services</Badge>
            <h2 className="text-3xl font-serif font-bold tracking-tight">Everything You Need for a Perfect Celebration</h2>
            <div className="gradient-divider w-24 mx-auto mt-4" />
          </div>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {services.slice(0, 4).map((service) => (
              <Link key={service.slug} href={`/services/${service.slug}`}>
                <Card className="glass-card h-full transition-shadow hover:shadow-lg overflow-hidden group cursor-pointer">
                  <div className="w-full h-40 bg-muted flex items-center justify-center overflow-hidden">
                    <img src={service.image} alt={service.title} className="w-full h-full object-cover transition-transform group-hover:scale-105" />
                  </div>
                  <CardHeader>
                    <div className="flex size-10 items-center justify-center rounded-xl bg-primary/10 text-primary group-hover:bg-primary group-hover:text-primary-foreground transition-colors mb-3">
                      <FontAwesomeIcon icon={service.icon} className="size-4" />
                    </div>
                    <CardTitle className="text-base">{service.title}</CardTitle>
                    <CardDescription className="text-xs">{service.tagline}</CardDescription>
                  </CardHeader>
                </Card>
              </Link>
            ))}
          </div>
          <div className="text-center mt-10">
            <Link href="/services" className="inline-flex">
              <Button variant="outline" className="gap-2">
                View All Services
                <FontAwesomeIcon icon={faArrowRight} className="size-3" />
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20 sm:py-24 bg-muted/50">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-14">
            <Badge variant="secondary" className="mb-3">Testimonials</Badge>
            <h2 className="text-3xl font-serif font-bold tracking-tight">Love Notes from Our Couples</h2>
            <div className="gradient-divider w-24 mx-auto mt-4" />
          </div>
          <TestimonialCarousel items={testimonials} />
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 sm:py-24">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8 text-center">
          <FontAwesomeIcon icon={faHeart} className="size-10 text-primary mb-6" />
          <h2 className="text-3xl font-serif font-bold tracking-tight">Ready to Begin Your EverAfter?</h2>
          <p className="mt-4 text-muted-foreground text-lg max-w-xl mx-auto">
            Let&apos;s create the celebration you&apos;ve always dreamed of. Schedule your complimentary consultation today.
          </p>
          <div className="mt-8">
            <Link href="/contact" className="inline-flex">
              <Button size="lg" className="gap-2">
                <FontAwesomeIcon icon={faCalendarCheck} className="size-4" />
                Book Your Free Consultation
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
