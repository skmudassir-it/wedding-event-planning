import type { Metadata } from "next";
import Link from "next/link";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faHeart, faChevronDown } from "@fortawesome/free-solid-svg-icons";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

export const metadata: Metadata = {
  title: "FAQ",
  description: "Frequently asked questions about EverAfter's wedding planning, event coordination, pricing, and process.",
};

const faqs = [
  {
    q: "How far in advance should we book our wedding planner?",
    a: "We recommend booking 12–18 months in advance for full planning, especially for peak-season dates (May–October). For partial planning or day-of coordination, 6–9 months is ideal. That said, we've planned beautiful weddings in as little as 3 months — reach out and we'll find a way!",
  },
  {
    q: "Do you travel for destination weddings?",
    a: "Absolutely! We've planned celebrations in Napa, Carmel, Tahoe, and internationally. Travel fees vary by location and are outlined in our custom proposal. We work with local vendors at every destination to ensure seamless execution.",
  },
  {
    q: "What's the difference between full planning and partial planning?",
    a: "Full planning covers every aspect from venue search to the final send-off — we're with you the entire journey (12+ months). Partial planning is for couples who've already secured a venue and key vendors but need professional guidance to fill in the gaps and coordinate the final months.",
  },
  {
    q: "How does day-of coordination work if we've already planned everything?",
    a: "We step in 4–6 weeks before your wedding to review all contracts, create a master timeline, confirm vendors, and run the rehearsal. On your wedding day, we're the single point of contact — handling setup, vendor arrivals, timeline management, and any hiccups so you can be fully present.",
  },
  {
    q: "Do you offer payment plans?",
    a: "Yes! We offer flexible payment schedules tailored to each package. Typically, a 30% deposit secures your date, with the remaining balance spread across monthly installments leading up to your event.",
  },
  {
    q: "What's your cancellation or postponement policy?",
    a: "We understand that life happens. Deposits are non-refundable but can be applied to a rescheduled date within 12 months, subject to availability. Full details are outlined in your contract.",
  },
  {
    q: "Can we meet the team before committing?",
    a: "Of course! We offer a complimentary 60-minute consultation — in person or via video call — to understand your vision, answer questions, and see if we're the right fit. No pressure, no obligation.",
  },
  {
    q: "Do you handle corporate events differently from weddings?",
    a: "Yes — corporate events have different priorities: brand alignment, AV production, run-of-show precision, and executive-level communication. Our corporate team brings experience from tech, nonprofit, and agency event production.",
  },
  {
    q: "What's included in your 'emergency kit'?",
    a: "Our day-of kit carries everything from fashion tape and stain remover to sewing kits, safety pins, aspirin, phone chargers, and backup florals. If something goes wrong, we've probably got a fix.",
  },
];

export default function FAQPage() {
  return (
    <section className="py-20 sm:py-24">
      <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-14">
          <Badge variant="secondary" className="mb-3">FAQ</Badge>
          <h1 className="text-4xl font-serif font-bold tracking-tight">Frequently Asked Questions</h1>
          <div className="gradient-divider w-24 mx-auto mt-4" />
        </div>

        <div className="space-y-3">
          {faqs.map((faq, i) => (
            <details key={i} className="glass-card group p-0 overflow-hidden">
              <summary className="cursor-pointer list-none p-5 font-medium flex items-center justify-between text-sm">
                {faq.q}
                <FontAwesomeIcon icon={faChevronDown} className="size-3.5 text-muted-foreground transition-transform group-open:rotate-180 flex-shrink-0 ml-3" />
              </summary>
              <p className="px-5 pb-5 text-muted-foreground text-sm leading-relaxed">{faq.a}</p>
            </details>
          ))}
        </div>

        <div className="text-center mt-14">
          <p className="text-muted-foreground mb-4">Still have questions? We&apos;d love to chat.</p>
          <Link href="/contact" className="inline-flex">
            <Button className="gap-2">
              <FontAwesomeIcon icon={faHeart} className="size-3" />
              Get in Touch
            </Button>
          </Link>
        </div>
      </div>
    </section>
  );
}
