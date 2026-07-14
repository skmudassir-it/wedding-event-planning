import type { Metadata } from "next";
import Link from "next/link";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faArrowRight } from "@fortawesome/free-solid-svg-icons";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { services } from "@/lib/data";

export const metadata: Metadata = {
  title: "Our Services",
  description:
    "Comprehensive wedding planning, day-of coordination, corporate events, destination weddings, elopements, and event styling services by EverAfter.",
};

export default function ServicesPage() {
  return (
    <section className="py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-14">
          <Badge variant="secondary" className="mb-3">Our Services</Badge>
          <h1 className="text-4xl font-serif font-bold tracking-tight">Tailored Planning for Every Occasion</h1>
          <p className="mt-4 text-muted-foreground max-w-2xl mx-auto">
            From full-scale wedding production to intimate elopements and corporate galas, we bring passion and precision to every event we touch.
          </p>
          <div className="gradient-divider w-24 mx-auto mt-6" />
        </div>

        <div className="grid gap-8 sm:grid-cols-2">
          {services.map((service) => (
            <Link key={service.slug} href={`/services/${service.slug}`}>
              <Card className="glass-card h-full transition-shadow hover:shadow-lg overflow-hidden group cursor-pointer">
                <div className="flex flex-col sm:flex-row">
                  <div className="w-full sm:w-48 h-40 sm:h-auto bg-muted flex-shrink-0 overflow-hidden">
                    <img src={service.image} alt={service.title} className="w-full h-full object-cover transition-transform group-hover:scale-105" />
                  </div>
                  <div className="flex-1 p-6">
                    <div className="flex items-center gap-3 mb-3">
                      <div className="flex size-10 items-center justify-center rounded-xl bg-primary/10 text-primary group-hover:bg-primary group-hover:text-primary-foreground transition-colors flex-shrink-0">
                        <FontAwesomeIcon icon={service.icon} className="size-4" />
                      </div>
                      <CardTitle className="text-lg">{service.title}</CardTitle>
                    </div>
                    <CardDescription className="text-sm mb-3">{service.tagline}</CardDescription>
                    <p className="text-xs text-muted-foreground line-clamp-2">{service.description}</p>
                    <div className="mt-4 flex items-center gap-1 text-xs text-primary font-medium group-hover:gap-2 transition-all">
                      Learn more
                      <FontAwesomeIcon icon={faArrowRight} className="size-2.5" />
                    </div>
                  </div>
                </div>
              </Card>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
