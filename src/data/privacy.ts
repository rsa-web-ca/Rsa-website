import { site } from "./site.ts";

/**
 * The firm's privacy policy, at /privacy-policy.
 *
 * One source for two renderings: the React page (src/pages/PrivacyPolicy.tsx)
 * and the static copy the build writes to privacy-policy.html (vite.config.ts),
 * so the policy is readable, with a 200 status, by a reader that runs no
 * JavaScript, such as Meta's review of the firm's WhatsApp Business app.
 *
 * A block is a paragraph (a string) or a bulleted list. Email addresses, the
 * firm's phone number and web addresses in the text become links in both
 * renderings (see `splitLinks`).
 */

export type PolicyBlock = string | { list: string[] };

export interface PolicySection {
  /** Anchor for the section, e.g. /privacy-policy#data-deletion. */
  id: string;
  heading: string;
  blocks: PolicyBlock[];
}

/** ISO date the policy was last changed; shown as "December 24, 2026". */
export const PRIVACY_UPDATED = "2026-12-24";

export const PRIVACY_PATH = "/privacy-policy";

export const PRIVACY_TITLE = "Privacy Policy";

export const PRIVACY_DESCRIPTION =
  `How ${site.name}, Chartered Accountants, Bengaluru, and its affiliates collect, use, store, share, retain and delete personal data ` +
  "across their client portal, document storage, email, invoicing, WhatsApp and website.";

const contact = `${site.email}, ${site.phone}`;

export const privacySections: PolicySection[] = [
  {
    id: "about",
    heading: "1. About this policy",
    blocks: [
      `This Privacy Policy explains how ${site.name}, Chartered Accountants, and its affiliates, meaning the associated firms that practise from the same office and use the same systems ` +
        `(together, "the Firm", "we", "us" or "our"), having their office at ${site.address}, collect, use, store, share, retain and delete personal data.`,
      "It applies to personal data that we process through:",
      {
        list: [
          `our website, ${site.url.replace("https://", "")} (the "Website");`,
          `our client portal and practice management system, ${site.crmUrl.replace("https://", "")} (the "Client Portal");`,
          "our document storage and backups, our email, and our invoicing and accounting records;",
          "our WhatsApp Business number, which is operated through Meta's WhatsApp Business Platform (Cloud API);",
          "documents, telephone calls and other communication exchanged with us in the course of an engagement or an application to work with us.",
        ],
      },
      "We process personal data in accordance with the Digital Personal Data Protection Act, 2023, the Information Technology Act, 2000 and the rules made under them, and our professional obligations as Chartered Accountants under the Chartered Accountants Act, 1949 and the Code of Ethics of the Institute of Chartered Accountants of India (ICAI). For the purposes of the Digital Personal Data Protection Act, 2023, the firm among them that you engage or deal with is the Data Fiduciary for your personal data described in this policy.",
    ],
  },
  {
    id: "information-we-collect",
    heading: "2. Information we collect",
    blocks: [
      "We collect only the personal data that is reasonably necessary for the purposes described in section 3. Depending on how you deal with us, this may include:",
      {
        list: [
          "Identity and contact details: name, designation, organisation, postal address, email address and telephone or mobile number.",
          "Engagement information: the services we render to you, the assignments and their status, and correspondence about them; Permanent Account Number (PAN), GSTIN and other registration details, and the identification documents that law or our engagement requires us to obtain.",
          "Financial and tax information: books of account, financial statements, tax returns, notices, assessment records, invoices and other documents that you provide or authorise us to obtain for the services we render to you.",
          "Credentials for government portals, such as the income-tax e-filing portal, where you choose to share them with us so that we can act on your behalf. These are stored in encrypted form.",
          "WhatsApp messages: when you message our WhatsApp Business number, your WhatsApp phone number, your WhatsApp profile name, the content and time of each message, and any documents, images or other files you send. Messages we send you from that number are recorded in the same way.",
          "Email: the messages and attachments you send to our email addresses, and those we send you.",
          "Billing information: invoices raised on you, the billing name, address and GSTIN on them, and the payments you make to us.",
          "Client Portal use: the email address you sign in with, and a record of each sign-in, each page opened and each file viewed, downloaded or uploaded, with the IP address and browser type used.",
          "Client Portal analytics: to see how the Client Portal is used and to find and fix problems in it, our analytics service (see section 5) records the pages you open (by their address only, without any search or link details), how long you keep each one open and how far you scroll it, how quickly pages load and respond in your browser, the kind and main version of browser, and the kind of operating system and device, you use, your clicks, the actions you complete (such as uploading a file, raising an invoice or sending a WhatsApp message) with how long they took, whether they worked and, where relevant, our internal reference for the assignment or invoice involved, how long each request to our systems takes, and errors in the page or on our server with a shortened error message from which details such as links, numbers and passwords are removed. It may also record visits to show the layout of each page and where you clicked; the text shown on the page, everything you type into it, the labels of what you click, and images, videos and documents on the page are masked or blocked in your browser before anything is sent. When you are signed in, these records are linked to an identifier for your account, and the analytics service also holds your email address and whether you are a client or a member of our team. For files you upload and attachments you send on WhatsApp, the record carries the file's size and our internal reference for the stored file or message, never the file's name. Pages you open without signing in, such as an upload link we send you, are recorded without any link to you. The analytics service keeps no identifier in your browser. It receives your IP address with each connection, and we have set it not to work out your location from it.",
          "Website forms: the details you enter in the enquiry form or a careers application, including any résumé or other information you choose to send.",
          "Our team: for our partners, staff and articled assistants, the employment, attendance, leave and payroll records needed to employ them and to meet our obligations as an employer.",
        ],
      },
      "The Website does not use advertising or tracking cookies. It stores two small preferences in your own browser: your choice of light or dark theme, and the fact that you have read the disclaimer shown on your first visit. Fonts on the Website are loaded from Google Fonts, which receives your IP address when it delivers them.",
    ],
  },
  {
    id: "how-we-use",
    heading: "3. How we use your information",
    blocks: [
      "We use personal data only for the following purposes:",
      {
        list: [
          "to render the professional services you engage us for, including audit and assurance, taxation, tax litigation, compliance and advisory services;",
          "to communicate with you about your engagement, including replying to your WhatsApp messages and emails, requesting documents, sharing deliverables and sending reminders;",
          "to file the documents and messages you send us in your client record, so that the members of our team who work on your matters have them;",
          "to raise invoices, record payments and maintain our accounts;",
          "to comply with our legal, regulatory and professional obligations, including record-keeping, peer review and quality review requirements;",
          "to keep the Client Portal and our systems secure, to give access only to authorised persons and to investigate misuse;",
          "to understand how the Client Portal is used and how quickly it responds, so that we can find and fix errors and make it easier to use;",
          "to respond to enquiries and to consider applications for employment or articleship.",
        ],
      },
      "We do not sell personal data. We do not use personal data, including WhatsApp messages and Client Portal analytics, for advertising, and we do not send promotional messages on WhatsApp. Where our processing is based on your consent, you may withdraw that consent at any time as described in section 9; withdrawal does not affect processing already carried out.",
    ],
  },
  {
    id: "how-we-store",
    heading: "4. How we store and manage information",
    blocks: [
      "We keep client information in a small number of systems, each limited to the persons in the Firm who need it for their work:",
      {
        list: [
          "Client Portal and practice management system: our own system, hosted on Cloudflare, holds client records, engagements and assignments, compliance due dates, service requests, invoices and payment records, and the messages described below. Sign-in is handled by Supabase. Clients see only their own records; our partners and staff see the records they need for the clients they work on.",
          "Document storage: documents you send us or that we prepare for you are kept in a folder for your client record in our Google Drive storage, which is backed up regularly. Documents can be shared with you through the Client Portal.",
          "Email: our mailboxes are hosted by Hostinger. Emails and attachments about an engagement may be filed in your client record and document folder.",
          "Government portal records: where you authorise us, we retrieve your returns, notices and other records from portals such as the income-tax e-filing portal. These are visible to the Firm only, unless we choose to share a document with you.",
          "Invoicing: invoices are prepared and recorded in the practice management system and form part of our books of account.",
          "WhatsApp: messages to our WhatsApp Business number are handled as described in the next paragraph.",
        ],
      },
      "Our WhatsApp Business number is connected to Meta's WhatsApp Business Platform (Cloud API), provided by Meta Platforms, Inc. and its affiliates (\"Meta\"). When you message that number, your message passes through Meta's systems, which deliver it to us; Meta processes it on our behalf as a service provider under the WhatsApp Business terms, and WhatsApp's own terms and privacy policy apply to your use of WhatsApp. We store the message, and any file attached to it, in the practice management system, linked to your client record, and save the files in your client folder in our document storage. Only the partners and staff of the Firm who are authorised to see your client record can read your messages. We use them only for the purposes in section 3, and never for advertising or marketing.",
      "If you would prefer not to correspond with us on WhatsApp, please tell us and we will use email or telephone instead. Deleting a message in the WhatsApp app removes it from your device only; to have the copy we hold deleted, please follow section 8.",
    ],
  },
  {
    id: "sharing",
    heading: "5. How we share information",
    blocks: [
      "We share personal data only as follows:",
      {
        list: [
          "With service providers that process data on our behalf and under our instructions: Cloudflare (hosting of the Client Portal and its database), Supabase (sign-in to the Client Portal), Google (document storage and backups in Google Drive, and fonts for the Website), Hostinger (email), Meta (WhatsApp messaging), PostHog (analytics for the Client Portal, held in its United States data centre) and FormSubmit (delivery of Website form submissions to our email). Where a feature of the Client Portal uses an artificial intelligence service to read a document, the document is sent to that service only for that purpose.",
          "With government departments, regulators and their portals, such as the Income Tax Department, the GST Network and the Ministry of Corporate Affairs, when we make filings or correspond on your behalf in the course of your engagement.",
          "With the Institute of Chartered Accountants of India, including its peer review and quality review bodies, which may inspect our working papers as part of their oversight of the profession.",
          "With courts, tribunals, law enforcement or other authorities where we are required to do so by law.",
          "With anyone else, only with your consent or on your instruction.",
        ],
      },
      "Some of our service providers store or process data outside India. Where personal data is transferred outside India, we do so only as permitted under the Digital Personal Data Protection Act, 2023, and we choose providers that protect it with reasonable security safeguards.",
    ],
  },
  {
    id: "retention",
    heading: "6. How long we keep information",
    blocks: [
      "We keep personal data, including documents, emails, invoices, WhatsApp messages and the files received with them, for as long as the engagement and the law require, which is usually 8 years. This reflects the periods for which tax, company and other applicable laws and ICAI's standards on documentation require records to be kept; a longer period applies where a proceeding, assessment or dispute about those records is still open. When that period ends, we delete the data or anonymise it so that it no longer identifies you.",
      "The record of Client Portal activity kept in our own system (sign-ins, pages opened and files viewed, downloaded or uploaded) is deleted after 180 days, and records of calculations made with the Client Portal's tools after 730 days. Enquiries and job applications that do not lead to an engagement or appointment are deleted when they are no longer needed.",
    ],
  },
  {
    id: "security",
    heading: "7. How we protect your data",
    blocks: [
      "We follow reasonable security practices and procedures to protect personal data. In particular:",
      {
        list: [
          "the Website and the Client Portal are served only over encrypted connections (HTTPS), so data is encrypted while it travels between your device and our systems;",
          "the databases and document storage that hold our client records are encrypted at rest by our hosting and storage providers, and portal logins you give us for an engagement, and our staff's identity and bank details, get an extra layer of strong encryption in our own systems;",
          "the password you use to sign in to our Client Portal is never stored in readable form, and no one at the Firm can see it; portal logins you give us (such as for the GST or income tax portals) can be seen only by our partners and the employees working on that assignment, only for that work, and each view is recorded; they stay encrypted for as long as they are saved in our system, and when you or we remove or replace a login, the old one is deleted;",
          "access is role-based: each client sees only their own records, our employees can open only the assignments they work on, and administrative functions are limited to the partners and the persons they authorise;",
          "sign-ins and activity in the Client Portal are recorded, so that access to your data can be reviewed;",
          "our records are backed up regularly to secure storage that only the firm can access; and",
          "messages that reach our WhatsApp Business number are accepted only after we verify that they were sent through Meta.",
        ],
      },
      "No method of transmission or storage is 100% secure, and we cannot guarantee absolute security. We review our safeguards as our systems change, and if a personal data breach occurs we will notify you and the Data Protection Board of India as the law requires.",
    ],
  },
  {
    id: "data-deletion",
    heading: "8. Requesting deletion of your data",
    blocks: [
      "You may ask us to delete the personal data we hold about you, including your documents, emails, Client Portal account, the Client Portal analytics linked to your account, and the WhatsApp messages and files you have sent to our WhatsApp Business number. To do so:",
      {
        list: [
          `email ${site.email} with the subject "Data deletion request", or call or message us on ${site.phone};`,
          "tell us your name and the email address or mobile number you used with us, so that we can find your records and confirm that the request comes from you;",
          "if you wish, tell us which data you want deleted (for example, only your WhatsApp messages, or everything we hold about you).",
        ],
      },
      "We will confirm receipt, verify the request and delete the data within 30 days, and we will tell you when it is done. We may keep data that the law or our professional obligations require us to retain, such as records relating to an engagement or a filing, until that obligation ends; if so, we will tell you what we are keeping and why, and we will not use it for any other purpose.",
    ],
  },
  {
    id: "your-rights",
    heading: "9. Your rights",
    blocks: [
      "Subject to the Digital Personal Data Protection Act, 2023 and the rules made under it, you have the right to:",
      {
        list: [
          "obtain a summary of the personal data we process about you and of the processing activities, and the identities of those with whom it has been shared;",
          "have inaccurate or misleading personal data corrected, incomplete data completed and data updated;",
          "have your personal data erased, as described in section 8;",
          "withdraw your consent, where our processing is based on consent;",
          "nominate another person to exercise these rights in the event of your death or incapacity; and",
          "have your grievance addressed by us, and, if you are not satisfied with our response, approach the Data Protection Board of India.",
        ],
      },
      `To exercise any of these rights, please contact us at ${contact}.`,
    ],
  },
  {
    id: "children",
    heading: "10. Children",
    blocks: [
      "Our services are not directed at children. Where we need to process the personal data of a person under 18 years of age, for example to prepare a tax return, we do so only with the verifiable consent of the parent or lawful guardian, as the law requires.",
    ],
  },
  {
    id: "changes",
    heading: "11. Changes to this policy",
    blocks: [
      "We may update this policy from time to time. The date at the top of this page shows when it was last changed. Where a change materially affects how we use personal data that we already hold, we will tell our clients before it takes effect.",
    ],
  },
  {
    id: "contact",
    heading: "12. Contact and grievances",
    blocks: [
      `For any question, request or grievance about this policy or your personal data, please contact: ${site.name}, Chartered Accountants, and its affiliates, ${site.address}. Email: ${site.email}. Phone: ${site.phone}.`,
      "We will acknowledge your grievance and respond to it within the time required by law.",
    ],
  },
];

/** "2026-12-17" → "December 17, 2026", the firm's date style. */
export function formatPolicyDate(iso: string): string {
  const [y, m, d] = iso.split("-").map(Number);
  const month = new Date(Date.UTC(y, m - 1, d)).toLocaleString("en-US", { month: "long", timeZone: "UTC" });
  return `${month} ${String(d).padStart(2, "0")}, ${y}`;
}

export type TextPart = { text: string; href?: string };

const LINK_RE = /([A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}|\+91 \d{5} \d{5}|https:\/\/[^\s,;)]+)/g;

/** Splits text into plain runs and links (email, Indian mobile number, https address). */
export function splitLinks(text: string): TextPart[] {
  const parts: TextPart[] = [];
  let last = 0;
  for (const m of text.matchAll(LINK_RE)) {
    const start = m.index ?? 0;
    // A sentence-ending full stop is not part of the address.
    const raw = m[0].replace(/\.$/, "");
    if (start > last) parts.push({ text: text.slice(last, start) });
    const href = raw.includes("@")
      ? `mailto:${raw}`
      : raw.startsWith("+")
        ? `tel:${raw.replace(/\s/g, "")}`
        : raw;
    parts.push({ text: raw, href });
    last = start + raw.length;
  }
  if (last < text.length) parts.push({ text: text.slice(last) });
  return parts;
}

function escapeHtml(s: string): string {
  return s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
}

function inlineHtml(text: string): string {
  return splitLinks(text)
    .map((p) => (p.href ? `<a href="${escapeHtml(p.href)}">${escapeHtml(p.text)}</a>` : escapeHtml(p.text)))
    .join("");
}

/**
 * The policy as plain HTML, for the static privacy-policy.html. The React app
 * replaces it with the full page (header, footer, theme) once its script runs;
 * a reader that runs no script gets the complete policy from this alone.
 */
export function privacyPolicyHtml(): string {
  const body = privacySections
    .map((s) => {
      const blocks = s.blocks
        .map((b) =>
          typeof b === "string"
            ? `<p>${inlineHtml(b)}</p>`
            : `<ul>${b.list.map((li) => `<li>${inlineHtml(li)}</li>`).join("")}</ul>`,
        )
        .join("")
      return `<section id="${s.id}"><h2>${escapeHtml(s.heading)}</h2>${blocks}</section>`;
    })
    .join("");
  return (
    `<main id="main" class="mx-auto max-w-3xl px-4 py-16 sm:px-6 lg:px-8">` +
    `<h1>${escapeHtml(PRIVACY_TITLE)}</h1>` +
    `<p>${escapeHtml(site.name)}, Chartered Accountants, Bengaluru. Last updated: ${formatPolicyDate(PRIVACY_UPDATED)}.</p>` +
    `<div class="blog-prose">${body}</div>` +
    `</main>`
  );
}
