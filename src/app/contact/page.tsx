"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faHeart, faPaperPlane, faCheckCircle, faPhone, faEnvelope } from "@fortawesome/free-solid-svg-icons";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Separator } from "@/components/ui/separator";

const formSchema = z.object({
  name: z.string().min(2, "Name is required"),
  email: z.string().email("Valid email required"),
  phone: z.string().min(10, "Phone number required"),
  eventType: z.string().min(1, "Please select an event type"),
  date: z.string().optional(),
  guests: z.string().optional(),
  message: z.string().min(10, "Please tell us a bit more"),
});

type FormData = z.infer<typeof formSchema>;

export default function ContactPage() {
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const { register, handleSubmit, formState: { errors }, setValue } = useForm<FormData>({
    resolver: zodResolver(formSchema),
  });

  const onSubmit = async (data: FormData) => {
    setLoading(true);
    try {
      const res = await fetch("/api/quote", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      if (res.ok) setSubmitted(true);
    } finally {
      setLoading(false);
    }
  };

  if (submitted) {
    return (
      <section className="py-20 sm:py-24">
        <div className="mx-auto max-w-lg px-4 text-center">
          <FontAwesomeIcon icon={faCheckCircle} className="size-16 text-primary mb-6" />
          <h1 className="text-3xl font-serif font-bold mb-3">Thank You!</h1>
          <p className="text-muted-foreground mb-8">
            Your inquiry has been received. We&apos;ll reach out within 24 hours to schedule your complimentary consultation.
          </p>
          <Button onClick={() => setSubmitted(false)} variant="outline">Send Another Message</Button>
        </div>
      </section>
    );
  }

  return (
    <section className="py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-14">
          <Badge variant="secondary" className="mb-3">Contact</Badge>
          <h1 className="text-4xl font-serif font-bold tracking-tight">Let&apos;s Create Your EverAfter</h1>
          <p className="mt-4 text-muted-foreground max-w-2xl mx-auto">
            Whether you&apos;re planning a wedding, corporate event, or social gathering, we&apos;d love to hear from you.
            Fill out the form below and we&apos;ll be in touch within 24 hours.
          </p>
          <div className="gradient-divider w-24 mx-auto mt-6" />
        </div>

        <div className="grid lg:grid-cols-3 gap-10">
          {/* Contact Info */}
          <div className="space-y-6">
            <Card className="glass-card">
              <CardHeader>
                <CardTitle className="text-lg">Contact Info</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4 text-sm">
                <div className="flex items-center gap-3">
                  <FontAwesomeIcon icon={faPhone} className="size-4 text-primary" />
                  <span>(555) 234-5678</span>
                </div>
                <div className="flex items-center gap-3">
                  <FontAwesomeIcon icon={faEnvelope} className="size-4 text-primary" />
                  <span>hello@everafterevents.com</span>
                </div>
              </CardContent>
            </Card>
            <Card className="glass-card">
              <CardHeader>
                <CardTitle className="text-lg">Office Hours</CardTitle>
              </CardHeader>
              <CardContent className="space-y-2 text-sm text-muted-foreground">
                <p>Mon–Fri: 9:00 AM – 6:00 PM</p>
                <p>Sat: 10:00 AM – 4:00 PM</p>
                <p>Sun: By appointment only</p>
              </CardContent>
            </Card>
          </div>

          {/* Form */}
          <div className="lg:col-span-2">
            <Card className="glass-card">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <FontAwesomeIcon icon={faHeart} className="size-4 text-primary" />
                  Tell Us About Your Event
                </CardTitle>
                <CardDescription>All fields marked with * are required.</CardDescription>
              </CardHeader>
              <CardContent>
                <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
                  <div className="grid sm:grid-cols-2 gap-4">
                    <div>
                      <Input placeholder="Full Name *" {...register("name")} />
                      {errors.name && <p className="text-xs text-red-500 mt-1">{errors.name.message}</p>}
                    </div>
                    <div>
                      <Input placeholder="Email Address *" type="email" {...register("email")} />
                      {errors.email && <p className="text-xs text-red-500 mt-1">{errors.email.message}</p>}
                    </div>
                  </div>
                  <div className="grid sm:grid-cols-2 gap-4">
                    <div>
                      <Input placeholder="Phone Number *" {...register("phone")} />
                      {errors.phone && <p className="text-xs text-red-500 mt-1">{errors.phone.message}</p>}
                    </div>
                    <div>
                      <Select onValueChange={(v: string | null) => setValue("eventType", v || "")}>
                        <SelectTrigger>
                          <SelectValue placeholder="Event Type *" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="wedding">Wedding</SelectItem>
                          <SelectItem value="corporate">Corporate Event</SelectItem>
                          <SelectItem value="social">Social Gathering</SelectItem>
                          <SelectItem value="elopement">Elopement</SelectItem>
                          <SelectItem value="other">Other</SelectItem>
                        </SelectContent>
                      </Select>
                      {errors.eventType && <p className="text-xs text-red-500 mt-1">{errors.eventType.message}</p>}
                    </div>
                  </div>
                  <div className="grid sm:grid-cols-2 gap-4">
                    <Input placeholder="Preferred Date (optional)" type="date" {...register("date")} />
                    <Input placeholder="Estimated Guests (optional)" {...register("guests")} />
                  </div>
                  <div>
                    <Textarea placeholder="Tell us about your vision... *" rows={5} {...register("message")} />
                    {errors.message && <p className="text-xs text-red-500 mt-1">{errors.message.message}</p>}
                  </div>
                  <Button type="submit" size="lg" className="w-full gap-2" disabled={loading}>
                    <FontAwesomeIcon icon={faPaperPlane} className="size-4" />
                    {loading ? "Sending..." : "Send Inquiry"}
                  </Button>
                </form>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
}
