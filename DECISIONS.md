# Decisions

Items in brackets stay out of the public site until confirmed.

## Resolved

- Display + body type: Unbounded + Inter
- V1 hero visual: SVG/CSS wave, no WebGL
- Extra packages: `motion`, `clsx`, `zod`, `next-intl`, `lenis`
- Hero CTAs: quote request + portfolio
- Positioning (2026-12-02, decided by Nikolay): Wavsy is shown as an engineering studio for larger projects, not as a small studio for local sites, and not limited to Bulgaria. Slogan: „Дигитализираме бизнеса. Със софтуер, който го движи.“ / “We digitalise business. With software that runs it.” / „Wir digitalisieren Unternehmen. Mit Software, die sie antreibt.“ Services in this order: custom software (platforms, portals, internal systems), AI systems and automations, websites and online shops, maintenance and growth. The order lives in `serviceKeys` in `lib/llms.ts`.
- Tone (2026-12-02): the whole site addresses the reader formally: „Вие“ in Bulgarian, „Sie“ in German.
- Team size (2026-12-02): the site no longer says „двама души“ / “two people”. It says the client talks directly to the engineers who build the system.
- Final CTA: „Имате идея? Разкажете ни.“
- Public Bulgarian routes: `/услуги`, `/портфолио`, `/за-нас`, `/контакти`, `/поверителност`, `/бисквитки`, `/кариери`
- English: `/en`, `/en/services`, `/en/portfolio`, `/en/about`, `/en/contact`, `/en/privacy`, `/en/cookies`, `/en/careers`
- German: `/de`, `/de/leistungen`, `/de/portfolio`, `/de/ueber-uns`, `/de/kontakt`, `/de/datenschutz`, `/de/cookies`, `/de/karriere`
- Default locale is Bulgarian at `/`. Language switcher is compact `BG / EN / DE` text, no flags.
- Public email: `wavsy.dev@gmail.com`
- Phone is not published. The chat number stays in server env (`WHATSAPP_E164`) and is never rendered in HTML or client JS.
- Reply time: within 2 calendar days
- Inquiry form on the homepage finale and contact page. „Send enquiry“ opens WhatsApp with the filled message. A separate Viber button is a native `viber://` link so the app opens a chat. The number is not shown as text. Form fields stay filled until WhatsApp send succeeds.
- Quote calculator is removed from this version. Old URLs (`/калкулатор`, `/en/calculator`, `/de/rechner`) redirect to contact.
- No Resend / send-email keys in this version
- Founders: Dimitar and Nikolay, first names only. Cards show short title lines plus a LinkedIn link. Photos are the portraits supplied for v0.3.
- Prices stay off marketing pages. Exact price is agreed in conversation.
- Two engagement models on services: handoff vs maintain (maintain marked recommended).
- Portfolio shows six client sites, in this order: Автомивка СТОРМ (KAN-38), Glenz Reinigung, Manufacturas Quezher, КИБО - 2 (the client agreed to be shown, 2026-09-14), CleanTime (cleantimesofia.com, added 2026-10-25 by decision of Nikolay) and Dimitar’s personal site. Then Cacao Cartel as the sixth card (KAN-43), labelled „Концептуален проект“ / „Concept project“ / „Konzeptprojekt“, because it is a concept piece and not a client. Concept work always carries that label and comes after the clients. TodorovNET sits between the clients and Cacao Cartel, labelled „Наш продукт · сайт и приложение“ / „Our own product · site and app“ / „Eigenes Produkt · Website und App“, with a thumbnail that shows the public site and the officials' phone app together: it is a live system we built and run ourselves, not client work. StructLab (added 2026-10-25) follows TodorovNET with the same kind of label, „Наш продукт · учебна платформа“ / „Our own product · learning platform“ / „Eigenes Produkt · Lernplattform“. Its sign-in is by invitation, so the card links to the public page with the demo. Dimi's Lessons (added 2026-10-29) follows StructLab, labelled „Наш продукт · софтуер за уроци“ / „Our own product · lesson software“ / „Eigenes Produkt · Unterrichtssoftware“. It is software a teacher uses to record a lesson, the homework and the payments in one place, with a page for parents and a sign-in for students. The card links to the public page. On 2026-11-23, by decision of Nikolay: ARIADNE (ariadne-drones.com) is shown first, ahead of the client sites, labelled „Наш проект · отбранителни технологии“ / „Our own project · defence tech“ / „Eigenes Projekt · Verteidigungstechnik“; it is our own project, a patrol drone concept, so it carries an “ours” label like the products even though it leads the list. Two online shops join the client sites after CleanTime: Повече от думи (a florist in Sofia) and Първенец (ice cream machines and supplies). Both cards open the trial `vercel.app` address until each shop moves to its own domain; change the links in `lib/projects.ts` then and re-record the covers. The process film keeps Автомивка Сторм as its subject by name, no longer by position. Cards show a landing-page thumbnail and link out.
- Social links: LinkedIn on founder cards, plus the company Facebook and LinkedIn pages as icons in the footer (KAN-30). No other socials.
- Structured data (KAN-30): a `ProfessionalService` JSON-LD block on the home pages. The founders appear there by full name with their LinkedIn profiles, so search engines can tell Wavsy the studio from the song of the same name. The visible site keeps first names only. No telephone, since the phone is not published.
- AI readability (2026-11-25): `/llms.txt` lists the pages, the services, the three AI offers and every portfolio project in the three languages; `/llms-full.txt` adds the questions and answers. Both are built in `lib/llms.ts` from the routes, `lib/projects.ts` and the translations, so nothing is written twice. The home page JSON-LD carries the services as an offer catalogue, the AI page a `Service` block, the portfolio page an `ItemList` of the projects. None of it changes what a visitor sees. Products that are not public yet stay out of all of it.
- Blog omitted from this version
- Hosting: live on Vercel at `wavsy.dev`, auto-deploy from `main`. `www.wavsy.dev` still needs its own domain entry in Vercel (KAN-41).
- Privacy and cookies pages carry the full texts (2026-09-15). The footer and the privacy page show a „GDPR compliant“ badge; kept as is by decision of Nikolay, 2026-09-16.
- Careers page at `/кариери`, `/en/careers`, `/de/karriere` (2026-09-15).
- Own product page for Trasicum at `/трасикум`, `/en/trasicum`, `/de/trasicum` (2026-12-15): the story of how Wavsy built it; the sales page for construction companies is trasicum.com.
- Analytics (KAN-18): Umami Cloud, Hobby plan (free, cookieless, EU data region), so no consent banner. On by default; the public website id lives in `lib/analytics.ts` and the script only counts `wavsy.dev` (`data-domains`), so localhost and Vercel previews are never counted. `NEXT_PUBLIC_ANALYTICS_ENABLED=false` switches it off. Events: page views and referrers/UTM (built in), `cta-quote` (location), `ai-badge`, `ai-link`, `project-open` (project, from), `linkedin` (person), `email-click` (location), `language` (to), `form-start`, `project-type` (type), `form-submit` (type), `inquiry-whatsapp`, `inquiry-viber`. The cookies and privacy texts show the analytics wording while it is on.
- First paint (KAN-11): the first page shows as the server sent it, with no fade-in, so mobile does not stay blank until JavaScript loads. The fade stays for later navigations.
- No Edge middleware: locale routing uses `app/[locale]` plus `next.config` rewrites, so Vercel does not load an ESM middleware file.
- AI page (KAN-48): `/ai`, `/en/ai`, `/de/ki`, linked from the header, mobile menu and footer as „AI системи“ / „AI systems“ / „KI-Systeme“. Its copy addresses the reader formally („Вие“), like the rest of the site. The „strictly custom systems“ message is stated once (the hero lead) and proven once (the off-the-shelf vs. made-to-fit comparison); other sections show it through specifics instead of repeating it. The chat in the hero is labelled as a demo, not a real client. КИБО - 2 is named as the live assistant. The deliverables promise a monitoring dashboard, team training and a monthly report.
- Motion on first paint: nothing above the fold starts hidden, and components that change with reduced motion read it only after mount (`useReducedMotionSafe`), so the server HTML and the first client render always match.
- Living portfolio (2026-10-09): portfolio covers come alive on hover, keyboard focus, or when centred on a touch screen. The still thumbnail turns into a browser frame in which a recording of the client's live site scrolls, with a phone beside it showing the mobile version. The recordings are tall screenshots in `public/portfolio/tour/` (re-made with `scripts/record-tours.mjs` after a client's site changes), requested only when a card first becomes active. The home page adds a tilted wall of the same sites above „Избрани проекти“ (light copies in `public/portfolio/reel/`, loaded only after the page has loaded and the wall is near) and a four-scene film in „Как работим“, one scene per step. The film's conversation is an illustration, not a quote from a client; its subject is the first project in `lib/projects.ts` (Автомивка Сторм), shown as it really is. Small line-drawn clips (`components/clips/Clip.tsx`) sit in the service rows, „Защо Wavsy“, the two engagement models, the inquiry form and the 404 pages. All of it is drawn in code, with no video files, and stands still with reduced motion.

## Open

- [РЕШЕНИЕ: клиентски лога]
- [РЕШЕНИЕ: клиентски отзиви]
- [РЕШЕНИЕ: човешка редакция на немския превод] (includes the film texts under `process.film`)
