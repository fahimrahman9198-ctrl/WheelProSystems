import { contactEmail } from "@/lib/contact";
import { ArrowButton } from "../ui/button";
import { Reveal } from "../ui/motion";
import { ContactForm } from "./contact-form";

import { bookingUrl } from "./booking-link";

const agenda = [
  { t: "5 min", v: "How you get jobs today" },
  { t: "10 min", v: "Live walkthrough, customer side and your side" },
  { t: "5 min", v: "What we'd set up first" },
];

export function Book() {
  return (
    <section id="book" className="section">
      <div className="wrap grid gap-12 lg:grid-cols-12 lg:gap-16">
        <div className="lg:col-span-5">
          <Reveal>
            <p className="t-label mb-4 text-ink-3">Get started</p>
            <h2 className="t-h1">
              Let’s set up
              <br />
              <span className="t-outline">your shop</span>
            </h2>
            <p className="t-body-lg mt-5 max-w-[40ch] text-ink-2">
              20 minutes. We’ll show you the system with your services, your area and your finishes.
            </p>
          </Reveal>
          <Reveal delay={0.1}>
            <ul className="mt-10 border-t border-line">
              {agenda.map((a) => (
                <li key={a.t} className="grid grid-cols-[80px_1fr] border-b border-line py-4 text-[16px] text-ink">
                  <span className="t-mono pt-0.5 text-[13px] text-ink-3">{a.t}</span>
                  {a.v}
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
        <Reveal delay={0.15} className="lg:col-span-7">
          <div className="mb-5 grid gap-3 rounded-lg border border-line bg-subtle p-6 md:p-8">
            <h3 className="t-h3">Book your free growth audit</h3>
            <p className="text-[16px] text-ink-2">Pick an available time for a 20-minute Google Meet.</p>
            <ArrowButton href={bookingUrl} className="mt-2 justify-self-start">
              Choose a time
            </ArrowButton>
          </div>
          {process.env.RESEND_API_KEY ? (
            <>
              <p className="mb-3 text-[14px] text-ink-3">Prefer us to reach out? Send a meeting request.</p>
              <ContactForm />
            </>
          ) : (
            <p className="text-[15px] text-ink-2">Prefer email? <a className="font-medium text-ink underline underline-offset-2" href={`mailto:${contactEmail}`}>{contactEmail}</a></p>
          )}
        </Reveal>
      </div>
    </section>
  );
}
