"use client";

import { useState } from "react";
import type { Metadata } from "next";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faHeart } from "@fortawesome/free-solid-svg-icons";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

const allProjects = [
  {
    category: "weddings",
    title: "Romantic Vineyard Wedding",
    location: "Napa Valley, CA",
    guests: "180 guests",
    desc: "A Tuscan-inspired celebration with olive branch installations, string lighting, and a four-course farm-to-table dinner.",
    image: "/images/projects/vineyard-wedding.jpg",
  },
  {
    category: "weddings",
    title: "Modern City Hall Elopement",
    location: "San Francisco, CA",
    guests: "12 guests",
    desc: "An intimate ceremony at City Hall followed by a rooftop champagne reception with panoramic skyline views.",
    image: "/images/projects/city-hall-elopement.jpg",
  },
  {
    category: "weddings",
    title: "Beachfront Boho Celebration",
    location: "Carmel-by-the-Sea, CA",
    guests: "120 guests",
    desc: "A barefoot ceremony on the sand with macramé backdrops, pampas grass arrangements, and a seafood bar.",
    image: "/images/projects/boho-beach-wedding.jpg",
  },
  {
    category: "corporate",
    title: "Tech Company Gala",
    location: "Silicon Valley, CA",
    guests: "500 guests",
    desc: "An immersive product launch gala with LED installations, interactive food stations, and a live performance.",
    image: "/images/projects/tech-gala.jpg",
  },
  {
    category: "corporate",
    title: "Holiday Celebration",
    location: "Palo Alto, CA",
    guests: "200 guests",
    desc: "A winter wonderland corporate holiday party with ice sculptures, hot cocoa bar, and live jazz ensemble.",
    image: "/images/projects/holiday-party.jpg",
  },
  {
    category: "social",
    title: "Garden Anniversary Brunch",
    location: "Sonoma, CA",
    guests: "60 guests",
    desc: "A sunlit garden brunch for a 25th anniversary with floral tablescapes, mimosa bar, and live acoustic duo.",
    image: "/images/projects/anniversary-brunch.jpg",
  },
  {
    category: "social",
    title: "Luxury Baby Shower",
    location: "Marin County, CA",
    guests: "45 guests",
    desc: "A pastel-toned baby shower with balloon installations, custom dessert table, and flower crown station.",
    image: "/images/projects/baby-shower.jpg",
  },
  {
    category: "weddings",
    title: "Garden Estate Wedding",
    location: "Woodside, CA",
    guests: "220 guests",
    desc: "A classic garden wedding with rose-covered arches, live string quartet, and a candlelit tented reception.",
    image: "/images/projects/garden-estate-wedding.jpg",
  },
  {
    category: "corporate",
    title: "Nonprofit Fundraiser Gala",
    location: "San Francisco, CA",
    guests: "350 guests",
    desc: "An elegant black-tie fundraiser with silent auction displays, donor recognition walls, and a three-course dinner.",
    image: "/images/projects/fundraiser-gala.jpg",
  },
];

export default function ProjectsPage() {
  const [filter, setFilter] = useState("all");

  const filtered = filter === "all" ? allProjects : allProjects.filter((p) => p.category === filter);

  return (
    <section className="py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-14">
          <Badge variant="secondary" className="mb-3">Portfolio</Badge>
          <h1 className="text-4xl font-serif font-bold tracking-tight">Featured Celebrations</h1>
          <p className="mt-4 text-muted-foreground max-w-2xl mx-auto">
            A curated selection of weddings, corporate events, and social gatherings we&apos;ve had the honor of bringing to life.
          </p>
          <div className="gradient-divider w-24 mx-auto mt-6" />
        </div>

        <Tabs defaultValue="all" onValueChange={(v: string | null) => setFilter(v || "all")} className="mb-10">
          <div className="flex justify-center">
            <TabsList>
              <TabsTrigger value="all">All</TabsTrigger>
              <TabsTrigger value="weddings">Weddings</TabsTrigger>
              <TabsTrigger value="corporate">Corporate</TabsTrigger>
              <TabsTrigger value="social">Social</TabsTrigger>
            </TabsList>
          </div>
        </Tabs>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((project, i) => (
            <div key={i} className="glass-card overflow-hidden group">
              <div className="w-full h-52 bg-muted overflow-hidden">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover transition-transform group-hover:scale-105"
                />
              </div>
              <div className="p-5">
                <Badge variant="secondary" className="mb-2 text-xs capitalize">{project.category}</Badge>
                <h3 className="font-semibold text-base mb-1">{project.title}</h3>
                <p className="text-xs text-muted-foreground mb-2">
                  {project.location} &bull; {project.guests}
                </p>
                <p className="text-sm text-muted-foreground leading-relaxed">{project.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
