import { ArrowUpRight, Mail, MapPin, MessageCircle, UserRound, Globe } from "lucide-react";
import { SiWhatsapp, SiInstagram } from "react-icons/si";
import { Reveal, ScriptLabel, SectionTitle } from "./ui";

const details = [
  {
    label: "Clinic",
    value: "Physio Rehab Clinic",
    icon: UserRound,
  },
  {
    label: "Profession",
    value: "Physical Therapist",
    icon: MessageCircle,
  },
  {
    label: "Specialization",
    value: "Physical Therapy & Rehabilitation",
    icon: MapPin,
  },
  {
    label: "Location",
    value: "Qadirpur Ran, Punjab, Pakistan",
    icon: Globe,
  },
];

export default function Contact() {
  return (
    <section id="contact" className="px-6 pb-28 pt-8 md:pb-32">
      <ScriptLabel>Contact</ScriptLabel>
      <SectionTitle>
        Let's start your <em className="italic">recovery journey</em>
      </SectionTitle>

      <div className="mx-auto mt-12 grid max-w-[1100px] gap-8 lg:grid-cols-[0.95fr_1.05fr]">
        <Reveal className="h-full">
          <div className="h-full rounded-[28px] bg-primary-teal p-8 text-pure-white shadow-[0_30px_60px_-30px_rgba(7,91,99,0.7)] md:p-10">
            <p className="text-[14px] uppercase tracking-[0.25em] text-pure-white/70">
              Get in touch
            </p>
            <h3 className="mt-4 font-serif text-[32px] leading-tight md:text-[38px]">
              Have a question or ready to begin?
            </h3>
            <p className="mt-5 max-w-[420px] text-[14px] leading-[1.9] text-pure-white/80">
              Contact Physio Rehab Clinic for personalized physical therapy and rehabilitation.
            </p>

            <div className="mt-8 space-y-5">
              {details.map(({ label, value, icon: Icon }) => (
                <div key={label} className="flex items-start gap-3 rounded-2xl border border-white/15 bg-white/5 p-4">
                  <span className="mt-0.5 grid h-9 w-9 place-items-center rounded-full bg-white/10 text-pure-white">
                    <Icon size={16} />
                  </span>
                  <div>
                    <p className="text-[10px] uppercase tracking-[0.2em] text-pure-white/60">{label}</p>
                    <p className="mt-1 text-[14px] leading-[1.7] text-pure-white">{value}</p>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-8 rounded-2xl border border-white/15 bg-white/5 p-6">
              <p className="text-[10px] uppercase tracking-[0.2em] text-pure-white/60 mb-4">Contact Information</p>
              <div className="space-y-3">
                <div className="flex items-center gap-3">
                  <span className="grid h-8 w-8 place-items-center rounded-full bg-white/10 text-pure-white flex-shrink-0">
                    <SiWhatsapp size={14} />
                  </span>
                  <a href="https://wa.me/923211479830" target="_blank" rel="noreferrer" className="text-[13px] text-pure-white hover:text-white transition-colors">
                    WhatsApp: 03211479830
                  </a>
                </div>

                <div className="flex items-center gap-3">
                  <span className="grid h-8 w-8 place-items-center rounded-full bg-white/10 text-pure-white flex-shrink-0">
                    <SiWhatsapp size={14} />
                  </span>
                  <a href="https://wa.me/923117461256" target="_blank" rel="noreferrer" className="text-[13px] text-pure-white hover:text-white transition-colors">
                    WhatsApp: 03117461256
                  </a>
                </div>

                <div className="flex items-center gap-3">
                  <span className="grid h-8 w-8 place-items-center rounded-full bg-white/10 text-pure-white flex-shrink-0">
                    <SiInstagram size={14} />
                  </span>
                  <div className="text-[13px]">
                    <a href="https://www.instagram.com/physiorehab.clinic/" target="_blank" rel="noreferrer" className="text-pure-white hover:text-white transition-colors">
                      @physiorehab.clinic
                    </a>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <span className="grid h-8 w-8 place-items-center rounded-full bg-white/10 text-pure-white flex-shrink-0">
                    <Globe size={14} />
                  </span>
                  <p className="text-[13px] text-pure-white">Your journey to a pain free life begins here ❤️</p>
                </div>
              </div>
            </div>
          </div>
        </Reveal>

        <Reveal delay={0.08} className="h-full">
          <div className="h-full rounded-[28px] border border-soft-teal bg-pure-white p-7 shadow-[0_24px_48px_-30px_rgba(7,91,99,0.35)] md:p-8">
            <p className="text-[14px] uppercase tracking-[0.25em] text-muted-gray">Appointment form</p>
            <h3 className="mt-4 font-serif text-[28px] text-dark-charcoal">Book your appointment</h3>

            <form className="mt-7 grid gap-4 md:grid-cols-2">
              <label className="flex flex-col gap-2 text-[11px] uppercase tracking-[0.18em] text-muted-gray">
                Name
                <input className="rounded-2xl border border-soft-teal bg-off-white px-4 py-3 text-[13px] normal-case tracking-normal text-dark-charcoal outline-none focus:border-primary-teal" placeholder="Enter your name" />
              </label>
              <label className="flex flex-col gap-2 text-[11px] uppercase tracking-[0.18em] text-muted-gray">
                Age
                <input className="rounded-2xl border border-soft-teal bg-off-white px-4 py-3 text-[13px] normal-case tracking-normal text-dark-charcoal outline-none focus:border-primary-teal" placeholder="Your age" />
              </label>
              <label className="flex flex-col gap-2 text-[11px] uppercase tracking-[0.18em] text-muted-gray">
                Gender
                <input className="rounded-2xl border border-soft-teal bg-off-white px-4 py-3 text-[13px] normal-case tracking-normal text-dark-charcoal outline-none focus:border-primary-teal" placeholder="Male / Female / Other" />
              </label>
              <label className="flex flex-col gap-2 text-[11px] uppercase tracking-[0.18em] text-muted-gray">
                City/Country
                <input className="rounded-2xl border border-soft-teal bg-off-white px-4 py-3 text-[13px] normal-case tracking-normal text-dark-charcoal outline-none focus:border-primary-teal" placeholder="City / country" />
              </label>
              <label className="flex flex-col gap-2 text-[11px] uppercase tracking-[0.18em] text-muted-gray">
                Phone Number
                <input className="rounded-2xl border border-soft-teal bg-off-white px-4 py-3 text-[13px] normal-case tracking-normal text-dark-charcoal outline-none focus:border-primary-teal" placeholder="Your phone number" />
              </label>
              <label className="flex flex-col gap-2 text-[11px] uppercase tracking-[0.18em] text-muted-gray">
                WhatsApp Number
                <input className="rounded-2xl border border-soft-teal bg-off-white px-4 py-3 text-[13px] normal-case tracking-normal text-dark-charcoal outline-none focus:border-primary-teal" placeholder="Your WhatsApp number" />
              </label>
              <label className="flex flex-col gap-2 text-[11px] uppercase tracking-[0.18em] text-muted-gray md:col-span-2">
                Pain/Condition
                <input className="rounded-2xl border border-soft-teal bg-off-white px-4 py-3 text-[13px] normal-case tracking-normal text-dark-charcoal outline-none focus:border-primary-teal" placeholder="Back pain, knee injury, post-surgery, etc." />
              </label>
              <label className="flex flex-col gap-2 text-[11px] uppercase tracking-[0.18em] text-muted-gray md:col-span-2">
                Medical History (if any)
                <input className="rounded-2xl border border-soft-teal bg-off-white px-4 py-3 text-[13px] normal-case tracking-normal text-dark-charcoal outline-none focus:border-primary-teal" placeholder="Add any conditions or medications" />
              </label>
              <label className="flex flex-col gap-2 text-[11px] uppercase tracking-[0.18em] text-muted-gray md:col-span-2">
                How did you hear about us?
                <input className="rounded-2xl border border-soft-teal bg-off-white px-4 py-3 text-[13px] normal-case tracking-normal text-dark-charcoal outline-none focus:border-primary-teal" placeholder="Instagram, referral, etc." />
              </label>

              <div className="md:col-span-2 mt-2 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                <p className="text-[11px] leading-[1.8] text-muted-gray">
                  Our team will contact you regarding your appointment.
                </p>
                <a
                  href="https://wa.me/923211479830"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-full bg-primary-teal px-7 py-[14px] text-[10px] uppercase tracking-[0.22em] text-pure-white transition-all duration-300 hover:-translate-y-0.5 hover:bg-deep-teal"
                >
                  Book Appointment
                  <ArrowUpRight size={14} />
                </a>
              </div>
            </form>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
