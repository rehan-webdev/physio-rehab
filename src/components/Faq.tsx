import { Reveal, ScriptLabel, SectionTitle } from "./ui";

const IMG = {
  left: "/images/floating-1.jpg",
  right: "/images/floating-2.jpg",
};

const testimonials = [
  {
    image: "/images/testimonial-1.jpg",
    quote:
      "After just a few sessions, my back pain significantly improved. The personalized exercises and hands-on therapy made a real difference in my daily life.",
    author: "Back Pain Recovery Client",
  },
  {
    image: "/images/testimonial-2.jpg",
    quote:
      "The rehabilitation program was tailored to my knee surgery recovery. I regained full mobility faster than I expected with their expert guidance.",
    author: "Post-Surgery Client",
  },
  {
    image: "/images/testimonial-3.jpg",
    quote:
      "As an athlete, I needed specialized care for my sports injury. The team created a recovery plan that got me back to training safely and stronger than before.",
    author: "Sports Rehabilitation Client",
  },
  {
    image: "/images/testimonial-4.jpg",
    quote:
      "The comprehensive approach to pain management combines manual therapy, therapeutic exercises, and patient education. This holistic method addresses the root cause, not just symptoms.",
    author: "Pain Management Success",
  },
  {
    image: "/images/testimonial-5.jpg",
    quote:
      "From chronic pain to pain-free living. A personalized rehabilitation journey with consistent guidance and expert care. Recovery is possible with the right support.",
    author: "Recovery Success Story",
  },
];

export default function Faq() {
  return (
    <section id="testimonials" className="relative overflow-hidden px-6 py-24 md:py-28">
      <div className="pointer-events-none absolute left-[3%] top-[42%] hidden animate-drift lg:block xl:left-[6%]">
        <div className="pointer-events-auto h-[150px] w-[118px] -rotate-[11deg] overflow-hidden rounded-[18px] border border-soft-teal bg-pure-white p-2 shadow-[0_20px_40px_-25px_rgba(7,91,99,0.35)]">
          <img src={IMG.left} alt="Rehabilitation success and recovery" className="h-full w-full rounded-[12px] object-cover" />
        </div>
      </div>
      <div className="pointer-events-none absolute bottom-[10%] right-[3%] hidden animate-drift-slow lg:block xl:right-[6%]">
        <div className="pointer-events-auto h-[130px] w-[150px] rotate-[9deg] overflow-hidden rounded-[18px] border border-soft-teal bg-pure-white p-2 shadow-[0_20px_40px_-25px_rgba(7,91,99,0.35)]">
          <img src={IMG.right} alt="Physical therapy and recovery" className="h-full w-full rounded-[12px] object-cover" />
        </div>
      </div>

      <ScriptLabel>Testimonials</ScriptLabel>
      <SectionTitle>
        Real patients. <em className="italic">Real recovery.</em>
      </SectionTitle>

      <div className="mx-auto mt-8 max-w-[1100px]">
        <div className="mb-10 text-center">
          <p className="font-script text-[52px] leading-none text-primary-teal md:text-[68px]">Patient</p>
          <h3 className="mt-1 font-serif text-[34px] font-semibold uppercase tracking-[0.05em] text-primary-teal md:text-[52px]">
            Recovery
          </h3>
          <div className="mx-auto mt-4 inline-flex items-center justify-center gap-2 rounded-full border border-soft-teal bg-light-aqua px-5 py-2 text-[10px] font-semibold uppercase tracking-[0.28em] text-primary-teal md:text-[12px]">
            <span className="inline-block h-1.5 w-1.5 rounded-full bg-primary-teal" />
            Real People. Real Results.
            <span className="inline-block h-1.5 w-1.5 rounded-full bg-primary-teal" />
          </div>
        </div>

        <div className="grid gap-7 md:grid-cols-3">
          {testimonials.map((item, i) => (
            <Reveal key={item.author} delay={0.08 * i} className="h-full">
              <article className="group h-full overflow-hidden rounded-[28px] border border-soft-teal bg-off-white shadow-[0_22px_40px_-30px_rgba(7,91,99,0.4)] transition-transform duration-300 hover:-translate-y-1.5">
                <div className="relative border-b border-soft-teal bg-light-aqua p-2">
                  {item.video ? (
                    <video
                      src={item.video}
                      className="h-[300px] w-full rounded-[20px] object-cover"
                      controls
                    />
                  ) : (
                    <>
                      <img
                        src={item.image}
                        alt={item.author}
                        className="h-[300px] w-full rounded-[20px] object-cover"
                      />
                      <div className="absolute left-6 top-6 rounded-full bg-primary-teal px-3 py-1.5 text-[9px] font-semibold uppercase tracking-[0.22em] text-pure-white shadow-md">
                        Before
                      </div>
                    </>
                  )}
                </div>

                <div className="flex flex-1 flex-col p-5 md:p-6">
                  <p className="text-[14px] leading-[1.8] text-muted-gray">"{item.quote}"</p>
                  <div className="mt-5 border-t border-soft-teal pt-4">
                    <p className="text-[11px] uppercase tracking-[0.22em] text-muted-gray">
                      — {item.author}
                    </p>
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>

      <Reveal delay={0.3}>
        <div className="mx-auto mt-12 max-w-[760px] text-center">
          <p className="text-[15px] leading-[1.8] text-muted-gray">
            Your recovery can be our next success story.
          </p>
          <a
            href="https://wa.me/923211479830"
            target="_blank"
            rel="noreferrer"
            className="mt-6 inline-flex items-center rounded-full bg-primary-teal px-8 py-[14px] text-[10px] uppercase tracking-[0.22em] text-pure-white transition-all duration-300 hover:-translate-y-0.5 hover:bg-deep-teal"
          >
            Book Your Appointment
          </a>
          <p className="mt-6 text-[11px] text-muted-gray">
            Patient results may vary depending on individual health, condition, consistency and other factors.
          </p>
        </div>
      </Reveal>
    </section>
  );
}
