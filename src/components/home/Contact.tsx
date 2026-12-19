import { contact, person, socialLinks } from '../../data/siteContent'
import nameGraphic from '../../assets/images/afeefa-malik-name-pink.png'
import { Bounded } from './Bounded'
import { ExternalLinkMark } from './icons'

/**
 * Contact: the closing note. The hand-lettered name graphic signs off the
 * page; then one line, the email, and plain labelled links (clearer than
 * an icon row, and every one is a full-size tap target).
 */
export function Contact() {
  return (
    <section id="contact" aria-labelledby="contact-title" className="scroll-mt-[calc(var(--nav-height)+16px)] pb-10 pt-2 sm:pb-14 sm:pt-4">
      <Bounded className="flex flex-col items-center text-center">
        <img
          src={nameGraphic}
          alt="Afeefa Malik"
          width={1019}
          height={626}
          loading="lazy"
          decoding="async"
          className="h-auto w-[160px] sm:w-[220px]"
        />
        <h2 id="contact-title" className="mt-1 font-serif-soft text-[1.875rem] font-[560] tracking-[-0.01em] text-rose-ink sm:text-[2.375rem]">
          {contact.title}
        </h2>
        <p className="mt-2 max-w-md text-base leading-relaxed text-graphite sm:mt-3 sm:text-[1.0625rem]">{contact.subhead}</p>
        <a
          href={`mailto:${person.email}`}
          className="mt-4 inline-flex min-h-11 items-center font-serif-soft text-[1.25rem] font-[540] text-rose-ink underline decoration-rose-ink/30 decoration-2 underline-offset-4 transition-colors hover:decoration-rose-ink sm:mt-5 sm:text-2xl"
        >
          {person.email}
        </a>

        <ul className="mt-2 flex flex-wrap items-center justify-center gap-x-6 gap-y-0 sm:mt-3">
          {socialLinks.map((link) => (
            <li key={link.label}>
              <a
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-11 items-center gap-1 rounded-sm text-[15px] font-medium text-graphite underline decoration-blush-300 decoration-[1.5px] underline-offset-[5px] transition-colors hover:text-rose-ink hover:decoration-rose-ink"
              >
                {link.label}
                <ExternalLinkMark className="h-3.5 w-3.5 text-graphite-soft" />
                <span className="sr-only">(opens in a new tab)</span>
              </a>
            </li>
          ))}
        </ul>
      </Bounded>
    </section>
  )
}
