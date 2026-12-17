import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import PageHeader from "../components/PageHeader";
import { usePageMeta } from "../hooks/usePageMeta";
import {
  PRIVACY_DESCRIPTION,
  PRIVACY_TITLE,
  PRIVACY_UPDATED,
  formatPolicyDate,
  privacySections,
  splitLinks,
} from "../data/privacy";

/** Text with its email addresses, phone number and web addresses as links. */
function Linked({ text }: { text: string }) {
  return (
    <>
      {splitLinks(text).map((p, i) =>
        p.href ? (
          <a key={i} href={p.href}>
            {p.text}
          </a>
        ) : (
          <span key={i}>{p.text}</span>
        ),
      )}
    </>
  );
}

export default function PrivacyPolicy() {
  usePageMeta(PRIVACY_TITLE, PRIVACY_DESCRIPTION);
  // ScrollToTop sends every new page to the top; a link to a section, such
  // as /privacy-policy#data-deletion, should land on that section instead.
  const { hash } = useLocation();
  useEffect(() => {
    if (!hash) return;
    let id: string;
    try {
      id = decodeURIComponent(hash.slice(1));
    } catch {
      return; // A malformed fragment such as "#%" names no section.
    }
    document.getElementById(id)?.scrollIntoView();
  }, [hash]);
  return (
    <>
      <PageHeader title={PRIVACY_TITLE} lede="How we collect, use, store, share, keep and delete personal data: in our client portal, document storage, email, invoicing, WhatsApp and this website." />
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-10">
          <nav aria-label="On this page" className="hidden lg:col-span-3 lg:block">
            <div className="sticky top-28">
              <p className="text-sm text-ink-soft">Last updated</p>
              <p className="mt-1 font-display text-lg text-ink">{formatPolicyDate(PRIVACY_UPDATED)}</p>
              <ol className="mt-8 space-y-2.5 border-t border-line pt-6 text-sm">
                {privacySections.map((s) => (
                  <li key={s.id}>
                    <a href={`#${s.id}`} className="text-ink-soft transition-colors duration-200 hover:text-accent">
                      {s.heading}
                    </a>
                  </li>
                ))}
              </ol>
            </div>
          </nav>
          <article className="blog-prose max-w-prose lg:col-span-8 lg:col-start-5">
            <p className="lg:hidden">Last updated: {formatPolicyDate(PRIVACY_UPDATED)}</p>
            {privacySections.map((s) => (
              <section key={s.id} id={s.id} className="scroll-mt-28">
                <h2>{s.heading}</h2>
                {s.blocks.map((b, i) =>
                  typeof b === "string" ? (
                    <p key={i}>
                      <Linked text={b} />
                    </p>
                  ) : (
                    <ul key={i}>
                      {b.list.map((li, j) => (
                        <li key={j}>
                          <Linked text={li} />
                        </li>
                      ))}
                    </ul>
                  ),
                )}
              </section>
            ))}
          </article>
        </div>
      </section>
    </>
  );
}
