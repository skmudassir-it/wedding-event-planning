import type { IconDefinition } from "@fortawesome/free-solid-svg-icons";
import {
  faHeart,
  faCalendarCheck,
  faBuilding,
  faChampagneGlasses,
  faGift,
  faRing,
  faCamera,
  faMusic,
  faUtensils,
} from "@fortawesome/free-solid-svg-icons";

export interface ServiceItem {
  slug: string;
  title: string;
  tagline: string;
  description: string;
  icon: IconDefinition;
  image: string;
  features: string[];
  includes: string[];
}

export const services: ServiceItem[] = [
  {
    slug: "full-wedding-planning",
    title: "Full Wedding Planning",
    tagline: "Your dream wedding, meticulously orchestrated",
    description:
      "From the moment you say 'yes' to the final send-off, our comprehensive planning package covers every detail. We handle venue selection, vendor coordination, design conception, budget management, and timeline orchestration so you can savor the journey stress-free.",
    icon: faHeart,
    image: "/images/services/full-wedding-planning.jpg",
    features: [
      "Unlimited consultations & check-ins",
      "Venue research & site visits",
      "Full vendor sourcing & negotiation",
      "Custom design concept & mood board",
      "Budget creation & tracking",
      "Timeline & production schedule",
      "RSVP & guest list management",
      "Rehearsal dinner coordination",
    ],
    includes: [
      "Lead planner + assistant on wedding day",
      "12-month planning timeline",
      "Vendor referral network access",
      "Emergency kit & on-site problem solving",
    ],
  },
  {
    slug: "day-of-coordination",
    title: "Day-of Coordination",
    tagline: "Seamless execution when it matters most",
    description:
      "You've done the planning — we'll handle the execution. Our day-of coordination ensures your wedding day unfolds flawlessly, from vendor arrivals to the last dance. We step in 4-6 weeks before your date to tie up loose ends and run the show.",
    icon: faCalendarCheck,
    image: "/images/services/day-of-coordination.jpg",
    features: [
      "Pre-wedding consultation (4-6 weeks out)",
      "Vendor confirmation & timeline creation",
      "Rehearsal coordination (1 hour)",
      "Full day-of timeline management",
      "Vendor point-of-contact on wedding day",
      "Setup & breakdown oversight",
      "Emergency kit provided",
    ],
    includes: [
      "Up to 12 hours on-site coverage",
      "Detailed timeline distributed to all vendors",
      "Floor plan & layout management",
    ],
  },
  {
    slug: "partial-planning",
    title: "Partial Planning",
    tagline: "Expert guidance where you need it most",
    description:
      "Already have a venue and some vendors secured? Our partial planning service fills in the gaps with professional guidance, design support, and month-of coordination so nothing falls through the cracks.",
    icon: faRing,
    image: "/images/services/partial-planning.jpg",
    features: [
      "Monthly planning meetings (6+ months out)",
      "Vendor recommendations for remaining needs",
      "Design & decor consultation",
      "Budget review & adjustments",
      "Timeline development",
      "Final month coordination & vendor confirmations",
    ],
    includes: [
      "Lead planner on wedding day",
      "Up to 10 hours on-site coverage",
      "Access to preferred vendor list",
    ],
  },
  {
    slug: "corporate-events",
    title: "Corporate Events",
    tagline: "Polished, professional, and on-brand",
    description:
      "From product launches and galas to team retreats and holiday parties, we bring the same meticulous planning to corporate events. Every detail aligns with your brand identity while creating memorable experiences for your guests.",
    icon: faBuilding,
    image: "/images/services/corporate-events.jpg",
    features: [
      "Venue sourcing & contract negotiation",
      "Brand-integrated event design",
      "AV & production management",
      "Catering & menu curation",
      "Guest registration & check-in systems",
      "Run-of-show & speaker management",
      "Post-event reporting & feedback",
    ],
    includes: [
      "Dedicated event manager",
      "On-site coordination team",
      "Vendor management & logistics",
    ],
  },
  {
    slug: "social-gatherings",
    title: "Social Gatherings",
    tagline: "Life's milestones, beautifully celebrated",
    description:
      "Birthdays, anniversaries, baby showers, engagement parties — every celebration deserves to be extraordinary. We design and execute intimate to mid-size social gatherings that reflect your personality and delight your guests.",
    icon: faChampagneGlasses,
    image: "/images/services/social-gatherings.jpg",
    features: [
      "Theme & design concept development",
      "Venue & vendor sourcing",
      "Custom decor & styling",
      "Entertainment booking",
      "Catering coordination",
      "Timeline & run-of-show management",
    ],
    includes: [
      "Event manager on-site",
      "Setup & breakdown crew",
      "Customized planning timeline",
    ],
  },
  {
    slug: "destination-weddings",
    title: "Destination Weddings",
    tagline: "Your love story, anywhere in the world",
    description:
      "Dreaming of a Tuscan villa, a Caribbean beach, or a Napa vineyard wedding? We specialize in destination celebrations, handling travel logistics, local vendor relationships, and cultural considerations so you and your guests enjoy a seamless experience.",
    icon: faGift,
    image: "/images/services/destination-weddings.jpg",
    features: [
      "Destination research & venue scouting",
      "Travel & accommodation coordination",
      "Local vendor sourcing & management",
      "Welcome party & farewell brunch planning",
      "Guest experience & itinerary design",
      "Cultural & legal requirement guidance",
    ],
    includes: [
      "Lead planner + local coordinator",
      "Pre-wedding site visit (1 trip)",
      "24/7 on-site support for wedding weekend",
    ],
  },
  {
    slug: "elopements",
    title: "Intimate Elopements",
    tagline: "Small, stunning, and deeply personal",
    description:
      "For couples who want an intimate, meaningful ceremony without the large-scale production. We curate breathtaking micro-weddings and elopements for 2-20 guests — focusing on what truly matters: your love and commitment.",
    icon: faHeart,
    image: "/images/services/elopements.jpg",
    features: [
      "Intimate venue & location scouting",
      "Officiant & photographer coordination",
      "Floral & personal floral design",
      "Vow writing guidance",
      "Champagne toast & cake curation",
      "Optional: intimate dinner reception",
    ],
    includes: [
      "Planner on-site for ceremony",
      "Up to 6 hours coverage",
      "Custom elopement timeline",
    ],
  },
  {
    slug: "event-styling",
    title: "Event Styling & Design",
    tagline: "Visual storytelling for your celebration",
    description:
      "Our design studio transforms spaces into breathtaking experiences. From floral installations and tablescapes to lighting design and signage, we create cohesive, magazine-worthy aesthetics that tell your unique story.",
    icon: faCamera,
    image: "/images/services/event-styling.jpg",
    features: [
      "Design concept & mood board creation",
      "Color palette & material curation",
      "Floral design & installation",
      "Tablescape & place setting design",
      "Lighting design & ambiance",
      "Custom signage & stationery",
      "Rental selection & management",
    ],
    includes: [
      "Lead designer + styling team",
      "Rental procurement & returns",
      "On-site installation & breakdown",
    ],
  },
];
