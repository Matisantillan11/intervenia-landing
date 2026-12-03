# Product — what the landing sells

**Read before** writing or changing any copy. The landing is a sales page for a clinical product: trust is the conversion lever, so every sentence must be true today.

Source of truth for the product: `../intervenia/PRODUCT.md`, `../intervenia/apps/web`, `../intervenia/apps/api`. Source documents (form manual, nomenclators): `~/Documents/intervenia-docs/` — **never copy real patient or staff names from there**, and never paste the response spreadsheet's data anywhere.

## What Intervenia is

A web app (SaaS) where an anesthesia service logs every intervention as a structured, auditable record. It replaced the Google Form the anesthesia service of a public hospital used to log interventions, keeping that form's curated order: **Paciente → Intervención → Profesionales → Confirmación**.

## Source documents (what each one is)

| File in `intervenia-docs/`    | What it is                                                         | Use on the landing                     |
| ----------------------------- | ------------------------------------------------------------------ | -------------------------------------- |
| `Manual de Documentación.pdf` | The service's guide to the old form; the four pillars come from §3 | Voice, pillars, field list             |
| `NOMENCLADOR *.docx` (3)      | Procedure lists by specialty                                       | Specialty names only                   |
| `Base de intervenciones.xlsx` | Real responses of the old Google Form (patients, staff, emails)    | **Never.** Personal and clinical data  |
| `Simbolo_*`, `Group *.png`    | Symbol artwork not adopted by the product                          | Not used (see Open business questions) |

### What the old form's data shows (internal — never publish these numbers)

Aggregated on 2026-12-01 from non-identifying columns only (no names, DNI or emails read or kept): ~3,300 responses; the free-text **Procedimiento** field holds ~1,090 distinct spellings ("Cesarea"/"Cesárea", "Veda"/"VEDA", "Colecistectomia VLP"/"Colecistectomía videolaparoscópica"). This is the evidence behind "Cada uno escribe distinto" and the nomenclator feature. Most frequent: sector Quirófano Central, then Gastroenterología, Hospital de día, Diagnóstico por imágenes, Preparto; anesthesia General, then Sedación and Regional central; situation mostly Programada. The page may use these as **generic examples**, never as counts or percentages, and never attributed to the hospital.

## Who buys and who uses it

| Audience                                         | Role on the page                                                                  |
| ------------------------------------------------ | --------------------------------------------------------------------------------- |
| Heads of anesthesia services, hospital directors | **Buyers.** Care about legal backing, evidence for management, standardized data. |
| Anesthesiologists (doctors)                      | **Users.** Care about speed on a phone between procedures, not losing work.       |
| Admin staff of the institution                   | **Users.** Invite doctors, draft and assign interventions.                        |

The only conversion today is **"Solicitar demo"** (the `#demo` form). "Ingresar" links to the app for existing users.

## Claims we can make (verified in the codebase)

- Long form in clinical order with **autosave**, **drafts**, a **confirmation** step with a checklist of critical fields, and a warning when leaving with unsaved changes.
- **Procedure** picked against the **nomenclator** (stored as the nomenclated practice). The seeded nomenclator (from the service's own `NOMENCLADOR *.docx` files) covers cirugía general, cardiovascular, ortopedia y traumatología, otorrinolaringología, oftalmología, neurocirugía, cirugía plástica y reparadora, vasos y ganglios linfáticos and misceláneas.
- Fields: patient identification and ASA; sector, surgical service, situation (programada/urgencia/emergencia…), procedure, anesthesia type, date, start and end time, patient origin and destination, procedure status (realizado/suspendido + reason), notes, **attachments** (anesthesia record and informed consent, as images); team (anesthesiologist, surgical service instructor).
- A **submitted intervention is closed** and can't be edited.
- Roles: **doctor**, **admin**, **support** (the Intervenia team). Users join **only by email invitation**; sign-in with password or **Google**.
- Admins invite, re-invite, disable and re-enable doctors (data is preserved), create drafts and **assign** them to doctors.
- **In-app notifications** (bell) when work is assigned or an account changes.
- **Audit history** of who created, edited, assigned or sent each intervention, and when.
- Works on **phones and desktop browsers**; keyboard shortcuts for heavy users.
- Lists: **search by patient or DNI** and filters by ASA, sector, surgical service, situation, procedure, anesthesia type, patient origin and destination, plus draft/sent status tabs (`apps/web/app/interventions/_constants/dashboard.ts`).
- **Beyond the operating room**: seeded sectors include Quirófano Central, Hemodinamia, Diagnóstico por imágenes, Gastroenterología, Preparto, Guardia, Hospital de día, Neonatología and Tratamiento del dolor; the nomenclator also covers ginecología, obstetricia (incl. analgesia peridural para parto), urología, gastroenterología/neumonología endoscopies, cirugía torácica and imaging under anesthesia (TAC/RMN).
- Attachments go to a **private** Google Cloud Storage bucket through short-lived signed URLs; photos are re-drawn in the browser, which **strips EXIF metadata** (location, device). Source: `apps/web/docs/STORAGE.md`.
- Disabled users and organizations are refused at sign-in and on every request; a password reset revokes every session (`deploy/README.md` → Abuse protection).
- Rate limiting on the API (don't market it, but don't contradict it).

### API capability map (verified 2026-12-01, `apps/api/src/*/*.ts` routers)

| Router                                                                                                             | Procedures                                                                                           |
| ------------------------------------------------------------------------------------------------------------------ | ---------------------------------------------------------------------------------------------------- |
| `interventions`                                                                                                    | `list`, `get`, `saveDraft`, `complete`, `assign`                                                     |
| `users`                                                                                                            | `create` (invite), `list`, `get`, `listDoctors`, `disableDoctor`, `enableDoctor`, `resendInvitation` |
| `organizations`                                                                                                    | `list`, `get`, `create`, `update`, `disable`, `enable`                                               |
| `audits`                                                                                                           | `list`                                                                                               |
| `notifications`                                                                                                    | `list`, `unreadCount`, `markRead`, `markAllRead`                                                     |
| `uploads`                                                                                                          | `authorize` (signed upload URL)                                                                      |
| Catalogs (sectors, surgical services, situations, procedures, anesthesia types, ASA, patient origins/destinations) | `list`, `get`, `create`, `update`, `disable` (support only)                                          |

Nothing exports, prints or generates PDFs or reports. A claim that needs a procedure not in this table isn't true yet.

## Claims we must NOT make (not true, or not verified)

- ❌ Built-in statistics dashboards, reports, charts or exports (CSV/Excel). Say "datos estructurados para analizar", not "reportes automáticos".
- ❌ Per-institution custom catalogs or custom fields (catalogs are global today).
- ❌ Offline mode, native apps, integrations with HIS/EHR systems, digital signature.
- ⏳ "Copias de seguridad cifradas todas las noches, guardadas 365 días": designed in `deploy/BACKUPS.md`, but claim it only once the team confirms the production cron is running.
- ❌ Compliance certifications (ISO, HIPAA, ley 25.326 "certificado"), encryption specifics, uptime/SLA numbers.
- ❌ Customer names (the founding hospital included, until they approve it), logos, testimonials, metrics ("+10.000 intervenciones"), prices or plan tiers.
- ❌ "IA" features. There are none.
- ❌ "Abrirlo como una app" / installable PWA: the web app has no manifest. Say "agregar un acceso directo a la pantalla de inicio".

When a claim isn't on either list, check the code; if you can't verify it, leave it out and ask.

## Voice

- Spanish (Argentina), **voseo**: "cargás", "pedí", "contanos".
- Sober and precise, like a good clinical record: short sentences, concrete nouns, no exclamation marks except the form's thank-you, no emojis, no superlatives ("el mejor", "revolucionario").
- Speak to outcomes the service cares about (respaldo médico-legal, evidencia para la gestión, continuidad, estandarización — the four pillars from the service's own manual) and to the doctor's minute between procedures.
- One idea per sentence. Prefer the user's words ("ficha anestésica", "consentimiento informado", "nomenclador") over product jargon.

## Funnel

Hero (promise + primary CTA) → Origen (the founding story, the only credential) → Problem → Producto → Por qué importa → Cómo empezar → Seguridad → FAQ (objections, incl. price, answered before the ask) → **Demo form inside the dark closing band** ("Que cada intervención _cuente._"): the peak and the ask are the same moment. A CTA to `#demo` must be reachable within one scroll on any screen.

## Business decisions (2026-12-01)

- **Demo form → Formspree.** `VITE_CONTACT_FORM_URL` is the Formspree form endpoint (`https://formspree.io/f/<id>`). The `email` field becomes the reply-to and `_gotcha` is Formspree's honeypot; keep both names.
- **Logo → the app's mark** (indigo square with the pulse), same as `apps/web/components/brand-logo`. The `Simbolo_*` / `Group *.png` artwork in `intervenia-docs` is not used. A future logo goes through `/brand-setup`, with a real vector file.
- **Founding hospital → not named** until the team has its permission. Say "un servicio de anestesia" or "el servicio de anestesia de un hospital público" (public hospital approved 2026-12-02).
- **Demo (2026-12-02)** → a personalised meeting with Intervenia's creators: they show the product and explain what it does for that service. Replies go out **within a few hours** ("en pocas horas"). No fixed length is promised.
- **Support (2026-12-02)** → the Intervenia team accompanies the rollout ("acompañamiento", Steps) and can see an institution's records for support (the API's `support` role sees every organization); the page says so in the data FAQ.
- **Data ownership and exit (2026-12-02)** → the data belongs to the institution. It lives on Intervenia's servers, and a full copy can be requested at any time. An institution that leaves gets a copy; the institution and all its data are then erased within one year. Stated in the FAQ "¿De quién son los datos?".
- **Price → custom, through the demo.** No pricing section; the FAQ answers "¿Cuánto cuesta?".

## Still open

- Production values: the landing's domain (`VITE_SITE_URL`), the app's login URL (`VITE_APP_URL`, `https://app.<domain>/login` per `../intervenia/deploy/README.md`), the Formspree endpoint and the sales email.
