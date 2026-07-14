import type { Metadata } from "next";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faHeart,
  faUsers,
  faGem,
  faLeaf,
  faStar,
} from "@fortawesome/free-solid-svg-icons";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Meet the EverAfter team — passionate wedding planners and event designers dedicated to crafting timeless, elegant celebrations in the Bay Area.",
};

const values = [
  {
    icon: faHeart,
    title: "Heart-Centered Planning",
    desc: "We believe every celebration should reflect the people at its center. We listen deeply and design from a place of authenticity.",
  },
  {
    icon: faGem,
    title: "Uncompromising Quality",
    desc: "From venue selection to the final send-off, every detail meets our exacting standards. We partner only with top-tier vendors.",
  },
  {
    icon: faUsers,
    title: "Relationship First",
    desc: "Our couples become family. We build trust through transparent communication, genuine care, and unwavering support.",
  },
  {
    icon: faLeaf,
    title: "Sustainable Celebrations",
    desc: "We prioritize eco-friendly practices: local sourcing, zero-waste options, and charitable leftover donation programs.",
  },
];

const team = [
  {
    name: "Isabella Chen",
    role: "Founder & Lead Planner",
    bio: "With 15+ years in luxury event production, Isabella has orchestrated celebrations at iconic venues from Napa to Tuscany.",
  },
  {
    name: "Marcus Rivera",
    role: "Creative Director",
    bio: "A former floral designer turned event stylist, Marcus brings an artist's eye to every tablescape, installation, and detail.",
  },
  {
    name: "Priya Patel",
    role: "Senior Coordinator",
    bio: "Priya's superpower is calm under pressure — she's managed 200+ weddings and handles logistics with grace and precision.",
  },
];

export default function AboutPage() {
  return (
    <section className="py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-14">
          <Badge variant="secondary" className="mb-3">Our Story</Badge>
          <h1 className="text-4xl font-serif font-bold tracking-tight">Crafting Celebrations Since 2012</h1>
          <div className="gradient-divider w-24 mx-auto mt-4" />
        </div>

        {/* Story */}
        <div className="max-w-3xl mx-auto mb-20">
          <p className="text-lg text-muted-foreground leading-relaxed text-center">
            EverAfter was born from a simple belief: every love story deserves to be celebrated beautifully.
            Founded by Isabella Chen in 2012, what began as a boutique wedding planning studio in San Francisco
            has grown into a full-service event design house trusted by over 350 couples and brands.
          </p>
          <p className="mt-4 text-muted-foreground leading-relaxed text-center">
            We've planned celebrations in vineyard estates, rooftop terraces, beachside resorts, and historic
            ballrooms. No two events are alike — because no two love stories are alike. Our approach combines
            meticulous logistics with creative vision, ensuring every celebration is as seamless as it is stunning.
          </p>
        </div>

        <Separator className="mb-20" />

        {/* Values */}
        <div className="mb-20">
          <h2 className="text-2xl font-serif font-bold text-center mb-10">What We Stand For</h2>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {values.map((v) => (
              <Card key={v.title} className="glass-card text-center">
                <CardHeader>
                  <div className="flex size-12 items-center justify-center rounded-full bg-primary/10 text-primary mx-auto mb-3">
                    <FontAwesomeIcon icon={v.icon} className="size-5" />
                  </div>
                  <CardTitle className="text-base">{v.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription>{v.desc}</CardDescription>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Team */}
        <div>
          <h2 className="text-2xl font-serif font-bold text-center mb-10">Meet the Team</h2>
          <div className="grid gap-8 sm:grid-cols-3 max-w-4xl mx-auto">
            {team.map((t) => (
              <div key={t.name} className="text-center">
                <div className="w-32 h-32 mx-auto mb-4 rounded-full bg-gradient-to-br from-primary/20 via-secondary/20 to-accent/20 flex items-center justify-center">
                  <FontAwesomeIcon icon={faStar} className="size-10 text-primary/50" />
                </div>
                <h3 className="font-semibold text-base">{t.name}</h3>
                <p className="text-xs text-primary font-medium mb-2">{t.role}</p>
                <p className="text-sm text-muted-foreground">{t.bio}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
