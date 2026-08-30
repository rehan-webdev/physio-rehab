import type { LucideIcon } from "lucide-react";
import {
  BookOpen,
  ClipboardList,
  Gauge,
  MessagesSquare,
  Minus,
  UserCheck,
} from "lucide-react";
import { cn } from "../utils/cn";
import { Reveal, ScriptLabel, SectionTitle } from "./ui";

type Feature = { icon: LucideIcon; text: string; off?: boolean };

type Plan = {
  title: string;
  price: string;
  features: Feature[];
  featured?: boolean;
};

const plans: Plan[] = [
  {
    title: "Pain Management",
    price: "Comprehensive care",
    featured: true,
    features: [
      { icon: ClipboardList, text: "Targeted pain relief and management" },
      { icon: MessagesSquare, text: "Manual therapy and therapeutic exercises" },
      { icon: Gauge, text: "Personalized treatment for chronic pain" },
      { icon: BookOpen, text: "Progress monitoring and follow-up care" },
    ],
  },
  {
    title: "Sports Rehabilitation",
    price: "Athletic recovery",
    features: [
      { icon: ClipboardList, text: "Injury recovery and prevention" },
      { icon: MessagesSquare, text: "Performance optimization programs" },
      { icon: Gauge, text: "Sport-specific rehabilitation plans" },
      { icon: BookOpen, text: "Return-to-sport conditioning" },
    ],
  },
  {
    title: "Post-Surgery Recovery",
    price: "Surgical rehab",
    features: [
      { icon: ClipboardList, text: "Post-operative rehabilitation" },
      { icon: MessagesSquare, text: "Mobility and strength restoration" },
      { icon: Gauge, text: "Safe and progressive recovery plans" },
      { icon: UserCheck, text: "Expert guidance throughout recovery" },
    ],
  },
];

export default function Tariffs() {
  return (
    <section id="services" className="bg-light-aqua px-6 py-24 md:py-28">
      <ScriptLabel>Services</ScriptLabel>
      <SectionTitle>
        Professional rehabilitation services for <em className="italic">every condition</em>
      </SectionTitle>

      <div className="mx-auto mt-14 grid max-w-[980px] grid-cols-1 gap-5 md:grid-cols-3">
        {plans.map((plan, i) => (
          <Reveal key={plan.title} delay={0.1 + i * 0.12} className="h-full">
            <article
              className={cn(
                "flex h-full flex-col rounded-[22px] bg-pure-white p-7 ring-1 ring-dark-charcoal/5 transition-all duration-500 hover:-translate-y-2",
                plan.featured
                  ? "shadow-[0_34px_60px_-30px_rgba(7,91,99,0.45)] ring-primary-teal/25"
                  : "shadow-[0_24px_48px_-30px_rgba(7,91,99,0.35)]"
              )}
            >
              {plan.featured && (
                <span className="mb-4 inline-flex w-fit items-center rounded-full bg-primary-teal px-3.5 py-1.5 text-[9px] uppercase tracking-[0.22em] text-pure-white">
                  Most Requested
                </span>
              )}
              <h3 className="max-w-[220px] font-serif text-[19px] font-medium leading-snug text-dark-charcoal">
                {plan.title}
              </h3>

              <ul className="mt-6 space-y-3.5">
                {plan.features.map((f) => (
                  <li key={f.text} className="flex items-start gap-2.5">
                    <span className="mt-[1px] shrink-0 text-muted-gray">
                      <f.icon size={14} strokeWidth={1.6} />
                    </span>
                    <span className="text-[11px] leading-snug text-muted-gray">
                      {f.text}
                    </span>
                  </li>
                ))}
              </ul>

              <div className="mt-auto pt-8">
                <p className="text-center font-serif text-[24px] leading-none text-dark-charcoal">
                  {plan.price}
                </p>
                <a
                  href="https://wa.me/923211479830"
                  target="_blank"
                  rel="noreferrer"
                  className={cn(
                    "mx-auto mt-5 block w-fit rounded-full px-8 py-3 text-[10px] font-medium uppercase tracking-[0.24em] transition-all duration-300",
                    plan.featured
                      ? "bg-primary-teal text-pure-white shadow-[0_18px_30px_-14px_rgba(7,91,99,0.6)] hover:-translate-y-0.5 hover:bg-deep-teal"
                      : "border border-soft-teal text-primary-teal hover:border-primary-teal hover:bg-primary-teal hover:text-pure-white"
                  )}
                >
                  Book Now
                </a>
              </div>
            </article>
          </Reveal>
        ))}
      </div>

      <Reveal delay={0.3}>
        <div className="mx-auto mt-16 max-w-[960px] rounded-[28px] border border-soft-teal bg-pure-white/60 p-6 md:p-8">
          <h3 className="text-center font-serif text-[26px] text-dark-charcoal">
            Specialized Rehabilitation Services
          </h3>
          <ul className="mt-6 grid gap-3 text-center text-[12px] text-muted-gray sm:grid-cols-2 lg:grid-cols-4">
            <li>Back & Neck Pain</li>
            <li>Joint Rehabilitation</li>
            <li>Neurological Rehab</li>
            <li>Pediatric Physiotherapy</li>
            <li>Geriatric Care</li>
            <li>Orthopedic Rehab</li>
            <li>Cardiac Rehabilitation</li>
            <li>Respiratory Therapy</li>
            <li>Women's Health</li>
            <li>Ergonomic Assessment</li>
            <li>Posture Correction</li>
            <li>Balance Training</li>
          </ul>
        </div>
      </Reveal>
    </section>
  );
}
