import type { Metadata } from "next";
import Link from "next/link";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faCheck, faHeart } from "@fortawesome/free-solid-svg-icons";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";

export const metadata: Metadata = {
  title: "Pricing",
  description:
    "Transparent pricing for wedding planning, day-of coordination, corporate events, and event styling. Packages start at $1,800.",
};

const plans = [
  {
    name: "Day-of Coordination",
    price: "$1,800",
    tag: "Most Popular for Weddings",
    features: [
      "Pre-wedding consultation (4-6 weeks out)",
      "Vendor confirmations & timeline",
      "Rehearsal coordination (1 hour)",
      "Up to 12 hours on-site coverage",
      "Setup & breakdown oversight",
      "Emergency kit provided",
    ],
  },
  {
    name: "Partial Planning",
    price: "$4,500",
    tag: "Best for Couples With a Head Start",
    features: [
      "Monthly planning meetings (6+ months)",
      "Vendor recommendations & negotiation",
      "Design & decor consultation",
      "Budget review & tracking",
      "Final month coordination",
      "Lead planner on wedding day (10 hrs)",
    ],
  },
  {
    name: "Full Wedding Planning",
    price: "$8,500",
    tag: "Complete Peace of Mind",
    features: [
      "Unlimited consultations & check-ins",
      "Venue research & site visits",
      "Full vendor sourcing & negotiation",
      "Custom design concept & mood board",
      "Budget creation & management",
      "12-month planning timeline",
      "Lead planner + assistant on wedding day",
      "Rehearsal dinner coordination",
    ],
  },
  {
    name: "Corporate Events",
    price: "Custom",
    tag: "Tailored to Your Brand",
    features: [
      "Venue sourcing & contract negotiation",
      "Brand-integrated event design",
      "AV & production management",
      "Catering & menu curation",
      "Guest registration systems",
      "Post-event reporting",
      "Dedicated event manager on-site",
    ],
  },
];

export default function PricingPage() {
  return (
    <section className="py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-14">
          <Badge variant="secondary" className="mb-3">Pricing</Badge>
          <h1 className="text-4xl font-serif font-bold tracking-tight">Transparent, Elegant Pricing</h1>
          <p className="mt-4 text-muted-foreground max-w-2xl mx-auto">
            Every celebration is unique — our packages provide a foundation, and we customize from there. No hidden fees, no surprises.
          </p>
          <div className="gradient-divider w-24 mx-auto mt-6" />
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {plans.map((plan) => (
            <Card key={plan.name} className="glass-card flex flex-col">
              <CardHeader>
                <Badge variant="secondary" className="w-fit mb-2">{plan.tag}</Badge>
                <CardTitle className="text-xl">{plan.name}</CardTitle>
                <div className="mt-2">
                  <span className="text-3xl font-bold text-primary">{plan.price}</span>
                  {plan.price !== "Custom" && <span className="text-sm text-muted-foreground"> starting</span>}
                </div>
              </CardHeader>
              <CardContent className="flex-1">
                <ul className="space-y-2.5">
                  {plan.features.map((f, i) => (
                    <li key={i} className="flex items-start gap-2.5 text-sm">
                      <FontAwesomeIcon icon={faCheck} className="size-3 text-primary mt-0.5 flex-shrink-0" />
                      <span className="text-muted-foreground">{f}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          ))}
        </div>

        <Separator className="my-16" />

        <div className="text-center">
          <FontAwesomeIcon icon={faHeart} className="size-8 text-primary mb-4" />
          <h2 className="text-2xl font-serif font-bold mb-3">Let&apos;s Build Your Custom Package</h2>
          <p className="text-muted-foreground mb-6 max-w-lg mx-auto">
            Every celebration has unique needs. Schedule a complimentary consultation and we&apos;ll create a tailored proposal.
          </p>
          <Link href="/contact" className="inline-flex">
            <Button size="lg">Get Your Custom Quote</Button>
          </Link>
        </div>
      </div>
    </section>
  );
}
