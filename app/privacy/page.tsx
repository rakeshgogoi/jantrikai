import type { Metadata } from 'next';
import Link from 'next/link';
import { Mail } from 'lucide-react';

const EFFECTIVE_DATE = '12 December 2026';

export const metadata: Metadata = {
  title: 'Privacy Policy - Jantrik AI',
  description:
    'How Jantrik AI collects, uses, shares, and retains your data across Jantra Web, Jantra Bot, the Jantra Bot app, and Jantra World.',
  alternates: { canonical: '/privacy/' },
  openGraph: {
    title: 'Privacy Policy - Jantrik AI',
    description:
      'Data practices for Jantra Web, Jantra Bot, and Jantra World.',
    url: '/privacy/',
    type: 'website',
  },
};

const sections = [
  { id: 'summary', title: 'At a glance' },
  { id: 'who-we-are', title: '1. Who we are' },
  { id: 'scope', title: '2. Scope' },
  { id: 'what-we-collect', title: '3. What we collect' },
  { id: 'how-we-use', title: '4. How we use your data' },
  { id: 'no-training', title: '5. We do not train AI models on your data' },
  { id: 'processors', title: '6. Third-party processors' },
  { id: 'product-bot', title: '7. Jantra Bot - specifics' },
  { id: 'product-app', title: '8. Jantra Bot App - specifics' },
  { id: 'product-world', title: '9. Jantra World - specifics' },
  { id: 'product-web', title: '10. Jantra Web - specifics' },
  { id: 'retention', title: '11. How long we keep your data' },
  { id: 'sharing', title: '12. When we share your data' },
  { id: 'transfers', title: '13. International transfers' },
  { id: 'security', title: '14. Security' },
  { id: 'your-rights', title: '15. Your rights' },
  { id: 'children', title: '16. Children' },
  { id: 'cookies', title: '17. Cookies & similar technologies' },
  { id: 'changes', title: '18. Changes to this policy' },
  { id: 'contact', title: '19. Contact & grievances' },
];

export default function PrivacyPage() {
  return (
    <>
      {/* Hero */}
      <section className="border-b border-slate-200 bg-gradient-to-b from-brand-50/60 to-white">
        <div className="container-page section">
          <div className="mx-auto max-w-3xl text-center">
            <span className="badge">Legal</span>
            <h1 className="heading-display mt-5">Privacy Policy</h1>
            <p className="prose-lead mt-5 !leading-7 sm:!leading-8">
              How we handle data across Jantrik AI, Jantra Web, Jantra Bot,
              the Jantra Bot app, and Jantra World - written to be readable,
              not just compliant.
            </p>
            <p className="mt-4 text-sm text-slate-500">
              Effective {EFFECTIVE_DATE}
            </p>
          </div>
        </div>
      </section>

      {/* Body */}
      <section className="section">
        <div className="container-page">
          <div className="mx-auto max-w-3xl">
            {/* TOC */}
            <nav
              aria-label="Table of contents"
              className="rounded-2xl border border-slate-200 bg-slate-50 p-5"
            >
              <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                On this page
              </p>
              <ol className="mt-3 grid grid-cols-1 gap-y-1.5 text-sm text-slate-700 sm:grid-cols-2">
                {sections.map((s) => (
                  <li key={s.id}>
                    <a
                      href={`#${s.id}`}
                      className="hover:text-brand-700 hover:underline"
                    >
                      {s.title}
                    </a>
                  </li>
                ))}
              </ol>
            </nav>

            <div className="mt-10 space-y-12 text-[15px] leading-7 text-slate-700">
              <Section id="summary" title="At a glance">
                <ul className="list-disc space-y-1.5 pl-5">
                  <li>
                    We collect the minimum needed to make each Service work -
                    your identifier (WhatsApp number, Jantra Web sign-in, or a
                    random device ID in the Jantra Bot app), your
                    messages/queries, and your preferences.
                  </li>
                  <li>
                    We send your inputs to AI providers (Google Gemini, Sarvam
                    AI) to generate responses. We do not use your data to
                    train AI models.
                  </li>
                  <li>
                    Voice notes and images are processed in transit and not
                    retained after a response is generated. Only the text
                    description or transcription is stored in your recent
                    conversation history.
                  </li>
                  <li>
                    You can clear your Jantra Bot conversation history any
                    time with the <code className="rounded bg-slate-100 px-1.5 py-0.5 text-xs">/clear_history</code> command.
                    In the Jantra Bot app, your chat stays on your phone and
                    is never stored on our servers.
                  </li>
                  <li>
                    Contact{' '}
                    <a
                      href="mailto:connect@codingryder.com"
                      className="font-medium text-brand-700 hover:underline"
                    >
                      connect@codingryder.com
                    </a>{' '}
                    to access, export, or delete your data.
                  </li>
                </ul>
              </Section>

              <Section id="who-we-are" title="1. Who we are">
                <p>
                  This Privacy Policy applies to services operated by{' '}
                  <strong>Coding Ryder Enterprises</strong> (&ldquo;Coding
                  Ryder&rdquo;, &ldquo;we&rdquo;, &ldquo;us&rdquo;). For the
                  purposes of the Digital Personal Data Protection Act, 2023
                  (DPDP Act), Coding Ryder is the &ldquo;Data Fiduciary&rdquo;
                  in respect of personal data processed through the Services.
                </p>
              </Section>

              <Section id="scope" title="2. Scope">
                <p>
                  This policy covers the following Services:
                </p>
                <ul className="mt-3 list-disc space-y-1.5 pl-5">
                  <li>
                    <strong>Jantrik AI</strong> -{' '}
                    <code className="rounded bg-slate-100 px-1.5 py-0.5 text-xs">
                      jantrikai.com
                    </code>{' '}
                    (this marketing site).
                  </li>
                  <li>
                    <strong>Jantra Web</strong> -{' '}
                    <code className="rounded bg-slate-100 px-1.5 py-0.5 text-xs">
                      web.jantrikai.com
                    </code>
                    .
                  </li>
                  <li>
                    <strong>Jantra Bot</strong> - delivered via WhatsApp at{' '}
                    <code className="rounded bg-slate-100 px-1.5 py-0.5 text-xs">
                      bot.jantrikai.com
                    </code>
                    .
                  </li>
                  <li>
                    <strong>Jantra Bot App</strong> - the Jantra Bot mobile
                    app for Android and iPhone (package and bundle ID{' '}
                    <code className="rounded bg-slate-100 px-1.5 py-0.5 text-xs">
                      com.codingryder.jantrabot
                    </code>
                    ).
                  </li>
                  <li>
                    <strong>Jantra World</strong> - delivered via WhatsApp at{' '}
                    <code className="rounded bg-slate-100 px-1.5 py-0.5 text-xs">
                      world.jantrikai.com
                    </code>
                    .
                  </li>
                </ul>
              </Section>

              <Section id="what-we-collect" title="3. What we collect">
                <p>The categories of data we collect:</p>
                <ul className="mt-3 list-disc space-y-1.5 pl-5">
                  <li>
                    <strong>Identifier</strong> - your WhatsApp phone number
                    (Bot/World), your Jantra Web sign-in identifier (e.g.
                    email or OAuth ID), or a random device ID created when you
                    install the Jantra Bot app (App).
                  </li>
                  <li>
                    <strong>Preferences</strong> - chosen language, active
                    mode, plan tier.
                  </li>
                  <li>
                    <strong>Consent record (Bot/World)</strong> - which version
                    of our Terms and this policy you accepted, when, and how
                    (choosing a language at sign-up, or continuing after the
                    in-chat notice).
                  </li>
                  <li>
                    <strong>Your inputs</strong> - text messages, voice notes
                    (transient), images (transient), documents you upload
                    (transient).
                  </li>
                  <li>
                    <strong>Service outputs</strong> - AI responses,
                    transcriptions, extracted text, OCR results stored in your
                    recent conversation/history.
                  </li>
                  <li>
                    <strong>Usage data</strong> - timestamps, mode usage
                    counts, daily/lifetime quotas, rate-limit counters, error
                    logs (for debugging).
                  </li>
                  <li>
                    <strong>Feedback &amp; reports</strong> - answers you give
                    in our feedback forms, and AI replies you report from the
                    Jantra Bot app (with the question and any note you add).
                    Name and phone number only if you choose to give them.
                  </li>
                  <li>
                    <strong>Payment metadata (Jantra Web paid plans)</strong>{' '}
                    - subscription status, plan, billing cycle. Card and bank
                    details are processed by our payment provider; we do not
                    store them on our systems.
                  </li>
                  <li>
                    <strong>Marketing-site analytics (jantrikai.com)</strong>{' '}
                    - basic pageview information collected by Google Search
                    Console verification and standard web logs.
                  </li>
                </ul>
                <p className="mt-3">
                  We do not knowingly collect sensitive personal data (such as
                  financial account credentials, health data, biometric data,
                  or government IDs). If you send such data to a Service
                  voluntarily (e.g. in a chat message or a document), it will
                  be processed as described in this policy and you can request
                  deletion at any time.
                </p>
              </Section>

              <Section id="how-we-use" title="4. How we use your data">
                <p>We process your data for the following purposes:</p>
                <ul className="mt-3 list-disc space-y-1.5 pl-5">
                  <li>
                    To operate the Services - sending your input to AI
                    providers, returning responses, maintaining recent
                    conversation context, applying your language and mode
                    preferences;
                  </li>
                  <li>
                    To enforce free/paid quotas and rate limits;
                  </li>
                  <li>
                    To process payments and manage Jantra Web subscriptions;
                  </li>
                  <li>
                    To investigate bugs, abuse, and security incidents;
                  </li>
                  <li>
                    To improve the Services (in aggregate, non-identifying
                    form);
                  </li>
                  <li>
                    To comply with applicable laws and respond to lawful
                    requests from authorities.
                  </li>
                </ul>
              </Section>

              <Section
                id="no-training"
                title="5. We do not train AI models on your data"
              >
                <p>
                  Coding Ryder does not train, fine-tune, or otherwise build
                  AI models on the content of your messages, voice notes,
                  images, or documents. Our third-party AI providers (Google
                  Gemini, Sarvam AI) process inputs in real time to generate a
                  response under their own data-handling policies; we use
                  their APIs in a configuration where end-user content is not
                  used by them for model training.
                </p>
              </Section>

              <Section id="processors" title="6. Third-party processors">
                <p>
                  We rely on the following providers to deliver the Services.
                  Each is bound by its own privacy and security commitments,
                  and we share your data only with providers that give it the
                  same or equal protection as described in this policy.
                </p>
                <div className="mt-4 overflow-x-auto rounded-2xl border border-slate-200">
                  <table className="min-w-full divide-y divide-slate-200 text-sm">
                    <thead className="bg-slate-50">
                      <tr>
                        <th className="px-4 py-3 text-left font-semibold text-slate-900">
                          Provider
                        </th>
                        <th className="px-4 py-3 text-left font-semibold text-slate-900">
                          Purpose
                        </th>
                        <th className="px-4 py-3 text-left font-semibold text-slate-900">
                          Used by
                        </th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-200 bg-white">
                      {[
                        {
                          p: 'Google Gemini',
                          u: 'AI language model, vision (image understanding) & transcription of long voice messages',
                          s: 'Web, Bot, App, World',
                        },
                        {
                          p: 'Sarvam AI',
                          u: 'AI language model (chat replies), voice transcription & text-to-speech (Indian languages)',
                          s: 'Bot, App',
                        },
                        {
                          p: 'ElevenLabs',
                          u: 'Text-to-speech (reading Assamese replies aloud)',
                          s: 'Bot, App',
                        },
                        {
                          p: 'Meta - WhatsApp Business API',
                          u: 'Message delivery on WhatsApp',
                          s: 'Bot, World',
                        },
                        {
                          p: 'Twilio',
                          u: 'WhatsApp Business API routing',
                          s: 'Bot',
                        },
                        {
                          p: 'Neon',
                          u: 'PostgreSQL database hosting',
                          s: 'Web',
                        },
                        {
                          p: 'Supabase',
                          u: 'PostgreSQL database hosting',
                          s: 'Bot, App, World',
                        },
                        {
                          p: 'Render',
                          u: 'Application hosting',
                          s: 'Web, Bot, App, World',
                        },
                        {
                          p: 'Payment gateway',
                          u: 'Subscription payments (cards, UPI, netbanking)',
                          s: 'Web (paid plans)',
                        },
                      ].map((row) => (
                        <tr key={row.p}>
                          <td className="px-4 py-3 font-medium text-slate-900">
                            {row.p}
                          </td>
                          <td className="px-4 py-3 text-slate-700">{row.u}</td>
                          <td className="px-4 py-3 text-slate-700">{row.s}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
                <p className="mt-3">
                  This list may change as we add or replace providers; we will
                  keep this page reasonably up to date.
                </p>
              </Section>

              <Section id="product-bot" title="7. Jantra Bot - specifics">
                <ul className="list-disc space-y-1.5 pl-5">
                  <li>
                    Your <strong>WhatsApp phone number</strong> is your
                    identifier. No separate account is created.
                  </li>
                  <li>
                    <strong>Text messages</strong> are sent to Sarvam AI or
                    Google Gemini (for live information, translations and
                    games) to generate a reply. Recent Assistant-mode
                    conversation is stored so follow-up questions stay in
                    context. You can wipe it any time with{' '}
                    <code className="rounded bg-slate-100 px-1.5 py-0.5 text-xs">
                      /clear_history
                    </code>
                    .
                  </li>
                  <li>
                    <strong>Voice notes</strong> are sent to Sarvam AI for
                    transcription. The audio is not retained by Jantra Bot
                    after the transcription is returned; only the resulting
                    text is stored in your conversation history.
                  </li>
                  <li>
                    <strong>Images</strong> are sent to Google Gemini for
                    description. The image is not retained by Jantra Bot
                    after the response is returned; only the resulting text
                    description is stored.
                  </li>
                  <li>
                    <strong>Documents</strong> (PDF, DOCX, TXT, WhatsApp chat
                    exports) are sent to Google Gemini to summarise them or
                    answer your questions. The file is held in memory for up
                    to 10 minutes while you choose an action and is not
                    stored in our database.
                  </li>
                  <li>
                    <strong>Feedback form</strong> (jantrikai.com/feedback):
                    your rating and answers are stored in our database to
                    improve Jantra Bot. Name and WhatsApp number are optional
                    and only used if you ask us to follow up. Email us to have
                    a submission deleted.
                  </li>
                  <li>
                    <strong>Accounts mode</strong> (expense tracking) has been
                    discontinued. Entries recorded before it was retired are
                    kept until deleted - email us and we will delete them.
                  </li>
                </ul>
              </Section>

              <Section id="product-app" title="8. Jantra Bot App - specifics">
                <ul className="list-disc space-y-1.5 pl-5">
                  <li>
                    <strong>No account.</strong> The app does not ask you to
                    sign up or log in.
                  </li>
                  <li>
                    <strong>Chat messages</strong> are sent securely to our
                    server and to the AI providers in Section 6 only to
                    generate a reply. Our server does not store your chats;
                    your last 10 chats are saved only on your phone, listed
                    under <strong>Chats</strong>, and you can delete any of
                    them there. Older chats are deleted automatically.
                  </li>
                  <li>
                    <strong>Voice messages:</strong> the app uses the
                    microphone only while you record a voice message. The
                    recording is sent to our server and to Sarvam AI (or
                    Google Gemini for long messages) only to turn it into
                    text. It is not stored by us after that.
                  </li>
                  <li>
                    <strong>Listen:</strong> when you tap{' '}
                    <strong>Listen</strong>, the reply&apos;s text is sent to
                    Sarvam AI or ElevenLabs to make the audio. The audio is
                    kept briefly in our server&apos;s memory so replaying is
                    quick, and in your phone&apos;s cache; it is never saved
                    to our database.
                  </li>
                  <li>
                    <strong>Reports:</strong> if you tap{' '}
                    <strong>Report</strong> on a reply, we store that reply,
                    the question before it and any note you add, to review
                    and improve the service.
                  </li>
                  <li>
                    <strong>Feedback form:</strong> we store your rating and
                    answers. Your name and phone number are stored only if
                    you choose to enter them.
                  </li>
                  <li>
                    <strong>Device identifier:</strong> the app creates a
                    random ID when installed. It is used to apply rate limits,
                    prevent abuse, and count how many people use the app. It
                    is not linked to your identity.
                  </li>
                  <li>
                    <strong>Usage counts:</strong> for each day you use the
                    app we record a one-way hash of the device ID, the
                    language you chose and how many messages you sent - never
                    what you wrote. This tells us how many people use the app
                    and in which languages.
                  </li>
                  <li>
                    No ads, no advertising ID, no location, contacts, photos
                    or files are collected. The app is intended for users
                    aged 18 and over.
                  </li>
                  <li>
                    <strong>Deleting your data:</strong> delete a chat from
                    the <strong>Chats</strong> list, or uninstall the app to
                    remove all of them from your phone. To delete feedback or reports you sent, email{' '}
                    <a
                      href="mailto:connect@codingryder.com?subject=Jantra%20Bot%20App%20data%20deletion"
                      className="font-medium text-brand-700 hover:underline"
                    >
                      connect@codingryder.com
                    </a>{' '}
                    with the subject &ldquo;Jantra Bot App data
                    deletion&rdquo; and roughly when you sent them. We delete
                    them within 30 days.
                  </li>
                </ul>
              </Section>

              <Section id="product-world" title="9. Jantra World - specifics">
                <ul className="list-disc space-y-1.5 pl-5">
                  <li>
                    Same data model as Jantra Bot - your WhatsApp number is
                    your identifier; text and (where supported) voice are
                    handled the same way.
                  </li>
                  <li>
                    Jantra World is delivered directly via Meta&rsquo;s
                    WhatsApp Cloud API - no Twilio in the loop for this
                    surface.
                  </li>
                  <li>
                    AI responses are generated by the same language model used
                    across the product family. General-purpose replies only -
                    see our{' '}
                    <Link
                      href="/terms/#world-disclaimer"
                      className="font-medium text-brand-700 hover:underline"
                    >
                      Terms
                    </Link>
                    {' '}for the limits.
                  </li>
                </ul>
              </Section>

              <Section id="product-web" title="10. Jantra Web - specifics">
                <ul className="list-disc space-y-1.5 pl-5">
                  <li>
                    A sign-in is required for some features. We store your
                    sign-in identifier, language and mode preferences, plan
                    tier, and quota counters.
                  </li>
                  <li>
                    <strong>Statement scans:</strong> uploaded bank statements,
                    UPI screenshots, and card statements are sent to Google
                    Gemini for extraction. We do not retain the source file
                    after extraction; the structured CSV output is returned to
                    your browser. We strongly advise redacting account
                    numbers before uploading.
                  </li>
                  <li>
                    <strong>Handwriting OCR:</strong> images you upload are
                    sent to Google Gemini for OCR. Source images are not
                    retained after processing; only the text output is stored
                    in your session/history.
                  </li>
                  <li>
                    <strong>Payments:</strong> handled by our payment provider.
                    We see only subscription metadata (plan, status, billing
                    period). We never receive or store your full card or bank
                    credentials.
                  </li>
                </ul>
              </Section>

              <Section id="retention" title="11. How long we keep your data">
                <ul className="list-disc space-y-1.5 pl-5">
                  <li>
                    <strong>Voice notes &amp; images:</strong> not retained
                    after processing.
                  </li>
                  <li>
                    <strong>Conversation history (text):</strong> retained on
                    a rolling basis while the account is active. Bot/World
                    users can wipe Assistant context with{' '}
                    <code className="rounded bg-slate-100 px-1.5 py-0.5 text-xs">
                      /clear_history
                    </code>
                    . The Jantra Bot app does not store your chat on our
                    servers; your last 10 chats stay on your phone until you
                    delete them in the app or uninstall it.
                  </li>
                  <li>
                    <strong>Feedback &amp; reports:</strong> kept for up to 24
                    months to review and improve the Services, or until you
                    ask us to delete them.
                  </li>
                  <li>
                    <strong>App usage counts:</strong> kept for up to 24 months,
                    then deleted or reduced to totals that cannot be linked to
                    any device.
                  </li>
                  <li>
                    <strong>Account &amp; preferences:</strong> retained while
                    your account is active and for up to 12 months after
                    deletion or last activity, after which it is purged or
                    anonymised.
                  </li>
                  <li>
                    <strong>Payment records (Jantra Web):</strong> retained
                    as required by Indian tax and accounting law (typically 7
                    years).
                  </li>
                  <li>
                    <strong>Logs &amp; backups:</strong> short-term retention
                    (30-90 days) for security and operational purposes.
                  </li>
                </ul>
              </Section>

              <Section id="sharing" title="12. When we share your data">
                <p>We do not sell your personal data. We share data only:</p>
                <ul className="mt-3 list-disc space-y-1.5 pl-5">
                  <li>
                    With the processors listed in Section 6, strictly to
                    operate the Services;
                  </li>
                  <li>
                    To comply with valid legal process or government request
                    where we are required by law to do so;
                  </li>
                  <li>
                    To protect the rights, property, or safety of Coding
                    Ryder, our users, or the public, where we reasonably
                    believe it is necessary;
                  </li>
                  <li>
                    In connection with a business transfer (merger,
                    acquisition, or asset sale) - subject to this policy
                    continuing to apply.
                  </li>
                </ul>
              </Section>

              <Section id="transfers" title="13. International transfers">
                <p>
                  Some of our processors operate servers outside India
                  (including in the United States, the European Union and
                  Singapore). When we transfer personal data
                  outside India, we rely on contractual safeguards with the
                  processor and limit data sharing to what is necessary to
                  operate the Services.
                </p>
              </Section>

              <Section id="security" title="14. Security">
                <p>
                  We use commercially reasonable safeguards - encrypted
                  transport (TLS), access controls on our hosting and
                  database, principle-of-least-privilege for credentials,
                  and routine patching. No service is perfectly secure; we
                  encourage you to use strong sign-in credentials for Jantra
                  Web and to avoid sharing sensitive data you are not
                  comfortable transmitting.
                </p>
              </Section>

              <Section id="your-rights" title="15. Your rights">
                <p>Subject to applicable law, you have the right to:</p>
                <ul className="mt-3 list-disc space-y-1.5 pl-5">
                  <li>Access the personal data we hold about you;</li>
                  <li>Correct inaccurate or incomplete data;</li>
                  <li>Delete your data (right to erasure);</li>
                  <li>Withdraw consent where processing relies on consent;</li>
                  <li>Receive a copy of your data in a portable format;</li>
                  <li>
                    Lodge a complaint with the Data Protection Board of India
                    or your relevant supervisory authority.
                  </li>
                </ul>
                <p className="mt-3">
                  To exercise any of these rights, email{' '}
                  <a
                    href="mailto:connect@codingryder.com"
                    className="font-medium text-brand-700 hover:underline"
                  >
                    connect@codingryder.com
                  </a>{' '}
                  from the address (or with the WhatsApp number) associated
                  with your use of the Service. The Jantra Bot app has no
                  account, so for app data tell us roughly when you sent the
                  feedback or report (see Section 8). We will respond within
                  a reasonable timeframe, typically 30 days.
                </p>
              </Section>

              <Section id="children" title="16. Children">
                <p>
                  <strong>Jantra Bot</strong> and <strong>Jantra World</strong>{' '}
                  (on WhatsApp) and the <strong>Jantra Bot app</strong> are
                  intended only for users aged 18 and over, and we do not
                  knowingly collect personal data from anyone under 18
                  through them. If you believe someone under 18 has used one
                  of these Services, contact us and we will delete the
                  associated data.
                </p>
                <p className="mt-3">
                  Jantra Web is not directed at children under 13; users
                  between 13 and 18 must have a parent or guardian&rsquo;s
                  consent.
                </p>
              </Section>

              <Section id="cookies" title="17. Cookies & similar technologies">
                <ul className="list-disc space-y-1.5 pl-5">
                  <li>
                    <strong>Marketing site &amp; Jantra Web:</strong> we use
                    a small number of strictly necessary cookies (e.g.
                    session, sign-in, language preference) and basic
                    analytics. No third-party advertising cookies.
                  </li>
                  <li>
                    <strong>Jantra Bot &amp; Jantra World:</strong> no
                    cookies; the Services run entirely inside WhatsApp.
                  </li>
                  <li>
                    <strong>Jantra Bot app:</strong> no cookies or advertising
                    ID. The app stores your language, chat and its random
                    device ID only on your phone.
                  </li>
                </ul>
              </Section>

              <Section id="changes" title="18. Changes to this policy">
                <p>
                  We may update this policy from time to time. The updated
                  version takes effect on the date marked at the top of this
                  page. If the changes are material we will make a reasonable
                  effort to notify you in advance (for example via in-app
                  notice or email).
                </p>
              </Section>

              <Section id="contact" title="19. Contact & grievances">
                <p>
                  Privacy questions, data requests, or complaints:
                </p>
                <ul className="mt-3 list-disc space-y-1.5 pl-5">
                  <li>
                    Email:{' '}
                    <a
                      href="mailto:connect@codingryder.com"
                      className="font-medium text-brand-700 hover:underline"
                    >
                      connect@codingryder.com
                    </a>
                  </li>
                  <li>Data Fiduciary: Coding Ryder Enterprises, India</li>
                </ul>
                <h3 className="mt-8 text-base font-semibold text-slate-900">
                  Grievance Officer
                </h3>
                <p className="mt-2">
                  If you have a complaint about any Service - including about
                  your personal data or content generated by a Service -
                  contact our Grievance Officer:
                </p>
                <ul className="mt-3 list-disc space-y-1.5 pl-5">
                  <li>Name: Rakesh Gogoi, Coding Ryder Enterprises, India</li>
                  <li>
                    Email:{' '}
                    <a
                      href="mailto:connect@codingryder.com?subject=Grievance"
                      className="font-medium text-brand-700 hover:underline"
                    >
                      connect@codingryder.com
                    </a>{' '}
                    (subject line &ldquo;Grievance&rdquo;)
                  </li>
                </ul>
                <p className="mt-3">
                  Please include the WhatsApp number or account you used and a
                  short description of the issue. We acknowledge complaints
                  within 24 hours and aim to resolve them within 15 days. If
                  you are not satisfied with our response about your personal
                  data, you can complain to the Data Protection Board of
                  India.
                </p>
                <div className="mt-6">
                  <a
                    href="mailto:connect@codingryder.com"
                    className="btn-primary"
                  >
                    <Mail className="h-4 w-4" aria-hidden />
                    connect@codingryder.com
                  </a>
                </div>
              </Section>
            </div>

            <p className="mt-12 text-xs text-slate-500">
              See also our{' '}
              <Link
                href="/terms/"
                className="font-medium text-brand-700 hover:underline"
              >
                Terms &amp; Conditions
              </Link>
              .
            </p>
          </div>
        </div>
      </section>
    </>
  );
}

function Section({
  id,
  title,
  children,
}: {
  id: string;
  title: string;
  children: React.ReactNode;
}) {
  return (
    <section id={id} className="scroll-mt-24">
      <h2 className="text-xl font-bold text-slate-900 sm:text-2xl">{title}</h2>
      <div className="mt-4 space-y-3">{children}</div>
    </section>
  );
}
