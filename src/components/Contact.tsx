import { contact } from "@/content/site";
import { ContactForm } from "./ContactForm";
import { MailIcon, PhoneIcon } from "./icons";
import { Section } from "./Section";

const contactLink = "group flex w-fit items-center gap-3 hover:text-white";
// Fixed light teal: the panel is dark in both themes.
const contactIcon =
  "grid size-9 shrink-0 place-items-center rounded-full bg-white/6 text-[#2bb8b0] ring-1 ring-night-line transition-colors group-hover:bg-[#2bb8b0]/15";

export function Contact() {
  return (
    <Section id="contact">
      <div className="reveal flex flex-wrap gap-12 rounded-4xl bg-night px-6 dark:ring-1 dark:ring-line py-12 text-white sm:px-14 sm:py-16">
        <div className="flex min-w-0 flex-[1_1_340px] flex-col gap-4.5">
          <h2 className="text-[36px] leading-[1.05] font-semibold tracking-[-0.03em] sm:text-5xl">
            Let&apos;s plan your ERP.
          </h2>
          <p className="text-[17px] leading-[1.6] text-night-text">
            Tell us where you are today. We&apos;ll come back with an honest view of what Odoo can do for you — and
            what it can&apos;t.
          </p>
          <address className="flex flex-col gap-3 pt-4 text-[15px] not-italic text-night-strong">
            <a href={`mailto:${contact.email}`} className={contactLink}>
              <span className={contactIcon}>
                <MailIcon width={17} height={17} />
              </span>
              {contact.email}
            </a>
            <a href={`tel:${contact.phone.replace(/\s/g, "")}`} className={contactLink}>
              <span className={contactIcon}>
                <PhoneIcon width={17} height={17} />
              </span>
              {contact.phone}
            </a>
          </address>
        </div>

        <ContactForm />
      </div>
    </Section>
  );
}
