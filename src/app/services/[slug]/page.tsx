import type { Metadata } from "next";
import Link from "next/link";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faCheck, faArrowLeft, faCalendarCheck } from "@fortawesome/free-solid-svg-icons";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { services } from "@/lib/data";

export function generateStaticParams() {
  return services.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const service = services.find((s) => s.slug === slug);
  if (!service) return { title: "Not Found" };
  return {
    title: service.title,
    description: service.description,
  };
}

export default async function ServicePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const service = services.find((s) => s.slug === slug);

  if (!service) {
    return (
      <section className="py-20">
        <div className="mx-auto max-w-xl px-4 text-center">
          <div className="text-8xl font-bold text-slate-200 mb-4">404</div>
          <h1 className="text-2xl font-bold">Service Not Found</h1>
          <p className="text-muted-foreground mt-2 mb-8">We couldn&apos;t find that service. It may have been moved or removed.</p>
          <Link href="/services" className="inline-flex">
            <Button>View All Services</Button>
          </Link>
        </div>
      </section>
    );
  }

  return (
    <section className="py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Back link */}
        <Link href="/services" className="inline-flex items-center gap-1.5 text-sm text-muted-foreground hover:text-primary mb-8 transition-colors">
          <FontAwesomeIcon icon={faArrowLeft} className="size-3" />
          Back to Services
        </Link>

        {/* Hero */}
        <div className="grid lg:grid-cols-2 gap-12 items-start mb-16">
          <div>
            <Badge variant="secondary" className="mb-4">{service.title}</Badge>
            <h1 className="text-3xl sm:text-4xl font-serif font-bold tracking-tight mb-4">{service.tagline}</h1>
            <p className="text-muted-foreground leading-relaxed mb-6">{service.description}</p>
            <Link href="/contact" className="inline-flex">
              <Button size="lg" className="gap-2">
                <FontAwesomeIcon icon={faCalendarCheck} className="size-4" />
                Inquire About This Service
              </Button>
            </Link>
          </div>
          <div className="w-full h-64 sm:h-80 bg-muted rounded-xl overflow-hidden">
            <img src={service.image} alt={service.title} className="w-full h-full object-cover" />
          </div>
        </div>

        <Separator className="my-12" />

        {/* Features & Includes */}
        <div className="grid md:grid-cols-2 gap-8">
          <Card className="glass-card">
            <CardHeader>
              <CardTitle className="text-lg">What&apos;s Included</CardTitle>
            </CardHeader>
            <CardContent>
              <ul className="space-y-3">
                {service.features.map((f, i) => (
                  <li key={i} className="flex items-start gap-3 text-sm">
                    <FontAwesomeIcon icon={faCheck} className="size-3.5 text-primary mt-0.5 flex-shrink-0" />
                    <span>{f}</span>
                  </li>
                ))}
              </ul>
            </CardContent>
          </Card>

          <Card className="glass-card">
            <CardHeader>
              <CardTitle className="text-lg">Package Details</CardTitle>
            </CardHeader>
            <CardContent>
              <ul className="space-y-3">
                {service.includes.map((inc, i) => (
                  <li key={i} className="flex items-start gap-3 text-sm">
                    <FontAwesomeIcon icon={faCheck} className="size-3.5 text-primary mt-0.5 flex-shrink-0" />
                    <span>{inc}</span>
                  </li>
                ))}
              </ul>
            </CardContent>
          </Card>
        </div>

        {/* CTA */}
        <div className="mt-16 text-center">
          <Separator className="mb-12" />
          <h2 className="text-2xl font-serif font-bold mb-4">Ready to Get Started?</h2>
          <p className="text-muted-foreground mb-6 max-w-lg mx-auto">
            Let&apos;s discuss how we can bring your vision to life with {service.title.toLowerCase()}.
          </p>
          <Link href="/contact" className="inline-flex">
            <Button size="lg" className="gap-2">
              <FontAwesomeIcon icon={faCalendarCheck} className="size-4" />
              Schedule Your Consultation
            </Button>
          </Link>
        </div>
      </div>
    </section>
  );
}
