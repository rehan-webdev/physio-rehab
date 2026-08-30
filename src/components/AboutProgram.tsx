import { CalendarCheck, Heart, Sparkles, Activity } from "lucide-react";
import { Reveal, ScriptLabel, SectionTitle } from "./ui";

const features = [
  {
    icon: CalendarCheck,
    text: "Pain Management",
  },
  {
    icon: Heart,
    text: "Sports Rehabilitation",
  },
  {
    icon: Activity,
    text: "Post-Surgery Recovery",
  },
  {
    icon: Sparkles,
    text: "General Wellness & Mobility",
  },
];

export default function AboutProgram() {
  return (
    <section id="about" className="px-6 pb-24 pt-16 md:pt-20">
      <ScriptLabel>About Us</ScriptLabel>
      <SectionTitle>
        Physio Rehab Clinic — <em className="italic">compassionate</em> care for your recovery
      </SectionTitle>

      <div className="mx-auto mt-10 max-w-[950px] space-y-6 text-center text-[14px] leading-[1.9] text-muted-gray">
        <p>
          Welcome to Physio Rehab Clinic, where your journey to a pain-free life begins. We specialize in personalized physical therapy and rehabilitation programs designed to help you recover, regain mobility, and live without pain.
        </p>
        <p>
          Our team of experienced physical therapists believes that every patient deserves individualized care. We create customized treatment plans based on your specific condition, lifestyle, and recovery goals.
        </p>
        <p>
          Our mission is not just to treat symptoms, but to address the root cause of your pain and help you build strength, flexibility, and resilience for long-term wellness.
        </p>
      </div>

      <div className="mx-auto mt-14 grid max-w-[960px] grid-cols-1 gap-x-10 gap-y-12 sm:grid-cols-2 md:grid-cols-4">
        {features.map((f, i) => (
          <Reveal key={f.text} delay={0.1 + i * 0.1}>
            <div className="group flex flex-col items-center text-center">
              <span className="grid h-12 w-12 place-items-center text-muted-gray transition-all duration-500 group-hover:-translate-y-1.5 group-hover:text-primary-teal">
                <f.icon size={30} strokeWidth={1.15} />
              </span>
              <p className="mt-4 max-w-[190px] text-[11.5px] leading-[1.7] text-muted-gray">
                {f.text}
              </p>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
