# Final Website Architecture — Practicals Global
*Complete implementation-ready structure for a boutique business simulation firm*
*Version 2.1 — Revised*

---

# 1. Strategic Summary

## The Core Argument

Practicals is not a training company that happens to use simulations. It is a simulation design and delivery firm that happens to operate in the training market. That distinction is the entire website.

The positioning problem is that the word "simulation" sits between two bad neighbours: "team-building game" on one side and "e-learning software platform" on the other. The site must locate itself in neither. It sits in a third category that most buyers have not fully encountered before: structured business pressure environments designed by a serious architect, delivered by a senior facilitator, and debriefed with the rigour of an executive education intervention.

The structural argument is:

**What the simulation is** (a designed pressure environment) → **Why it works** (pressure reveals the gap between believed behaviour and actual behaviour) → **What gets revealed** (specific leadership, negotiation, management, collaboration, or service patterns) → **What changes** (debriefed insight converted into named behavioural commitments) → **Why Practicals can deliver this** (founded 1998, designer and founder-led, proven across corporations and executive education).

Every page in the site exists to advance one or more parts of this argument.

## The Buyer Psychology

Three distinct buyer groups carry three distinct anxieties:

**Corporate buyers** are afraid of recommending something that will embarrass them in front of executives. Their need: proof that senior leaders will take this seriously.

**Executive education and university buyers** are afraid of diluting academic rigour with something that feels like a corporate workshop. Their need: proof that simulations can deepen learning outcomes rather than displace them.

**Procurement and internal justifiers** are afraid of approving a vendor they cannot clearly explain. Their need: a clear description, institutional proof, and a professional inquiry process.

The site architecture must serve all three simultaneously, with the homepage presenting the common argument and audience-specific pages drilling into the relevant anxiety.

## The Boutique Positioning Logic

Boutique is the honest description and the strategic advantage — but it requires careful framing.

The risk is that "boutique" reads as "small and therefore risky." The opportunity is that "boutique" reads as "selective, senior, and high-touch in a market full of junior consultant armies."

The framing throughout the site:

- Direct access to the simulation architect — not an account manager, not a programme coordinator
- Founder-led design and delivery — the person who designed the simulation is often in the room
- Senior-level facilitation — not certified junior trainers reading a script
- Selective engagements — chosen, not mass-market
- High-touch customisation — because the designer is personally involved
- No training factory — because the model is not built for volume

This is presented as a choice, not a constraint.

## The Three-Audience Architecture

The site has a single spine (Home → How It Works → Experience → About) that serves all buyers, and a unified "Who It's For" audience branch that addresses the specific anxieties of each group through dedicated pages. The audience branch covers corporate buyers (HR & L&D Leaders, Corporate Academies, Senior Executive Sponsors) and academic/educational buyers (Executive Education & Universities, Business Schools, Executive MBA Programmes). Every major page feeds back to either a consultation request or a catalogue download as the conversion action.

## The Templated Content System Principle

The site is not 45 independent static pages. It is a small number of reusable page templates populated from structured content data models. This enables consistent quality, faster implementation, and easier future content updates. The core data models are: Simulation, Solution, Case Study, and Proof Claim. Every page is an instance of a template. Every proof claim is a record in the proof governance model before it appears on any page.

---

# 2. Complete Final Sitemap

```
Home

Simulations
├── Simulations Overview
├── MERKIS — Leadership Decision-Making Under Pressure
├── PEAK NEGOTIATOR — Negotiation & Commercial Performance
├── PRESIDENT — Strategic Leadership & Change
├── EXPANSION — Competitive Market-Entry Strategy
├── MAESTRO OF MANAGEMENT — Core Management Skills
├── TIME MENTOR OFFICE — Productivity & Focus
├── TEAM EVEREST — Collaboration & Communication
├── ISLANDS AND BRIDGES — Team Climate Restoration
├── FRONTLINE — Customer Experience Execution
└── VALUES IN ACTION — Corporate Values Alignment

Solutions
├── Solutions Overview
├── Leadership Decision-Making Under Pressure
├── Negotiation & Commercial Performance
├── Transformation & Change Leadership
├── Management Consistency
├── Productivity & Focus
├── Collaboration, Trust & Communication
├── Customer Experience Execution
└── Simulation-Based Assessment & Leadership Pipeline

How It Works

Experience
├── Experience Overview
├── Case Studies
│   ├── Case Studies Overview
│   ├── Coca-Cola HBC — Leadership Pipeline Programme
│   ├── Home Credit Bank — ProBank Custom Simulation
│   ├── Reitan Group / Narvesen — Frontline at Scale
│   ├── Pulkovo Airport — Cross-Functional Custom Simulation
│   └── BA School of Business & Finance — Academic Integration
├── Client Portfolio
└── Founder & Company History

Delivery
├── How Delivery Works
├── International Engagements
├── Custom Simulation Design
└── Licensing & Internal Facilitation

Who It's For
├── Overview (audience selector page)
├── HR & L&D Leaders
├── Corporate Academies
├── Senior Executive Sponsors
├── Executive Education & Universities
├── Business Schools
└── Executive MBA Programmes

About
├── About Practicals
├── Founder — Uģis Strauss
└── Company History

Download Catalogue

Request Consultation

Insights
├── Insights Overview
├── Why Simulations Reveal What Training Cannot
├── The Debrief: Where Simulation Becomes Development
└── How Business Schools Use Simulation-Based Learning
```

**Total pages: approximately 44**

**Page justification logic:**
Every page in this structure has a named job verified against the page-job test (see Section 6 introduction). The Delivery section consolidates what could otherwise be scattered. The "Who It's For" section covers all six audience types under one navigation item, giving equal weight to corporate and academic buyers without overweighting either. Insights launches with exactly three articles; no placeholder "future articles" are included in the architecture — additional articles are added when written, not planned speculatively.

---

# 3. Primary Navigation

## Top Navigation Labels

```
Simulations    Solutions    How It Works    Experience    Who It's For    About
```

Right-aligned persistent CTAs:
```
[ Download Catalogue ]    [ Request Consultation ]
```

## "Who It's For" Dropdown

When the buyer hovers or taps "Who It's For", they see:

```
CORPORATE BUYERS                EDUCATIONAL BUYERS
HR & L&D Leaders                Executive Education & Universities
Corporate Academies             Business Schools
Senior Executive Sponsors       Executive MBA Programmes
```

This structure gives equal visual weight to corporate and academic buyers. It does not bury corporate buyers under an "Executive Education" label, and does not bury academic buyers under a "Corporate" label.

## Navigation Rationale

**Simulations** — For buyers who already understand what simulations are and want to evaluate the portfolio. Entry by product.

**Solutions** — For buyers who know their business problem but have not decided on format. Entry by challenge.

**How It Works** — For buyers who need the concept explained before they evaluate anything. Entry by scepticism.

**Experience** — For buyers who need proof before they will consider a conversation. Entry by risk reduction.

**Who It's For** — For buyers who want to enter through their own role and context rather than through products or problems. Covers all six audience types. No audience is treated as primary over another in the nav label itself.

**About** — For buyers who need to evaluate the person and the company before any product consideration. Entry by credibility check.

**Download Catalogue** — Persistent secondary CTA. Gives buyers something to take away and forward internally without committing to a conversation.

**Request Consultation** — Persistent primary CTA. The final conversion action for high-intent buyers.

## Mobile Navigation Order

```
Home | Simulations | Solutions | How It Works | Experience | Who It's For | About | Download Catalogue | Request Consultation
```

---

# 4. Footer Navigation

```
SIMULATIONS                    SOLUTIONS                      DELIVERY
Simulations Overview           Solutions Overview             How Delivery Works
MERKIS                         Leadership Decision-Making     International Engagements
PEAK NEGOTIATOR                Negotiation & Commercial       Custom Simulation Design
PRESIDENT                      Transformation & Change        Licensing & Internal Facilitation
EXPANSION                      Management Consistency
MAESTRO OF MANAGEMENT          Productivity & Focus           WHO IT'S FOR
TIME MENTOR OFFICE             Collaboration & Trust          HR & L&D Leaders
TEAM EVEREST                   Customer Experience            Corporate Academies
ISLANDS AND BRIDGES            Assessment & Pipeline          Senior Executive Sponsors
FRONTLINE                                                     Executive Education & Universities
VALUES IN ACTION               EXPERIENCE                     Business Schools
                               Experience Overview            Executive MBA Programmes
HOW IT WORKS                   Case Studies
The Simulation Method          Client Portfolio               ABOUT
Why Pressure Reveals           Founder & Company History      About Practicals
Debrief & Transfer                                            Uģis Strauss
Customisation                                                 Company History

INSIGHTS
                               About Practicals               Why Simulations Reveal Behaviour
                               Uģis Strauss                   The Debrief Explained
                               Company History                Business Schools & Simulation
                                                              All Articles

DOWNLOAD CATALOGUE             REQUEST CONSULTATION           CONTACT

© Practicals / Nordic Training International. Founded Riga, 1998. | Privacy Policy | Terms of Use
```

---

# 5. Buyer Journey Map

## Journey 1 — Corporate HR / L&D Buyer

*Profile: Head of L&D at a multinational. Has a specific development need. Has probably heard of business simulations but is not certain what category this falls into.*

```
Homepage
  ↓ (sees category definition and proof strip, clicks into problem)
Solutions Overview or specific Solution Page
  ↓ (finds their challenge described accurately)
Relevant Simulation Page (e.g. MERKIS, PEAK NEGOTIATOR)
  ↓ (evaluates product against their need)
Experience → Case Studies
  ↓ (checks proof: has this been used by companies like ours?)
How It Works
  ↓ (resolves method scepticism: is this rigorous enough for senior leaders?)
Download Catalogue
  ↓ (takes asset to share internally)
Request Consultation
```

**Critical gate:** Case Studies and Experience. If there is no proof of enterprise-scale deployment, this buyer will not proceed.

---

## Journey 2 — Senior Executive Sponsor

*Profile: Business unit leader or C-suite executive who has been asked to approve or sponsor a simulation programme. Not a training professional. Evaluates on credibility, relevance, and business outcome.*

```
Homepage
  ↓ (hero and positioning: is this serious?)
About / Founder
  ↓ (who is behind this? Is this a credible person?)
How It Works
  ↓ (what actually happens? How is this different from a workshop?)
Experience → Client Portfolio
  ↓ (have companies like ours used this?)
Request Consultation
```

**Critical gate:** About / Founder and Experience. This buyer trusts institutions and people, not product descriptions.

---

## Journey 3 — Executive Education / University Buyer

*Profile: Executive MBA programme director, executive education head, or faculty member looking for an experiential module. Evaluating whether simulations can be academically serious and practically relevant.*

```
Homepage
  ↓ (sees Executive Education reference in nav and positioning copy)
For Executive Education Overview
  ↓ (sees how simulations fit academic contexts)
Simulation Modules Overview or relevant Simulation Pages
  ↓ (evaluates specific simulations for academic use)
How It Works
  ↓ (method rigour: can this sit inside a serious curriculum?)
Experience → BA School / University Case Studies
  ↓ (proof that this has been done in academic settings)
About / Founder
  ↓ (guest lecturer at BA School of Business and Finance — validates academic credibility)
Request Consultation → "Discuss a Simulation Module for Your Programme"
```

**Critical gate:** University/academic proof in Experience. Without demonstrated academic delivery, this buyer will not proceed.

---

## Journey 4 — Corporate Academy Buyer

*Profile: Internal corporate university or academy director. Evaluating whether simulations can become a repeatable, scalable part of an internal development system.*

```
Homepage
  ↓
For Corporate Academies
  ↓ (sees licensing, multi-cohort delivery, internal facilitator development)
Delivery → Licensing & Internal Facilitation
  ↓ (evaluates internal delivery model)
Simulations Overview
  ↓ (evaluates portfolio for curriculum fit)
Experience → Home Credit Bank Case Study
  ↓ (20,000+ employee deployment across multiple levels — scale proof)
Request Consultation
```

**Critical gate:** Licensing & Internal Facilitation. Corporate academy buyers need to know they can own the delivery, not just buy individual sessions.

---

## Journey 5 — Procurement / Vendor Assessment

*Profile: Procurement team or HR business partner processing a vendor selection. Needs documentation, company legitimacy, and a clear service description.*

```
Homepage
  ↓ (first impression: is this a legitimate company?)
About → Company History
  ↓ (founded when? who runs it? how long?)
Experience → Client Portfolio
  ↓ (which sectors? which companies?)
Delivery → How Delivery Works
  ↓ (how does international delivery work? what are the options?)
Download Catalogue
  ↓ (formal portfolio document for vendor file)
Request Consultation
```

**Critical gate:** Company History and Client Portfolio. Procurement needs institutional legitimacy, not product descriptions.

---

## Journey 6 — Buyer Who Enters Through a Specific Problem

*Profile: Any buyer who arrives via search or referral with a specific challenge in mind (e.g., "negotiation training for senior sales team").*

```
Specific Solution Page (e.g., Negotiation & Commercial Performance)
  ↓ (problem is named and accurately described)
PEAK NEGOTIATOR simulation page
  ↓ (scenario, format, behavioural reveals evaluated)
Experience → Case Studies (VimpelCom reference)
  ↓ (proof of delivery in commercial context)
How It Works
  ↓ (method clarity)
Request Consultation
```

---

## Journey 7 — Buyer Who Enters Through a Simulation Name

*Profile: Buyer who has heard of MERKIS, or been referred by a colleague who attended.*

```
MERKIS simulation page (direct arrival)
  ↓ (deep evaluation of the specific simulation)
Simulations Overview
  ↓ (broader portfolio check: what else do they have?)
Experience
  ↓ (proof)
Request Consultation
```

---

# 6. Page-by-Page Architecture

## Page-Job Test (Required for Every Page)

Before any page is written, designed, or built, it must pass this four-part test. If any answer is "unclear" or "same as another page," the page is merged or removed.

```
Page Job Test
─────────────────────────────────────────────────────
Buyer Question:    What specific question does this page answer?
Risk Reduced:      What specific buyer objection does this page remove?
Proof Used:        What verified proof does this page use?
Next Step Created: What specific action does this page lead the buyer to?
─────────────────────────────────────────────────────
```

Every page entry below includes these four answers explicitly. Claude Code must check these answers before implementing any page.

---

## 6.1 HOME

**Page Job:** Establish category seriousness, boutique credibility, and multi-audience recognition. Create intent for a second click.

```
Page Job Test
─────────────────────────────────────────────────────
Buyer Question:    What is this? Who is it for? Why simulations? Why is this credible?
Risk Reduced:      "This is a game." / "This is generic training." / "Not serious enough for executives."
Proof Used:        Compact proof strip — founding year, years, countries, globally safe client names only.
Next Step Created: Download Catalogue OR Request Consultation (dual CTA block).
─────────────────────────────────────────────────────
```

**Belief Created:** "This is a serious simulation architecture firm. It is relevant to my challenge. I should explore further."

**What Must Not Be Said:** "Fun," "play," "game" as a primary label, "team bonding," "innovative," "world-class," "transformative journey." No Russian state-linked client names in any homepage section.

---

### Section 1 — Hero

**Headline:** Business Simulations That Reveal How Leaders Perform Under Pressure.
**Sub-headline:** Training teaches concepts. Simulations reveal behaviour.
**Supporting line:** Practicals designs and delivers structured business pressure environments for corporations, corporate academies, and executive education programmes.
**CTAs:** `Request a Corporate Simulation Consultation` (primary) | `Download Simulation Catalogue` (secondary)

*Design note: No game imagery in the hero. Consider architectural, industrial, or abstract imagery. Tone: serious, considered, premium.*

---

### Section 2 — Category Orientation (3 tight columns)

No headline. Three columns, each a sharp contrast statement:

1. "Normal training teaches what good managers should do. Simulations create conditions where they must actually do it — under pressure, with consequences, in front of their peers."
2. "The gap between the leader a person believes themselves to be and the leader they actually are under pressure is where most performance problems live. Simulations make that gap visible."
3. "The debrief is not a review of the game. It is a structured diagnosis of behaviour patterns, followed by specific, calendar-committed action for back-at-work performance."

---

### Section 3 — Audience Signal Block

Brief 2-column or 3-tile block identifying who this is for:

- **Corporations:** talent development, leadership pipelines, transformation programmes, assessment centres
- **Executive Education & Business Schools:** MBA modules, negotiation courses, strategy programmes, leadership weeks
- **Corporate Academies:** repeatable internal programmes, facilitator licensing, multi-cohort systems

Links to relevant audience pages. Signals multi-audience positioning without lengthy explanation.

---

### Section 4 — Business Problems Grid

Six tiles. Each states a business problem, links to a Solutions page or simulation:

1. Leaders who know strategy but deteriorate under operational pressure → MERKIS / PRESIDENT
2. Negotiations that consistently underperform on price and conditions → PEAK NEGOTIATOR
3. Change programmes that stall at the management layer → PRESIDENT / EXPANSION
4. Management practices inconsistent across regions and functions → MAESTRO OF MANAGEMENT
5. Teams where trust or honest communication has broken down → TEAM EVEREST / ISLANDS AND BRIDGES
6. Customer-facing teams that know the standard but fail to hold it → FRONTLINE

---

### Section 5 — Simulation Portfolio Preview

Five or six simulation cards (not all eleven). Recommended: MERKIS, PEAK NEGOTIATOR, PRESIDENT, FRONTLINE, MAESTRO OF MANAGEMENT.

Each card: name, one-line business problem, duration, participant range, link.

Footer: `View Full Simulation Portfolio →`

---

### Section 6 — Method Preview (Abbreviated)

Four-step visual sequence with short labels:

1. Define the business challenge
2. Participants face decision pressure
3. Behaviour patterns become visible
4. Debrief converts experience into action

One linking sentence: `See How Simulations Work →`

---

### Section 7 — Compact Proof Strip

**Safe-for-homepage proof only:**

- Founded 1998
- 27 years of simulation design and delivery
- 11 core simulations in current portfolio
- 25+ simulations developed over the company's history
- Delivered across 15+ countries
- 100+ corporate clients served

Client name line (text only, globally safe names only):
*Coca-Cola HBC · Nestlé · GSK · AstraZeneca · P&G · Bosch · FedEx · Reitan Group · SEB · Nordea · Heidelberg Cement · Stockholm School of Economics*

*Do not include Russian state-linked names in the homepage proof strip. See Section 12.*

---

### Section 8 — Boutique Credibility Block

"Practicals is not a large training network. It is a boutique simulation firm.

That is a deliberate choice.

Direct access to the simulation architect. Founder-led design and delivery. Senior-level facilitation. High-touch customisation. No junior consultant army. No mass-market training factory.

The simulations Practicals delivers were designed by Uģis Strauss over 27 years. He is often in the room."

---

### Section 9 — Founder Block

Photo (professional portrait) + brief credential text:

"Uģis Strauss is the founder and simulation architect behind Practicals. He has designed 25+ business simulations, delivered leadership development for multinational corporations across 15+ countries, trained more than 120 corporate facilitators, and built custom simulation systems for organisations including Home Credit Bank, Pulkovo Airport, and the Latvian Ministry of Education.

He is a guest lecturer at BA School of Business and Finance and holds degrees in Mathematics and European Studies."

Link: `About Uģis →`

---

### Section 10 — Executive Education Signal

Brief section or tile: "Simulations are used in executive MBA programmes, business school strategy modules, negotiation courses, and leadership development weeks. Practicals has delivered in academic and corporate education contexts since the early 2000s."

Link: `For Executive Education & Universities →`

---

### Section 11 — Closing CTA Block

Two paths:

**If you have a specific challenge:** `Request a Corporate Simulation Consultation`
**If you are exploring:** `Download the Corporate Simulation Catalogue`

---

**Internal Links from Homepage:** Simulations Overview, each Solution, How It Works, Experience, About, Executive Education, Download Catalogue, Request Consultation

**Content/Assets Needed:** Professional founder portrait, simulation photography (board game setups, workshop settings), client name confirmation, proof numbers verification

**Source Material:** Gulf Catalogue positioning, CV, Client List, Research Reports

---

## 6.2 SIMULATIONS OVERVIEW

**Page Job:** Show the full portfolio organised by business challenge. Help buyers find their simulation.

**Buyer Question:** Is there a simulation for my specific problem? How do the simulations compare?

**Belief Created:** "There is a simulation for what I need. The portfolio is substantive."

**Risk Reduced:** "They probably only have one or two generic products."

**What Must Not Be Said:** Describe simulations as "fun," "energising," or "team games."

---

### Section 1 — Page Orientation

"Eleven business simulations. Each designed around a specific business challenge. Each structured to create decision pressure, reveal behavioural patterns, and transfer learning into performance through expert debrief."

Filter/tab options: `By Business Challenge | By Audience Level | By Duration | By Format`

---

### Section 2 — Simulation Cards (Grouped)

**Enterprise Decision & Strategy**
- MERKIS | PRESIDENT | EXPANSION

**Negotiation & Commercial Performance**
- PEAK NEGOTIATOR

**Management & Productivity**
- MAESTRO OF MANAGEMENT | TIME MENTOR OFFICE

**Collaboration, Trust & Communication**
- TEAM EVEREST | ISLANDS AND BRIDGES

**Customer Experience**
- FRONTLINE

**Culture & Values**
- VALUES IN ACTION

Each card includes:
- Simulation name
- Business problem headline
- Target level
- Duration
- Participants
- Format (in-person / adaptable)
- One observed outcome line
- `View Simulation →`

---

### Section 3 — Comparison Table

|Simulation|Business Problem|Duration|Participants|Level|Format|Academic Use|
|---|---|---|---|---|---|---|
|MERKIS|Leadership under P&L pressure|1.5–2.5 days|12–150|Senior managers–Executives|In-person|Yes|
|PEAK NEGOTIATOR|Negotiation performance|1–3 days|8–50|Commercial, procurement, leadership|In-person / adaptable|Yes|
|PRESIDENT|Transformation leadership|2 days|50–200|Senior leaders, executives|In-person|Yes|
|EXPANSION|Market entry strategy|1 day|10–100|Middle–senior managers|In-person|Yes|
|MAESTRO|Management consistency|1 day|5–100|First-line to mid managers|In-person / adaptable|No|
|TIME MENTOR|Productivity under pressure|1–1.5 days|8–100|Managers|In-person|No|
|TEAM EVEREST|Cross-functional collaboration|3–8 hours|10–100|Mixed teams|In-person|No|
|ISLANDS & BRIDGES|Team trust and climate|2–5 hours|4–100|Any level|In-person|No|
|FRONTLINE|Customer experience execution|0.5–3 days|10–100|Frontline + supervisors|In-person|No|
|VALUES IN ACTION|Corporate values alignment|1–2 days|12–400|All levels|In-person|No|

---

### Section 4 — Customisation and Academic Use Note

Two short blocks:

**Customisation:** Most simulations can be adapted to include company-specific scenarios, KPI structures, industry language, or cultural context. Custom simulation design is also available.

**Academic Use:** MERKIS, PEAK NEGOTIATOR, PRESIDENT, and EXPANSION have been used in business school and executive education contexts. Faculty collaboration is available.

---

### Section 5 — CTA

`Request a Consultation to Discuss the Right Simulation for Your Challenge`

Secondary: `Download Simulation Catalogue`

---

**Internal Links from this page:** All individual simulation pages, Solutions Overview, Custom Simulation Design, For Executive Education, Request Consultation

**Source Material:** Gulf Catalogue, all simulation description files, Short Descriptions.md

---

## 6.3 INDIVIDUAL SIMULATION PAGES

*(See Section 7 for the full reusable template. Below are page-specific notes for each simulation.)*

**What Must Not Be Said on any simulation page:** "Fun," "game" as primary category label, "icebreaker," "team bonding activity," "energiser."

### MERKIS — page-specific notes
- Lead proof: Sberbank (600+ candidates, carefully framed), Coca-Cola HBC (talent pipeline with 8-month follow-up), Heidelberg Cement, KBR East (annual use)
- Academic use: Stockholm School of Economics (replaced final MBA module with MERKIS strategy simulation) — strong academic proof
- Physical production element (tweezers, toy train, raw materials) must be described precisely so it reads as rigorous, not childish. Frame as "physical implementation of production decisions under real time pressure" not "you build things with your hands"

### PEAK NEGOTIATOR — page-specific notes
- Lead proof: VimpelCom / Beeline (50 regional offices) — handle carefully (Russian company, but Beeline is a recognisable brand; use "major telecom operator, 50 regional offices" without naming)
- Academic use: explicitly relevant for negotiation courses, MBA programmes, law school programmes
- Tournament structure must be explained clearly — 12–18 live rounds per participant is a genuine differentiator

### PRESIDENT — page-specific notes
- Scale is a strength: 50–200 participants simultaneously
- Most relevant for corporate transformation contexts and senior leadership programmes
- Academic use: entrepreneurship, governance, strategy, political economy courses

### EXPANSION — page-specific notes
- Gulf/Middle East customisation angle (Saudisation quotas, Ramadan timing, supplier prepayment) shows cultural adaptability
- Retail industry relevance prominent (X5 Retail reference exists)
- Academic use: strategy, international business, retail management courses

### MAESTRO OF MANAGEMENT — page-specific notes
- Widest corporate applicability (first-line to senior managers)
- Position the "rescuing" behavioural reveal carefully — it is one of the strongest and most recognisable insights
- Not currently listed for academic use but could serve leadership/OB courses

### TIME MENTOR OFFICE — page-specific notes
- Olvi/Cesu Alus case (Finnish brewery): rated 4.9/5, reduced employee stress, improved sales — strong observable outcome
- Ramadan working hours angle for Middle East delivery
- Less suitable for academic contexts; position as corporate productivity module

### TEAM EVEREST — page-specific notes
- Quote: "Trust falls are for children. Real teams build towers under pressure." — use if approved
- Construction activities (bridges, towers) must be framed as cognitively demanding design challenges, not physical team games
- Most accessible simulation for new buyers (lower risk perception, shorter duration)

### ISLANDS AND BRIDGES — page-specific notes
- Best positioned for post-merger integration, trust recovery, or dysfunctional team contexts
- Gazprom Neft testimonial exists — handle carefully, do not name on homepage or overview; can appear in deeper proof context if legally clear
- Quote from Coca-Cola HBC (Anna Soldatkina): "Loved for vividness, dynamism, quick involvement" — if approved, use

### FRONTLINE — page-specific notes
- Reitan Group / Narvesen case is the strongest proof: 190 franchise partners, 800+ employees, won "Excellent Service in 2014" award — globally safe and highly credible
- Two-module structure (Game of Concepts + Game of Skills) is a genuine differentiator
- Can be customised for any service industry: banking, retail, hospitality, healthcare

### VALUES IN ACTION — page-specific notes
- Blanchard's values adoption framework provides academic credibility
- Widest participant range (12–400) — useful for large-scale corporate deployments
- Position for post-merger integration, strategy refresh, culture transformation

---

## 6.4 SOLUTIONS OVERVIEW

**Page Job:** Allow buyers to enter by business problem. Show that Practicals understands business challenges, not just simulation products.

**Buyer Question:** Is there a solution for the specific problem I have?

**Belief Created:** "They understand my challenge. There is probably a simulation that fits."

**Risk Reduced:** "They only have generic products that won't fit our context."

---

### Section 1 — Orientation

"Every simulation maps to a specific business challenge. Select the challenge you are working on."

---

### Section 2 — Solution Tiles (8 tiles)

Each tile: challenge name, two-sentence problem description, relevant simulations listed, link to solution page.

1. Leadership Decision-Making Under Pressure → MERKIS, PRESIDENT, EXPANSION
2. Negotiation & Commercial Performance → PEAK NEGOTIATOR
3. Transformation & Change Leadership → PRESIDENT, EXPANSION, MERKIS
4. Management Consistency → MAESTRO OF MANAGEMENT, TIME MENTOR OFFICE
5. Productivity & Focus → TIME MENTOR OFFICE
6. Collaboration, Trust & Communication → TEAM EVEREST, ISLANDS AND BRIDGES
7. Customer Experience Execution → FRONTLINE
8. Simulation-Based Assessment & Leadership Pipeline → MERKIS (primary), PEAK NEGOTIATOR (negotiation skill), PRESIDENT (strategic leadership)

---

## 6.5 INDIVIDUAL SOLUTION PAGES

*(See Section 7 for the reusable solution page template.)*

Each solution page follows the same structure. Key distinctions:

**Leadership Decision-Making:** Heaviest proof page (Sberbank, Coca-Cola HBC, KBR East, Heidelberg Cement, Stockholm School). Most common corporate use case.

**Negotiation & Commercial Performance:** Second strongest proof (VimpelCom/Beeline framed carefully, Metkombank). Clear academic use case (MBA negotiation modules).

**Transformation & Change:** Use International Brewery case (M&A scenario testing, conflict resolution). PRESIDENT simulation is the anchor.

**Simulation-Based Assessment & Leadership Pipeline:** Full architecture defined in Section 6.5a below. This is a dedicated page with its own buyer, its own language rules, its own proof governance, and its own conversion sequence. The proof anchor (600+ candidates, major financial institution) is CLAIM-D — anonymised on all public-facing pages, named only if client approval is granted. MERKIS is the primary simulation. PEAK NEGOTIATOR and PRESIDENT support specific assessment contexts.

**Collaboration, Trust & Communication:** Reitan Group / Narvesen case (Frontline + TEAM EVEREST context). Accessible and emotionally resonant case.

---

## 6.5a SIMULATION-BASED ASSESSMENT & LEADERSHIP PIPELINE

**Page Job:** Position simulations as a serious behavioural observation instrument for high-stakes people decisions. Give HR leaders, talent teams, and leadership development directors a credible alternative to self-reported assessments and artificial assessment centre exercises — without overclaiming what simulations can and cannot establish.

```
Page Job Test
─────────────────────────────────────────────────────
Buyer Question:    How do we observe real leadership behaviour before making promotion,
                   selection, or succession decisions — not from interviews or surveys,
                   but from actual behaviour under pressure?
Risk Reduced:      "We are making high-stakes people decisions on insufficient evidence."
                   / "Our current assessment tools don't show us how people actually lead."
Proof Used:        [CLAIM-D SENSITIVE] Anonymised: major financial institution, 600+
                   candidates observed across a structured simulation-based assessment.
                   Coca-Cola HBC talent pipeline — early promotions with confirmed
                   readiness. [CLAIM-E PENDING: verify naming before publishing.]
Next Step Created: Request a consultation to discuss assessment programme design.
─────────────────────────────────────────────────────
```

**Belief Created:** "Simulations give us observable evidence of how our leaders actually perform under pressure. That is something our current assessment tools do not provide."

**Primary simulation:** MERKIS
**Supporting simulations:** PEAK NEGOTIATOR (negotiation and commercial skill); PRESIDENT (strategic leadership and change behaviour)

**Risk Reduced:** "We are making promotion and succession decisions on self-reported behaviour, interview performance, and historical ratings — none of which shows how a leader actually behaves when the situation becomes difficult."

**What Must Not Be Said:**
- Do not use the word "psychometric" — simulations are not psychometric instruments
- Do not claim predictive validity — no evidence base for this claim exists in the source material
- Do not imply that a simulation result should be the sole or primary basis for a promotion decision
- Do not use "scientific" as a claim without a specific mechanism
- Do not claim that simulation performance correlates with job performance without evidence
- Do not name the Sberbank or any sanctioned/sensitive case on this page — anonymise as "major financial institution"

---

### SECTION 1 — The Assessment Problem

**Buyer Question:** What is wrong with how we currently assess leadership potential?

"Most organisations assess leadership potential through a combination of performance ratings, manager nominations, interview panels, and psychometric questionnaires. Each of these instruments measures something — but none of them measures what most organisations say they are most interested in: how a leader actually behaves when the situation becomes difficult.

Performance ratings capture outcomes, not behaviour. Interviews capture articulation, not decision-making. Psychometrics capture self-reported dispositions, not observed patterns under pressure. Manager nominations capture visibility, not leadership quality.

The result is a pipeline of people who have demonstrated they can perform in stable conditions and describe good leadership in structured conversations. Whether they can lead when the plan fails, the budget is cut, or the team breaks down — that remains untested until the moment it matters most."

---

### SECTION 2 — What Simulation-Based Assessment Adds

**Buyer Question:** What does a simulation give me that other assessment formats do not?

"A business simulation creates observable conditions: real decisions, real time pressure, real competition, real consequences within the simulation environment. Participants cannot prepare a narrative. They cannot manage impressions in the way an interview allows. They can only respond to what is happening — and how they respond is visible.

Simulation-based assessment provides:

**Observed behaviour under pressure** — not reported, not rated by a third party, but directly visible to trained observers and the facilitator.

**Decision-making quality in context** — how participants handle incomplete information, resource constraints, and competing priorities simultaneously.

**Cross-functional behaviour** — how participants communicate with peers, manage upward, delegate, and respond to failure within a team.

**Response to adversity** — whether a leader maintains composure, reverts to avoidance, or escalates when conditions deteriorate.

**Differentiation across a cohort** — when a group of candidates runs the same simulation, the variation in behaviour across comparable conditions makes relative differences visible in a way that separate interviews or separate assessments cannot.

Simulation-based assessment does not replace other assessment tools. It adds a layer that other tools cannot provide: behaviour under pressure, observed in real time."

---

### SECTION 3 — Eight Assessment Use Cases

**Buyer Question:** Where specifically does simulation-based assessment fit in our talent processes?

**1. High-Potential Assessment**
Identifying which managers have the leadership capacity to perform at the next level — not just the level they are currently at. Simulations surface the behavioural patterns (decision quality, composure, cross-functional communication) that predict capacity at higher complexity.

*Primary simulation: MERKIS — multi-function P&L environment with role differentiation.*

**2. Leadership Pipeline Selection**
Selecting which candidates from a larger pool should enter a formal leadership development programme. A structured simulation run across a cohort provides comparative behavioural data to support selection decisions.

*Primary simulation: MERKIS — comparable conditions across participants support cohort comparison.*

**3. Promotion Readiness**
Providing supporting evidence for promotion decisions when the primary question is not whether a person has achieved results, but whether they are ready for the leadership demands of the next role. Simulations test the specific leadership behaviours required at the next level, not the current one.

*Primary simulation: MERKIS for general management roles; PEAK NEGOTIATOR for senior commercial roles; PRESIDENT for strategic and transformational leadership roles.*

**4. Succession Planning**
Providing development diagnostics for succession candidates — identifying specific behavioural gaps that require targeted development before the candidate is ready. The debrief after a simulation assessment produces a named development agenda, not a score.

*Primary simulation: MERKIS — the complexity of the simulation (P&L, cross-function, multi-year) creates sufficient variation to differentiate succession readiness.*

**5. Management Behaviour Diagnostics**
Understanding how managers across a function or business unit actually manage — as distinct from how they describe their management approach. Simulations surface avoidance patterns, delegation gaps, and feedback quality that 360 tools often miss.

*Primary simulation: MERKIS; MAESTRO OF MANAGEMENT for management consistency diagnostics.*

**6. Negotiation and Commercial Skill Assessment**
Observing negotiation behaviour under real adversarial conditions — anchoring discipline, concession behaviour, preparation quality, composure under pressure from a skilled counterpart.

*Primary simulation: PEAK NEGOTIATOR — tournament format creates multiple comparable observations per participant.*

**7. Assessment Centre Support**
Integrating a business simulation as an exercise within a broader assessment centre programme. The simulation provides a business-decision observation that complements competency interviews, psychometrics, and in-tray exercises.

*Primary simulation: MERKIS (for general leadership roles); PEAK NEGOTIATOR (for commercial roles); PRESIDENT (for senior executive roles). The facilitator provides structured observation notes to assessment centre assessors.*

**8. Executive Development Diagnostics**
Providing senior leaders with a structured observation of their own behaviour under pressure — not as a selection event, but as a development starting point. The debrief following an executive simulation assessment names specific patterns and creates a personal development agenda.

*Primary simulation: MERKIS or PRESIDENT depending on the development focus.*

---

### SECTION 4 — How the Assessment Works

**Buyer Question:** What does a simulation-based assessment look like in practice?

"The assessment configuration differs from a standard simulation programme in three specific ways.

**Structured observation.** Trained observers — the facilitator and, where relevant, HR or line manager assessors — observe participant behaviour against a defined behavioural framework. The framework is agreed before the simulation and aligned to the specific leadership competencies or pipeline criteria relevant to the organisation. Observers do not participate in the simulation. They watch, document, and maintain comparative notes across participants.

**Structured debrief — individual or cohort.** The debrief in an assessment context serves two purposes: it creates a development conversation with each participant, and it provides the programme sponsor with a facilitated summary of observed patterns across the cohort. The debrief is not a feedback session. It is a diagnostic conversation.

**Assessment outputs.** The outputs are behavioural observations, not scores. The programme sponsor receives a structured account of what was observed for each participant — which leadership behaviours were present, which were absent, and in what conditions each pattern appeared. These observations are intended to inform development decisions and planning conversations, not to replace them.

The simulation does not produce a pass or fail result. It produces evidence — evidence for development conversations, for planning discussions, and for decisions that will always require human judgement."

---

### SECTION 5 — What the Buyer Will Know After

**Buyer Question:** What will we know after a simulation-based assessment that we do not know now?

"After a simulation-based assessment, talent and HR teams have direct observational data on how each participant behaves under real business pressure — data that sits alongside, and often complements, existing performance data, manager ratings, and interview records.

Specifically:

**Which participants lead when conditions become difficult** — not the ones who describe leadership accurately, but the ones who practise it when the plan is failing.

**Where composure holds and where it does not** — which participants maintain decision quality under time and resource pressure, and which ones revert to avoidance, escalation, or inaction.

**Where cross-functional communication breaks down** — which participants communicate upward and across functions under pressure, and which ones retreat to their own domain.

**Where decision avoidance is the real pattern** — participants who are frequently described as "careful" or "considered" sometimes avoid decisions rather than considering them. The simulation distinguishes between these.

**Which participants improve across game years** — the ability to learn from a failed decision within the simulation itself is a relevant leadership observation in its own right.

This data does not determine the promotion decision. It informs the planning conversation. The difference between a planning conversation supported by this evidence and one supported only by historical performance data is the difference between deciding on outcomes and deciding on leadership capacity."

---

### SECTION 6 — When This Is the Right Format — and When It Is Not

**Buyer Question:** Is simulation-based assessment right for our situation?

**When simulation-based assessment is the right format:**

"A simulation-based assessment works well when you need to observe leadership behaviour rather than measure cognitive ability or personality disposition. It works well when the candidates being assessed have sufficient business experience to engage credibly with the simulation environment — typically, managers with two or more years of people management or business decision responsibility. It works well when the assessment question is about leadership capacity at the next level of complexity, not about foundational management knowledge. And it works well when the organisation is prepared to use the simulation outputs as evidence in a development conversation, not as a ranking system."

**When simulation-based assessment is not the right format:**

"A simulation is not the right assessment format when the primary question is about knowledge or technical competence — for those questions, structured tests or competency interviews are more precise. It is not appropriate when participant numbers are below eight to ten, because the cohort comparison that makes simulation assessment useful requires sufficient participants. It is not appropriate as the sole basis for a promotion or succession decision — simulation observations are one form of evidence among several, not a replacement for a full assessment process. It is not appropriate when the organisational culture is such that participants cannot engage with a debrief honestly — in highly political environments, the debrief will not produce useful development conversations. And it should not be run by an untrained facilitator. The observation quality and the debrief quality are the instruments. Both require experience."

---

### SECTION 7 — The Language of Simulation-Based Assessment

This section is a copy governance note, not a page section. It defines the exact language to use and avoid on this page.

**Use:**
- Behavioural observation
- Simulation-based assessment
- Leadership behaviour under pressure
- Evidence for development decisions
- Assessment centre support
- Observed patterns
- Development diagnostics
- Structured observation
- Behavioural data
- Talent pipeline evidence
- Readiness for the next level of complexity

**Do not use:**
- Psychometric assessment (simulations are not psychometric instruments)
- Predictive validity (no evidence base in the available materials)
- Objective assessment (observations involve trained judgement)
- Scientifically validated (no evidence base)
- Measures leadership (simulations observe behaviour; they do not measure a construct)
- Assessment score / simulation score (outputs are observations, not scores)
- Pass / fail (not a result format)
- The simulation shows who your best leaders are (too absolute; the simulation shows behaviour, not potential)

---

### SECTION 8 — Proof

**Proof available (with claim categories):**

[CLAIM-D SENSITIVE — anonymise as "major financial institution"]: A structured simulation-based assessment using MERKIS was deployed across a talent pool of more than 600 candidates at a single organisation. HR assessors and line managers observed participant behaviour across the full simulation. The programme was run in a roadshow format across multiple locations. The outputs informed talent pipeline decisions for the following development cycle.

[CLAIM-E PENDING CLIENT APPROVAL — Coca-Cola HBC]: MERKIS was used as the starting point for a talent development programme in which seven senior candidates each worked with an individual coach over an eight-month cycle. The simulation provided the diagnostic starting point; the subsequent programme provided the development response. Early promotions followed with confirmed readiness.

[CLAIM-B — Stockholm School of Economics, verify exact statement]: MERKIS replaced the final module of an MBA strategy programme — demonstrating that the simulation produces sufficient analytical and behavioural complexity for an academic assessment context.

**What is available:** Cohort-scale proof (600+ candidates), longitudinal proof (Coca-Cola HBC eight-month cycle), academic proof (SSE). All three represent different models of assessment use.

**What is not yet available:** Named client logos on this page (require individual approval). Quantified assessment outcomes (e.g., promotion rates following simulation assessment — these were not tracked in a form available in the source material).

---

### SECTION 9 — Internal Justification Language

**For the internal conversation when a talent team is proposing simulation-based assessment:**

*When the CHRO asks how this differs from a normal assessment centre:*

"A traditional assessment centre uses behavioural interviews, in-tray exercises, and psychometrics. Each of these instruments captures a different type of evidence. A business simulation adds a fourth type: observed decision-making under real business pressure, over an extended period, in competition with peers. It is not a replacement for the other instruments. It is a complement — one that shows behaviour in conditions that interviews and questionnaires cannot replicate."

*When a line manager asks whether one simulation can really inform a promotion decision:*

"The simulation does not make the promotion decision. It produces one form of observational evidence — specifically, evidence about how the candidate behaves when the business is under pressure and the outcome is not predetermined. That evidence sits alongside performance data, manager input, and the interview. What changes is that the planning conversation now includes direct behavioural observation, not just reported behaviour."

*When procurement asks why not use an established assessment centre provider:*

"A simulation-based assessment through Practicals provides the same behavioural observation that a well-designed assessment centre exercise provides — with one difference: the simulation is a complete business environment rather than an isolated exercise. Participants manage P&L, lead teams, compete against peers, and make dozens of decisions across six compressed fiscal years. The observation surface is larger, and the conditions are more representative of actual leadership complexity."

---

### CTA

`Request a Consultation to Discuss an Assessment Programme`

Microcopy: "Responses within one business day. The initial conversation covers your assessment context, the relevant simulation, and the observation framework."

Secondary: `Download Corporate Simulation Catalogue`

**Internal Links from this page:** MERKIS simulation page, PEAK NEGOTIATOR simulation page, PRESIDENT simulation page, How It Works (method rigour), Experience (proof), For HR & L&D Leaders (audience context), Custom Simulation Design (for assessment centre integration), Request Consultation.

---

## 6.6 HOW IT WORKS

**Page Job:** Permanently remove the "it's just a game" objection. Make the method feel rigorous.

**Buyer Question:** How does this actually work? How is it different from a workshop or case study? Is it rigorous enough for our leaders?

**Belief Created:** "This is a methodologically serious approach. It is not entertainment. There is a clear reason it works."

**Risk Reduced:** "This is just a game." / "This is not rigorous." / "Our executives will not take this seriously."

**What Must Not Be Said:** Frame simulations as fun, engaging, or energising. Avoid "roleplay" as the primary description.

---

### Section 1 — The Problem with Normal Training

"Most leadership development teaches what good managers should do. It describes correct behaviour in accurate language. It is rational, well-designed, and largely forgotten within three weeks.

The problem is not the content. The problem is the conditions. Describing how a leader should behave under pressure is not the same as practising it. And practising it without real consequences produces performance theatre, not performance change."

---

### Section 2 — What Simulations Do Differently

Three sharp contrasts: simulation vs workshop, simulation vs case study, simulation vs role play.

**vs. Workshop:** "A workshop describes leadership principles. A simulation creates conditions where participants must apply them — under real time pressure, with real consequences, in competition with or against real colleagues."

**vs. Case Study:** "A case study asks what a manager should have done. A simulation asks what you will do right now, with incomplete information, limited resources, and a deadline. There is no correct answer waiting at the back of the case book."

**vs. Role Play:** "Role plays are scripted. Simulations are not. In MERKIS, your competitor's behaviour is not pre-determined. In PEAK NEGOTIATOR, the negotiation outcome depends on your actual skill, not a trainer's performance sheet."

---

### Section 3 — How Pressure Reveals Behaviour

"The mechanism behind every simulation is pressure. Under stable conditions, most managers perform approximately as they believe themselves to perform. Under pressure — resource scarcity, time constraints, competitive threat, consequence of failure — the gap between believed behaviour and actual behaviour opens.

That gap is where most performance problems live.

When a finance director over-invests in production capacity and bankrupts their company in year two of MERKIS, the lesson is not delivered by a trainer. It is delivered by the simulation. The emotional weight of that consequence — in front of colleagues, under real competitive pressure — creates a different quality of learning than any debrief slide could produce."

---

### Section 4 — The Six-Step Method (Visual)

1. **Define the business challenge** — before the simulation begins, the programme is aligned to a specific organisational objective
2. **Select or design the simulation environment** — the appropriate simulation is selected or adapted to the organisation's business context
3. **Participants face decision pressure** — real time, real consequences, real competition; no scripted answers, no pre-determined outcomes
4. **Behaviour patterns become visible** — specific leadership, negotiation, communication, and decision-making patterns emerge under observable conditions
5. **The debrief converts experience into insight** — a structured facilitated process diagnoses what the experience revealed, what it means, and what each participant commits to changing
6. **Follow-up supports transfer** — the debrief is the beginning, not the end; structured follow-up reinforces the commitment to behavioural change

---

### Section 5 — The Debrief in Detail

"The debrief is not a review of what happened. It is a structured diagnosis.

A skilled facilitator guides participants through three layers:

**What happened** — observable events and decisions during the simulation
**What it revealed** — behavioural patterns, avoidance, leadership styles, communication failures
**What changes** — specific, named, calendar-committed actions for back-at-work performance

Without the debrief, a simulation is an expensive event. With an expert debrief, it is a diagnostic intervention.

The quality of the debrief is where Practicals' boutique model is most visible. The person debriefing your leadership team is the person who designed the simulation."

Reference: Coca-Cola HBC 8-month follow-up programme with monthly development events.

---

### Section 6 — Customisation

"Every simulation in the Practicals portfolio can be adapted. Scenarios, business parameters, KPI structures, competitive dynamics, industry language, and cultural context can all be configured for the organisation's environment.

For organisations that need a proprietary simulation — one designed specifically around their business model, processes, or development challenge — custom simulation design is available. Past custom projects include ProBank (designed for Home Credit Bank across a 20,000-person deployment) and a cross-functional airport management simulation for Pulkovo Airport.

Custom simulation design typically takes four to seven months and includes extensive testing before deployment."

Link: `Learn About Custom Simulation Design →`

---

### Section 7 — Facilitator Quality

"Business simulations require a specific facilitation skill that is different from workshop delivery. The facilitator must observe behaviour in real time without intervening, hold the container while participants find their own patterns, and structure the debrief so that participants arrive at insight rather than being handed it.

Practicals simulations are facilitated by Uģis Strauss or by facilitators who have been personally trained and certified. Internal facilitator licensing is available for organisations that need to build internal delivery capacity."

---

### Page CTA

`Request a Consultation About the Right Simulation for Your Challenge`

Secondary: `Download Simulation Catalogue`

---

**Internal Links from this page:** Custom Simulation Design, Licensing, all Simulation pages, Request Consultation

**Source Material:** Old website philosophy text, Simulation description files, Research Report methodology findings

---

## 6.7 EXPERIENCE OVERVIEW

**Page Job:** Provide the institutional proof hub. Make Practicals enterprise-safe.

**Buyer Question:** Who else has used this? At what scale? In what sectors? Is this company legitimate?

**Belief Created:** "This is a company with a real track record. Other organisations like ours have trusted them."

**Risk Reduced:** "Is this company credible enough for a serious procurement process?" / "Are they too boutique to be safe?"

---

### Section 1 — Company Scale Proof

*Use verified numbers only:*

- Founded 1998 in Riga, Latvia
- 27 years of simulation design and delivery
- 25+ business simulations developed
- 11 simulations in current active portfolio
- 15+ countries of delivery
- 100+ major corporate clients
- 120+ corporate facilitators trained (from CV — verify)
- Largest single deployment: 20,000+ employees (Home Credit Bank)
- Largest talent assessment: 600+ candidates across a single programme

---

### Section 2 — Client Sectors

Sector tiles with globally safe client examples:

**Banking & Financial Services:** SEB, Nordea, Swedbank, VTB24 (use with caution), Home Credit Bank
**FMCG & Consumer Goods:** Coca-Cola HBC, Nestlé, P&G, Wrigley
**Pharma & Life Sciences:** GSK, AstraZeneca, Berlin Chemie, Boehringer Ingelheim
**Technology & Telecoms:** Bosch, Samsung, Siemens, Ericsson, HP
**Retail & Distribution:** Reitan Group, X5 Retail, JYSK
**Energy & Resources:** (use with caution; Heidelberg Cement is safer as German multinational)
**Construction & Engineering:** Heidelberg Cement, KBR East, ABB, Harsco
**Transportation & Logistics:** FedEx, Pulkovo Airport
**Education & Business Schools:** Stockholm School of Economics, BA School of Business and Finance

---

### Section 3 — Case Study Previews

Four compact case blocks linking to full case study pages.

---

### Section 4 — Delivery Geography

"Simulations have been delivered in: Latvia, Russia (historically), Estonia, Lithuania, Finland, Sweden, Norway, Ukraine, Kazakhstan, UAE, Saudi Arabia, Kuwait, Oman, Qatar, Germany, and China. Programmes are available in English, Russian, Latvian, and with local language adaptation by arrangement."

*Frame as factual history. Do not claim a current global network that does not exist.*

---

### Section 5 — Founder Credentials

Brief block linking to About / Founder page.

---

### Page CTA

`Request a Corporate Simulation Consultation`

---

## 6.8 CASE STUDY PAGES

*(See Section 7 for the reusable template.)*

**Coca-Cola HBC:** Strongest globally safe case. 3-day MERKIS + 7 coaches + 8-month follow-up + monthly development events. Early promotions with confirmed readiness. COBRA performance management system integration.

**Home Credit Bank / ProBank:** Custom simulation designed for 20,000+ employees. Most powerful scale proof. Three participant levels. Extended to VTB24 talent programme. Sensitive: Home Credit is a Czech/Chinese-owned company with Russian operations — verify current reputational status before use.

**Reitan Group / Narvesen:** Frontline customised for convenience retail. 190 franchise partners, 800+ frontline employees. Won "Excellent Service in 2014" award. Strongest globally safe retail proof. Nordic company, no reputational risk.

**Pulkovo Airport:** Custom four-module cross-functional simulation. Four interlinked modules, four different game engines. Demonstrates custom design capability. Pulkovo is a Russian airport — frame as "major international airport" in homepage or overview contexts; name only in deeper case study pages where context is clear.

**BA School of Business and Finance:** Academic integration proof. Demonstrates that Practicals can operate credibly in educational institutions. Requires specific details to be confirmed with Ugis about the exact programme format and what can be stated publicly.

---

## 6.9 DELIVERY — HOW DELIVERY WORKS

**Page Job:** Explain the delivery model honestly without overclaiming or underselling. Remove concerns about international scale.

**Buyer Question:** How does delivery actually work? Can they operate in our geography? What are the options?

**Belief Created:** "Delivery is clear, professional, and appropriate to our needs."

**Risk Reduced:** "Can they deliver internationally?" / "Is this too boutique to scale?" / "Are they local only?"

---

### Section 1 — The Boutique Delivery Model

"Practicals is a boutique simulation firm. International delivery is not handled through a large associate network. It is handled through founder-led engagements, a small senior facilitation team, and internal licensing where appropriate.

This is not a constraint. It is the model.

The person facilitating your executive leadership programme is the person who designed it."

---

### Section 2 — Delivery Options

**Founder-led delivery:** Uģis Strauss personally designs, configures, and facilitates selected international engagements. Available for corporate programmes, executive education, and business school modules globally.

**Senior facilitator support:** For larger engagements requiring multiple facilitators, a small senior team of two to three experienced facilitators can support delivery. All facilitators are personally trained and certified.

**Internal facilitator licensing:** For organisations that wish to build internal delivery capacity, selected simulations are available for licensing. Includes facilitator training, certification, materials, and quality support.

**Hybrid delivery:** Selected simulations can be adapted for hybrid or online formats where the physical components can be replicated digitally. Contact to discuss specific requirements.

---

### Section 3 — Participant Ranges

Short table showing which simulations support which participant counts, confirming that scale is possible within the boutique model.

---

### Section 4 — Language and Cultural Adaptation

"Simulations are available in English and Russian as standard. Latvian is available. Adaptation to other languages and regional business contexts is available by arrangement. Gulf and Middle East cultural adaptation has been applied to EXPANSION, PEAK NEGOTIATOR, and other simulations."

---

### Section 5 — International Geography

"Programmes have been delivered across Europe, the Middle East, and Asia. International travel for selected engagements is standard for the Practicals model."

Do not claim specific offices or permanent presence in markets where none exists.

---

### CTA

`Discuss International Delivery for Your Programme`

---

## 6.10 CUSTOM SIMULATION DESIGN

**Page Job:** Show that Practicals can design proprietary simulations for serious clients. Position custom work as a strategic capability, not a side service.

**Buyer Question:** Can we have a simulation built specifically for our organisation?

**Belief Created:** "They can build something proprietary for us. This is serious design work."

**Risk Reduced:** "Our business is too specific for a standard simulation."

---

### Sections

1. When custom simulation makes sense (200+ employees in annual development; specific business model; need for proprietary assessment tool; corporate academy programme; dealer or franchise network)
2. The design process (7 phases: objectives → company analysis → game engine design → 3–5 testing rounds → design → production → facilitator transfer)
3. Timeline (4–7 months typical)
4. Examples from past custom work:
   - ProBank (Home Credit Bank): Strategic banking simulation for 20,000+ employee deployment
   - Airport Simulation (Pulkovo): Four interlinked modules across full airport operations
   - Educational System (Latvian Ministry of Education): 40 board games for 800+ schools
5. What organisations own after development (physical kits, digital assets, facilitator manuals, training rights)
6. Facilitator handover and quality support

**CTA:** `Discuss a Custom Simulation for Your Organisation`

---

## 6.11 LICENSING & INTERNAL FACILITATOR ENABLEMENT

**Page Job:** Explain the internal delivery model for organisations that want to own the simulation.

**Buyer Question:** Can our internal trainers deliver this without hiring Practicals each time?

**Belief Created:** "We can own this capability internally, with proper support."

**Risk Reduced:** "We can't rely on an external provider for every cohort." / "We need to own this programme."

---

### Sections

1. When licensing is appropriate vs when founder-led delivery is better
2. What licensing includes (trainer training, certification for up to 4 trainers, manuals, materials kit for 16 participants, legal usage rights, 6-month support)
3. Simulations available for licensing (Expansion, Frontline, Islands & Bridges, Peak Negotiator, Time Mentor Office, Time Mentor Life Balance as games; MERKIS, President, ProBank, Airport as simulations requiring more extensive facilitator training)
4. Facilitator training depth (simulations require 3–5 participations + formal training day; games require less)
5. Quality and consistency standards
6. Supervision service for first deliveries

**CTA:** `Discuss an Internal Facilitator Programme`

---

## 6.12 WHO IT'S FOR — OVERVIEW PAGE

**Page Job:** Give buyers a clear entry point by role. Present all six audience types with equal visual weight and route each to their dedicated page.

```
Page Job Test
─────────────────────────────────────────────────────
Buyer Question:    I know I need simulations — but which path is right for my role?
Risk Reduced:      Buyer feels the site is not designed for their specific context.
Proof Used:        None — this is a routing page, not a proof page.
Next Step Created: Click through to the relevant audience page.
─────────────────────────────────────────────────────
```

**Structure:** Two-column grid. Left column: Corporate Buyers (HR & L&D Leaders / Corporate Academies / Senior Executive Sponsors). Right column: Educational Buyers (Executive Education & Universities / Business Schools / Executive MBA Programmes). Each tile: role label, two-sentence description of what they are looking for, link to their page.

**No proof required on this page. No CTA other than "→" on each tile.**

---

## 6.13 FOR HR & L&D LEADERS

**Page Job:** Address the corporate L&D buyer with language and use cases they recognise. Give them the internal justification material they need.

```
Page Job Test
─────────────────────────────────────────────────────
Buyer Question:    How do simulations fit my L&D strategy? Can I justify this to my CHRO?
Risk Reduced:      "I can't explain this clearly enough to get internal approval."
Proof Used:        Coca-Cola HBC (talent pipeline), Reitan Group (service programme) — globally safe.
Next Step Created: Request a Consultation for Your L&D Programme / Download Catalogue.
─────────────────────────────────────────────────────
```

**Belief Created:** "This is a credible tool I can recommend without embarrassment."

**What Must Not Be Said:** "Fun," "team bonding," "innovative." No Russian state-linked names.

---

### Sections

1. How simulations fit into L&D strategy (not replacing training — adding the pressure layer that workshops cannot)
2. Typical use cases in corporate L&D:
   - Leadership pipeline development (MERKIS)
   - Talent pool assessment (MERKIS as assessment centre tool)
   - Management skills development (MAESTRO OF MANAGEMENT)
   - Negotiation capability (PEAK NEGOTIATOR)
   - Transformation and change readiness (PRESIDENT)
   - Post-merger team integration (ISLANDS AND BRIDGES)
   - Customer experience programme (FRONTLINE)
3. How to justify simulations to senior stakeholders (internal justification language; what to say to your CHRO)
4. Proof relevant to L&D buyers (Coca-Cola HBC programme structure, Reitan Group outcome)
5. How to measure value (debrief commitments, follow-up observation, 6-month behaviour review)

**CTA:** `Request a Consultation for Your L&D Programme`

Secondary: `Download Corporate Simulation Catalogue`

**Internal Links:** Simulations Overview, MERKIS, MAESTRO, PEAK NEGOTIATOR, PRESIDENT, FRONTLINE, Experience, How It Works, Request Consultation

---

## 6.14 FOR CORPORATE ACADEMIES

**Page Job:** Position simulations as part of repeatable internal development systems. Address the need for multi-cohort delivery, internal ownership, and licensing.

```
Page Job Test
─────────────────────────────────────────────────────
Buyer Question:    Can we build simulations into our internal development system at scale?
Risk Reduced:      "We can't rely on an external provider for every cohort."
Proof Used:        Home Credit Bank (20,000+ employees, multi-level deployment) — verify naming permission.
Next Step Created: Discuss a Corporate Academy Programme.
─────────────────────────────────────────────────────
```

**Belief Created:** "We can build this into our internal learning architecture."

**Risk Reduced:** "We can't depend on an external provider every time we run a cohort."

---

### Sections

1. How simulations serve corporate academies (repeatable, consistent, pressure-based, measurable)
2. Multi-cohort delivery options
3. Custom simulation development for academy programmes
4. Internal facilitator licensing and certification
5. Programme architecture across levels (MERKIS deployed across frontline, managers, and senior leaders at a major consumer finance organisation — verify naming permission before publishing)
6. Quality and consistency control across cohorts

**CTA:** `Discuss a Corporate Academy Programme`

**Internal Links:** Licensing & Internal Facilitation, Custom Simulation Design, MERKIS, Experience, Request Consultation

---

## 6.15 FOR SENIOR EXECUTIVE SPONSORS

**Page Job:** Address the business leader approving or sponsoring the programme. Not an L&D professional — an executive who needs to believe this is worth the investment and will not embarrass them.

```
Page Job Test
─────────────────────────────────────────────────────
Buyer Question:    Will this hold up in front of our senior people? What do we actually get?
Risk Reduced:      "Executives will not take this seriously." / "Is this worth the investment?"
Proof Used:        Coca-Cola HBC early promotion outcomes; boutique quality signal (founder in room).
Next Step Created: Request a Consultation.
─────────────────────────────────────────────────────
```

**Belief Created:** "This is serious enough for our senior people. The person running it is credible."

---

### Sections

1. What executives experience in a simulation (compressed business reality, not classroom)
2. What becomes visible (leadership patterns under pressure — not self-reported, not survey-derived)
3. What changes (specific behavioural commitments documented in the debrief, not a feedback report)
4. Boutique quality assurance (the person who designed the simulation is often in the room)
5. Executive-level proof: Coca-Cola HBC talent pipeline with early promotions confirmed by development data; Stockholm School of Economics MBA final module replacement

*Do not reference Sberbank or any Russian state-linked organisation on this page.*

**CTA:** `Request a Consultation`

**Internal Links:** How It Works (method rigour), Experience (proof), About / Founder (credibility), Request Consultation

---

## 6.16 FOR EXECUTIVE EDUCATION & UNIVERSITIES

**Page Job:** Position Practicals as a credible partner for business schools, executive MBA programmes, and executive education providers. Required page — not optional.

```
Page Job Test
─────────────────────────────────────────────────────
Buyer Question:    Can simulations work inside our programme without diluting academic rigour?
Risk Reduced:      "This is corporate training, not academic material." / "Our faculty won't accept this."
Proof Used:        Stockholm School of Economics (MBA module); BA School of Business and Finance (guest lecturing since 1997).
Next Step Created: Discuss a Simulation Module for Your Programme.
─────────────────────────────────────────────────────
```

**Belief Created:** "This can strengthen our programme without compromising academic rigour."

**What Must Not Be Said:** "Fun module," "engaging break from theory," "team game." Do not position simulations as light relief from academic content.

---

### Section 1 — Why Simulations Fit Executive Education

"Executive education faces a persistent challenge: participants know what good leadership looks like in theory. They have read the cases, understood the frameworks, discussed the decisions. What they have not done — what the classroom cannot provide — is practise making those decisions under real pressure with real consequences.

Simulations close that gap. Not as entertainment. As structured pressure environments with rigorous debrief."

---

### Section 2 — How Simulations Work as Academic Modules

"A Practicals simulation functions as a standalone module within an existing programme — occupying one to three days of curriculum time, contributing to experiential learning outcomes, and structured around a debrief that connects the simulation experience to the programme's core academic themes.

Simulations are not disconnected from theory. They are theory under pressure. MERKIS has been used to conclude MBA strategy modules. PEAK NEGOTIATOR has been integrated within negotiation and commercial law programmes. PRESIDENT has been used in governance, entrepreneurship, and strategic leadership courses."

---

### Section 3 — Simulations Suitable for Academic Use

| Simulation | Academic Context | Level | Duration |
|---|---|---|---|
| MERKIS | Strategy, leadership, business simulation | MBA, Exec MBA, EMBA | 1.5–2.5 days |
| PEAK NEGOTIATOR | Negotiation, commercial strategy, law | MBA, specialist programmes | 1–3 days |
| PRESIDENT | Governance, strategy, leadership | MBA, executive education | 2 days |
| EXPANSION | International business, retail strategy | MBA, undergraduate | 1 day |
| VALUES IN ACTION | Organisational behaviour, culture | MBA, leadership programmes | 1–2 days |

---

### Section 4 — Faculty Collaboration

"Practicals works with programme directors and faculty to integrate simulations into existing curriculum structures. This can include:

- Aligning simulation scenarios to course themes and business concepts
- Co-designing debrief sessions with faculty members
- Providing academic framing documents for pre- and post-simulation reflection
- Guest lecturing on simulation-based learning methodology
- Training faculty to facilitate simulations independently (where appropriate)"

---

### Section 5 — Proof From Academic Contexts

"MERKIS has replaced the final module of an MBA strategy programme at Stockholm School of Economics — verify exact statement with SSE before publishing.

Uģis Strauss has been a guest lecturer at BA School of Business and Finance since 1997. Business 24h — verify details with Ugis before including."

*All academic proof claims must be confirmed before publication. See Proof Governance File.*

---

### Section 6 — Student and Executive Versions

"Most simulations can be configured for student groups (undergraduate, MBA) or executive participants (senior managers, executives in open programmes). Configuration adjusts scenario complexity, competitive pressure, and debrief focus."

---

### CTA

`Discuss a Simulation Module for Your Programme`

**Internal Links:** MERKIS, PEAK NEGOTIATOR, PRESIDENT, EXPANSION, VALUES IN ACTION, How It Works, Experience, About / Founder, Request Consultation

---

## 6.17 FOR BUSINESS SCHOOLS

**Page Job:** A shorter, focused page addressing the specific context of business schools — faculty integration, academic calendar, student audience, assessment alignment.

```
Page Job Test
─────────────────────────────────────────────────────
Buyer Question:    How does this work inside a business school course or programme?
Risk Reduced:      "This is designed for corporate training, not academic delivery."
Proof Used:        Stockholm School of Economics; BA School of Business and Finance.
Next Step Created: Discuss a Simulation Module for Your Programme.
─────────────────────────────────────────────────────
```

**Sections:** Academic calendar integration; student-level configuration; assessment and reflection alignment; faculty role; proof; CTA.

---

## 6.18 FOR EXECUTIVE MBA PROGRAMMES

**Page Job:** Address the specific context of EMBA programmes — senior participants with business experience, time-compressed modules, application-focused learning.

```
Page Job Test
─────────────────────────────────────────────────────
Buyer Question:    Will this hold up in front of experienced executives doing an EMBA?
Risk Reduced:      "Our EMBA participants are senior. This needs to be substantive."
Proof Used:        Stockholm School of Economics MBA module; MERKIS format and pressure level.
Next Step Created: Discuss a Simulation Module for Your Programme.
─────────────────────────────────────────────────────
```

**Sections:** Why simulations serve EMBA specifically (experienced participants need pressure, not instruction); MERKIS and PRESIDENT as primary EMBA simulations; debrief design for experienced groups; module integration options; proof; CTA.

---

## 6.19 ABOUT

**Page Job:** Make Ugis credible as founder and simulation architect. Position the company as a serious institution without making it feel anonymous or corporate.

**Buyer Question:** Who is behind this? Is there a credible person I can reference internally?

**Belief Created:** "There is a serious designer behind the system. I know who I am dealing with."

**What Must Not Be Said:** "Passionate," "visionary," "journey," "guru," "transformative," "innovative." Do not position as a motivational speaker or personal brand.

---

### Section 1 — Company Statement

"Practicals / Nordic Training International designs and delivers business simulations for corporations, executive education programmes, and business schools.

Founded in Riga in 1998, the company has spent 27 years building structured business pressure environments where leaders, managers, and executives make decisions, face consequences, expose behavioural patterns, and convert the experience into performance change.

The company is not a general training provider. It is a simulation design and delivery firm."

---

### Section 2 — Founder Profile

**Uģis Strauss — Founder and Simulation Architect**

Professional portrait.

"Uģis Strauss has spent 27 years designing business simulations for corporate and educational use.

He has created 25+ business simulations — from real-time enterprise management environments to negotiation tournaments to custom banking and airport systems. He has delivered leadership development across 15+ countries, trained more than 120 corporate facilitators, and built custom simulation systems for organisations including Home Credit Bank, Pulkovo Airport, and the Latvian Ministry of Education.

His academic background is in Mathematics (University of Latvia) and European Studies (College of Europe, Warsaw). He has been a guest lecturer at BA School of Business and Finance since 1997.

He is the person who designs the simulations. He is often in the room when they are delivered."

---

### Section 3 — Company Timeline

Key milestones only. Remove anything that reads as a Russian state relationship if it creates risk:

- 1998 — Nordic Training International founded, Riga
- 2000 — First international office (Kiev)
- 2001 — First simulation (MERKIS) designed
- 2002 — TimeMentor created (first time management simulation of its type globally)
- 2003 — First ASTD international conference participation
- 2004 — Mr. President simulation designed
- 2009 — Simulation licensing model established
- 2010 — ProBank custom simulation completed for Home Credit Bank
- 2011 — Peak Negotiator designed; educational games to 800+ Latvian schools
- 2012 — Airport simulation completed for Pulkovo Airport
- 2014 — Frontline simulation completed; Gulf / Middle East delivery begins
- 1998–present — 100+ corporate clients, 15+ countries

---

### Section 4 — The Design Philosophy

"The simulations are not off-the-shelf products. Each one was designed around a specific behavioural reveal — a gap between what people believe they do and what they actually do when pressure arrives.

The design precision comes from a mathematical background. The delivery quality comes from 27 years of watching how people behave when the stakes feel real."

---

### CTA

`Request a Consultation`

Secondary: `View Simulation Portfolio →` and `See the Company History →`

---

## 6.20 DOWNLOAD CATALOGUE

**Page Job:** Provide a professional, forwardable internal asset. Capture lead data without friction.

**Buyer Question:** Is there something I can take away and share with my colleagues?

**Belief Created:** "There is a serious document I can forward internally to build the case."

---

### Page Structure

"The Corporate Simulation Catalogue describes the Practicals simulation portfolio — business challenge, participant experience, format, duration, and observed outcomes. It is designed to be forwarded to HR teams, leadership committees, or procurement."

Optional: short vs. full version. Short version (overview + one-page per simulation) = lower friction, no form. Full version (case studies, delivery details, custom options) = form required.

**Form fields (required):** Name, business email, organisation, role, country.
**Form fields (optional):** Area of interest, estimated participant number.

**CTA Button:** `Download the Corporate Simulation Catalogue`

**Post-download:** Email delivery with link + "If you have a specific challenge, we are ready to discuss it" + Request Consultation link.

---

## 6.21 REQUEST CONSULTATION

**Page Job:** Professional B2B inquiry conversion. Make the buyer feel they are initiating a serious business conversation.

**Buyer Question:** How do I start a real conversation about this?

---

### Form Fields

Required: First and last name, business email, organisation, role/title, country/region

Optional but encouraged:
- Participant level (frontline / managers / senior leaders / executives / mixed / academic)
- Estimated participant number
- Primary challenge or development objective
- Interest area (dropdown: leadership simulation / negotiation / transformation / management / collaboration / customer experience / custom design / licensing / executive education / other)
- Preferred format (in-person / hybrid / not yet decided)
- Approximate timeline
- How you found Practicals
- Message

**Two form variants (tabs or separate forms):**

**For Corporate Programmes:**
CTA: `Request a Corporate Simulation Consultation`

**For Executive Education / Business Schools:**
CTA: `Request a Programme Discussion`

**Below form:** "Responses are provided within one business day. Initial consultations are conducted by Uģis Strauss or a senior programme specialist. There is no obligation to proceed."

---

## 6.22 INSIGHTS

**Page Job:** Build authority with the executive education and research-mode buyer. Serve long-cycle buyers who are not ready for consultation.

```
Page Job Test
─────────────────────────────────────────────────────
Buyer Question:    Is there substantive intellectual thinking behind this, or just product marketing?
Risk Reduced:      "This looks like a vendor, not a serious expert."
Proof Used:        Embedded in article content — simulation mechanics, debrief methodology, academic examples.
Next Step Created: Discuss a Simulation Programme (soft) / Download Catalogue (content).
─────────────────────────────────────────────────────
```

**Strategic justification:** Executive education buyers research slowly. Academic buyers want to see evidence of intellectual depth, not just a product catalogue. Insights pages serve both. They also support organic search and can be shared in professional contexts.

**The site launches with exactly three articles. No placeholder "future articles" in the architecture.**

**Article 1 — "Why Simulations Reveal What Training Cannot"**
The pressure-behaviour gap argument. The core intellectual case for simulation-based learning. Explains why the gap between believed behaviour and actual behaviour under pressure is where most performance problems live — and why that gap cannot be addressed by describing correct behaviour.

**Article 2 — "The Debrief: Where Simulation Becomes Development"**
The facilitation argument. Why most organisations underestimate the debrief stage. What a skilled debrief does that a review of results cannot. Why the debrief is the most important hour in any simulation programme.

**Article 3 — "How Business Schools Use Simulation-Based Learning"**
Academic credibility piece. How simulations function as curriculum modules, not corporate add-ons. References MERKIS at Stockholm School of Economics and the BA School of Business and Finance context. Addresses the faculty scepticism that simulations are not academically serious.

*New articles are added to the site when they are written. They are not planned speculatively in the architecture.*

**CTA on all Insights pages:** `Discuss a Simulation Programme` (soft) | `Download Simulation Catalogue` (content)

---

# 7. Reusable Page Templates

---

## Template A — Individual Simulation Page

**Structure (11 sections):**

1. **The Business Problem** — one paragraph describing the real organisational challenge this simulation addresses; written from the buyer's perspective

2. **The Simulation Promise** — one sentence stating what the simulation does

3. **Who It Is For** — target level, programme context, who benefits, who does not benefit

4. **The Scenario** — what participants actually experience; written as a scenario description, not a product description

5. **What Participants Do** — concrete activity list; precise enough to be credible, not so detailed it becomes a facilitator manual

6. **What Gets Revealed** — the diagnostic value; named behavioural patterns that become visible; this is the most important section on every individual simulation page

7. **What Changes After** — the transfer logic; what is different at work after the simulation and debrief

8. **Programme Format Table:**

| Parameter | Specification |
|---|---|
| Duration | |
| Participants | |
| Team size | |
| Format | |
| Language availability | |
| Delivery | |
| Customisation | |

9. **Customisation Options** — what can be adapted and how

10. **Use Cases** — corporate use cases, and (where applicable) executive education use cases

11. **Proof** — two to three verified proof items (case reference, outcome data, or testimonial)

**CTA:** `Request a Consultation About [Simulation Name]`
Secondary: `Download Simulation Catalogue`

---

## Template B — Solution Page

**Structure (8 sections):**

1. **The Business Problem** — what this challenge looks like in practice; language from the buyer's world

2. **Why Ordinary Development Often Fails Here** — why workshops, case studies, or standard training do not resolve this specific challenge

3. **What Pressure Reveals** — what becomes visible when this challenge is addressed through simulation

4. **Relevant Simulations** — cards linking to 1–3 relevant simulation pages; brief positioning of each

5. **Typical Participant Profile** — level, function, programme context

6. **Typical Programme Formats** — one-day assessment, multi-day development, combined assessment + development, academic module

7. **Observed Behavioural Outcomes** — specific, named, non-vague outcomes; no "increased engagement"

8. **Proof Examples** — 1–2 verified case references

**CTA:** `Request a Consultation About [Solution Name]`

---

## Template C — Case Study Page

**Structure (10 sections):**

1. **Client Context** — organisation type, sector, scale; do not name if naming is not confirmed
2. **Business Challenge** — the specific problem that prompted the engagement
3. **Simulation Used** — which simulation(s), and why
4. **Customisation Applied** — what was adapted for the client's context
5. **Delivery Format** — duration, participant numbers, location, format
6. **What Happened** — narrative of the simulation experience; specific, concrete, not generic
7. **What Was Revealed** — the diagnostic layer; what behavioural patterns became visible
8. **Outcome** — what changed; what was measured or observed; careful language on ROI claims
9. **Client Quote** — if verified and approved
10. **Related Resources** — relevant simulation page, relevant solution page

**CTA:** `Request a Consultation About a Similar Programme`

---

## Template D — Audience Page (For HR & L&D / For Executive Education / For Corporate Academies)

**Structure (6 sections):**

1. **Who This Page Is For** — precise audience description
2. **The Core Challenge This Buyer Faces** — their professional context, their anxiety
3. **How Simulations Address That Challenge** — specific to their role and context
4. **Typical Use Cases** — three to five concrete programme types relevant to this audience
5. **Proof Relevant to This Audience** — case studies or outcomes most relevant to their context
6. **Common Questions from This Audience** — three to four FAQ items written in the buyer's voice

**CTA:** Audience-appropriate (e.g., `Request a Consultation for Your L&D Programme` / `Discuss a Simulation Module for Your Programme`)

---

## Template E — Insights / Article Page

**Structure:**

- **Headline** — specific and substantive; no clickbait
- **Opening argument** — three to four sentences stating the core claim
- **Body** — three to five sections with subheadings; referenced to simulation examples where relevant
- **Practicals perspective** — one paragraph connecting the article argument to how Practicals addresses this through simulation design
- **Closing observation** — one paragraph; no "In conclusion"
- **CTA** — `Discuss This with Us` (soft) | `Download Simulation Catalogue` (content)

Tone: considered, precise, non-promotional. Written as a professional practitioner, not as a marketer.

---

# 8. Content Data Models

The site is a templated content system. These four data models underpin every page. Claude Code must define these models before building any page. Each simulation page, solution page, case study page, and proof claim is a record in one of these models, populated once and rendered through a template.

---

## Model A — Simulation

Every simulation is one record. All simulation pages render from this model.

```
simulation {
  id:                  slug (e.g. "merkis")
  name:                string (e.g. "MERKIS")
  tagline:             string — the business problem in one line
  category:            enum [enterprise-decision-strategy | negotiation-commercial |
                             management-productivity | collaboration-trust |
                             customer-experience | culture-values]
  summary:             string — 2–3 sentence description for cards and overview
  business_problem:    long text — buyer-voice description of the problem
  simulation_promise:  string — one sentence what the simulation does
  who_it_is_for:       {
                         target_level: string
                         programme_context: string
                         not_suitable_for: string
                       }
  scenario:            long text — written as scenario, not product description
  what_participants_do: string[] — concrete activity list
  what_gets_revealed:  string[] — named behavioural patterns
  what_changes_after:  string[] — specific transfer outcomes
  format: {
    duration:          string (e.g. "1.5–2.5 days")
    participants_min:  integer
    participants_max:  integer
    team_size:         string
    format:            enum [in-person | hybrid | adaptable]
    languages:         string[] (e.g. ["English", "Russian", "Latvian"])
  }
  customisation_options: string[]
  corporate_use_cases:   string[]
  academic_use:          boolean
  academic_context:      string | null — which academic programmes, if any
  proof_items:           ProofClaim[] — references to proof model records
  related_simulations:   simulation.id[]
  related_solutions:     solution.id[]
  cta_primary:           string
  cta_secondary:         string
  what_must_not_be_said: string[]
}
```

---

## Model B — Solution

Every solution area is one record. All solution pages render from this model.

```
solution {
  id:                  slug (e.g. "negotiation-commercial-performance")
  title:               string
  business_problem:    long text — buyer-voice description
  why_training_fails:  long text — why standard development does not solve this
  pressure_reveals:    long text — what becomes visible in simulation
  relevant_simulations: simulation.id[] — ordered by primary relevance
  participant_levels:  string[]
  programme_formats:   string[] — one-day, multi-day, assessment, academic module
  outcomes:            string[] — specific, named, non-vague
  proof_items:         ProofClaim[]
  cta_primary:         string
  internal_links:      page.url[]
}
```

---

## Model C — Case Study

Every case study is one record. Rendering is blocked until `public_safe` and (where needed) `client_approved` are both `true`.

```
case_study {
  id:                  slug
  display_name:        string — approved public name OR anonymised label
  client_name:         string — internal only; may differ from display_name
  client_sector:       string
  public_safe:         boolean — MUST be true before any public rendering
  homepage_safe:       boolean — MUST be true before appearing in homepage proof
  client_approved:     boolean — MUST be true before named case study is published
  sensitivity:         enum [none | low | medium | high]
  sensitivity_reason:  string | null
  challenge:           long text
  simulation_used:     simulation.id[]
  customisation:       string
  delivery_format:     string
  participant_count:   string
  what_happened:       long text
  what_was_revealed:   long text
  outcome:             long text
  quote:               string | null
  quote_attribution:   string | null — only populate when client_approved = true
  related_simulations: simulation.id[]
  related_solutions:   solution.id[]
  cta:                 string
}
```

---

## Model D — Proof Claim

Every claim that appears on any page is first a record in this model. No proof claim may be added to any page without a corresponding record that has been reviewed. This is the central proof governance file.

```
proof_claim {
  id:                  string
  claim_text:          string — the exact claim as it will appear on the page
  source:              string — file or document where this was found
  verification_status: enum [verified | needs-verification | unknown | disputed]
  public_safe:         boolean
  homepage_safe:       boolean
  nav_adjacent_safe:   boolean — safe for proof strip, footer badge, nav-adjacent blocks
  catalogue_safe:      boolean — safe for catalogue opening section
  deeper_page_only:    boolean
  sensitivity:         enum [none | low | medium | high]
  sensitivity_reason:  string | null — e.g. "Sanctioned entity" / "Pending client approval"
  client_approval_needed: boolean
  client_approval_status: enum [not-required | pending | approved | declined]
  notes:               string
}
```

**Implementation rule:** Claude Code must create the proof claim data file (JSON or equivalent) and populate it with all claims from the Proof Governance Table (Section 11) before writing any page copy. Any claim with `verification_status: needs-verification` is rendered as a placeholder in the CMS draft — not published until status is updated to `verified`.

---

# 9. Reusable Component System

---

## C1 — Proof Strip (Compact)

Used: homepage, simulation overview, section footers

Content: Founded year | Years of delivery | Simulations in portfolio | Countries | Clients served

Variants: text-only (light pages), icon + number (dark sections)

---

## C2 — Simulation Card

Used: simulations overview, homepage portfolio preview, solution pages, audience pages

Fields: simulation name | business problem headline | duration | participant range | target level | one outcome line | CTA link

Variants: full card (overview page), compact card (homepage), comparison row (table view)

---

## C3 — Solution Card

Used: solutions overview, homepage problems grid

Fields: challenge name | two-sentence problem description | relevant simulations (listed) | link to solution page

---

## C4 — Case Study Card (Preview)

Used: experience overview, homepage (optional), solution pages

Fields: client sector label | challenge summary | simulation used | one outcome line | link to full case

---

## C5 — CTA Block (Double)

Used: page endings, homepage, experience page

Two options side by side:
- Primary: `Request a Corporate Simulation Consultation`
- Secondary: `Download Corporate Simulation Catalogue`

Variants: dark background (primary sections), light background (page endings)

---

## C6 — Founder Credibility Block

Used: homepage, about page, experience page, executive education page

Fields: professional portrait | name + title | 2–3 credential sentences | key proof numbers | link to About / Founder

---

## C7 — Boutique Firm Block

Used: homepage, delivery page, about page, for HR & L&D

Content: short explanation of boutique positioning as a deliberate strategic choice; bullet list of boutique advantages (direct access, founder-led, senior facilitation, no junior army)

---

## C8 — Delivery Formats Block

Used: simulation pages, delivery page, executive education page

Table or tiles: In-Person | Hybrid (where available) | Internal Licensing | Custom Design

---

## C9 — Executive Education Block

Used: homepage, simulations overview, relevant simulation pages

Content: brief statement that simulations are used in MBA, EMBA, and executive education programmes; which simulations are suitable; link to Executive Education section

---

## C10 — Download Catalogue Block (Inline)

Used: high-intent pages (simulation pages, solution pages, experience page)

Compact: "Download the Corporate Simulation Catalogue" + one-line description + link/button

---

## C11 — Comparison Table

Used: simulations overview

Columns: simulation | business problem | duration | participants | level | format | academic use

---

## C12 — Format Specification Table

Used: every individual simulation page

Columns: parameter | specification (see Template A, Section 8)

---

## C13 — Testimonial Block

Used: experience page, simulation pages, audience pages

Fields: quote | name | role | organisation | simulation used

Governance: all testimonials must be approved by named individuals before publication. Incomplete attribution = do not publish.

---

## C14 — Client Sector Grid

Used: experience page, homepage proof strip

Grid of sector labels with representative client names. Globally safe clients only on homepage-level components.

---

## C15 — Proof Governance Label (Internal CMS use only)

Internal label for each proof claim: `Verified` / `Needs verification` / `Approved for homepage` / `Deeper pages only` / `Pending client approval`

Not visible to site users. Used to manage proof accuracy during implementation.

---

## C16 — FAQ / Objection Block

Used: How It Works, Delivery, Executive Education, simulation pages

Structure: question (written in buyer's voice) | answer (direct, non-defensive)

Example questions:
- "Will our executives take this seriously?"
- "Is this adaptable to our industry?"
- "What happens if participants don't engage?"
- "How is this different from a case study?"
- "Can faculty facilitate the simulation independently?"

---

## C17 — Academic Integration Note

Used: relevant simulation pages, executive education section

Short block: which academic programmes this simulation has been used in, how it integrates with curriculum, faculty collaboration options.

---

# 10. Internal Linking Strategy

## Core Linking Rules

**Simulations link to:**
- Relevant solution pages ("If this challenge resonates, see our Solution page for...")
- How It Works (method context)
- Experience / Case Studies (proof)
- Related simulations ("Also relevant for similar challenges:")
- Request Consultation

**Solutions link to:**
- Relevant simulation pages (primary navigation from solution to product)
- Case studies demonstrating this solution in practice
- Relevant audience page (For HR & L&D, For Executive Education)
- How It Works

**Case Studies link to:**
- The simulation used
- The relevant solution
- Experience overview
- Request Consultation

**How It Works links to:**
- Custom Simulation Design (for buyers who want proprietary solutions)
- Licensing (for buyers who want internal delivery)
- All simulation pages (contextual references throughout the page)
- Request Consultation

**Executive Education pages link to:**
- MERKIS, PEAK NEGOTIATOR, PRESIDENT, EXPANSION, VALUES IN ACTION (simulations suitable for academic use)
- How It Works
- Experience → BA School / Stockholm School case studies
- About / Founder (guest lecturer credential)
- Request Consultation → "Discuss a Simulation Module for Your Programme"

**About links to:**
- Experience (institutional proof)
- Request Consultation

**Experience links to:**
- All case study pages
- Simulations (the tools behind each case)
- Request Consultation

**Download Catalogue appears from:**
- Homepage (double CTA block)
- Simulations overview (footer CTA)
- All individual simulation pages (inline C10 component)
- Experience page (secondary CTA)
- For HR & L&D page
- Every page footer navigation

## Orphaned Page Prevention

Every page in the sitemap must be reachable from at least two other pages in the site and from the navigation. Pages reachable only from the nav are under-linked. Review before implementation.

---

# 11. Proof Architecture

## Layer 1 — Compact Proof (Homepage, Navigation-Adjacent)

Appears: homepage proof strip, nav footer badge, page headers for Experience

Content:
- Founded 1998
- 27 years of delivery
- 25+ simulations developed
- 11 in current portfolio
- 15+ countries
- 100+ corporate clients

Client name line (globally safe multinational names only — see Section 12 for Russian client guidance):
*Coca-Cola HBC · Nestlé · GSK · AstraZeneca · P&G · FedEx · Bosch · SEB · Nordea · Reitan Group · Heidelberg Cement · Stockholm School of Economics*

---

## Layer 2 — Contextual Proof (Mid-Page, Inline)

Appears: within simulation pages, solution pages, how it works, audience pages

Examples:
- "MERKIS has been used as an assessment centre tool for talent pool selection — including a programme involving 600+ candidates."
- "FRONTLINE was customised for the convenience retail sector and deployed across 190 franchise partners."
- "In the largest single deployment of a Practicals simulation, ProBank reached 20,000+ employees across multiple seniority levels."
- "MERKIS replaced the final module of an MBA strategy programme at Stockholm School of Economics."

---

## Layer 3 — Deep Proof (Experience, Case Studies, About)

Full case studies, client lists by sector, testimonials, founder credentials, company history. Maximum specificity. Subject to client approval before publication.

---

## Layer 4 — Academic Proof (Executive Education Section, Relevant Simulation Pages)

- Stockholm School of Economics — MERKIS MBA integration
- BA School of Business and Finance — guest lecturing since 1997
- Business 24h — confirm details with Ugis

---

## Proof Hierarchy by Page

| Page | Primary Proof Type | Secondary Proof |
|---|---|---|
| Homepage | Compact (numbers + names) | Boutique credibility |
| Simulations Overview | Simulation-level outcomes | Client sector references |
| Individual Simulation | Case references + outcomes | Testimonial |
| Solutions | Solution-level outcomes | Case link |
| How It Works | Methodological (specific simulation mechanics) | Coca-Cola HBC follow-up case |
| Experience | Institutional (full history, sectors, scale) | All case previews |
| Case Studies | Client-specific (challenge, outcome, quote) | Simulation link |
| Executive Education | Academic deployment (SSE, BA School) | Founder credential |
| About | Founder credential (full) | Company history |

---

# 12. Proof Governance Table

| Claim | Source | Proof Strength | Public-Safe? | Homepage-Safe? | Deeper-Pages-Only? | Verification Needed | Notes |
|---|---|---|---|---|---|---|---|
| Founded 1998 | CV, History.md | Strong | Yes | Yes | No | Confirm official founding date | Can state on all pages |
| 27 years of delivery | Derived from 1998 | Strong | Yes | Yes | No | None | Update annually |
| 25+ simulations developed | CV.md | Medium | Yes | Yes | No | Verify exact count including school games | Including educational games takes count higher; keep to "simulation and game design" count |
| 11 simulations in current portfolio | Catalogue | Strong | Yes | Yes | No | Confirm active portfolio | Gulf Catalogue lists 10; add VALUES IN ACTION |
| 15+ countries of delivery | Catalogue, History | Medium | Yes | Yes | No | Confirm exact list | Verify current vs historical |
| 100+ corporate clients | Client List | Medium | Yes | Yes | No | Verify count from client list | Client list shows 100+ names across sectors |
| 120+ facilitators trained | CV.md | Medium | Yes | No | Yes | Verify — CV says "120+ management trainers trained for NTI Internal Trainer University" | May refer specifically to NTI trainer university context |
| ProBank / Home Credit Bank — 20,000+ employees | Case Studies 1.md | Strong | Conditionally | No | Yes | Verify client permission to name and describe | Home Credit Bank is Czech/Chinese-owned, Russian operations — check current reputational status |
| Major financial institution — 600+ candidates (Sberbank — do not name publicly) | Case Studies 1.md | Strong | Conditionally | No | Yes — deeper pages only; anonymised as "major financial institution" | Sberbank is a sanctioned Russian state bank. Never name on homepage, proof strip, nav-adjacent, catalogue, or assessment solution page. Anonymised form is approved for assessment solution page (6.5a) and case study deeper context only. | CLAIM-D SENSITIVE. Anonymised version is the only permitted public form. Review legal position before any named use. |
| Assessment — cohort comparison proof (600+ candidates) | Derived from Sberbank case | Medium (anonymised) | Yes (anonymised only) | No | Assessment solution page (6.5a) and Experience page only | The anonymised claim "major financial institution, 600+ candidates" is the permitted form. No further detail. | Use as proof of cohort-scale assessment delivery, not as a named case study. |
| Evraz talent assessment | Case Studies 1.md | Conditionally safe | No | No | Background context only | Evraz is Abramovich-linked and heavily sanctioned | Do not use publicly |
| Reitan Group / Narvesen | Case Studies 1.md | Strong | Yes | No | No — can appear on experience and case study pages | Verify client permission to name | Norwegian company; no reputational risk; strong proof |
| Coca-Cola HBC case | Case Studies 1.md | Strong | Yes | No | No — experience and case study level | Verify client permission and specific approval | Multinational, globally safe |
| VimpelCom / Beeline — 50 offices | Cases, Peak Negotiator description | Medium | Conditionally | No | Deeper pages only | VimpelCom is now Veon; Russian origins; use "major telecom operator" framing | Do not name on key pages |
| Stockholm School of Economics — MBA integration | Case Studies 1.md | Strong | Yes | Yes | No | Verify client permission | Premium academic proof; use prominently |
| BA School of Business and Finance — guest lecturing since 1997 | CV.md | Strong | Yes | Yes | No | Confirm current status | Professional academic credential |
| Business 24h | Referenced in brief | Unknown | Unknown | Unknown | Unknown | Verify details with Ugis | No source material found — ask Ugis |
| Pulkovo Airport — custom simulation | Case Studies 1.md | Medium | Conditionally | No | Deeper pages only | Pulkovo is a Russian airport; frame as "major international airport" on higher-level pages | Custom design proof; valuable but requires careful naming |
| Latvian Ministry of Education — 800 schools | Case Studies 1.md | Strong | Yes | No | Appropriate deeper pages | Verify with Ugis | Good proof of design at scale; less relevant for corporate buyer |
| Testimonials (Coca-Cola HBC, Reitan, etc.) | Testimonials.md | Varies | Conditionally | No | Deeper pages only | Each testimonial must be individually approved by the named individual before publication | Do not publish without verified approval |
| Client logos | None confirmed in files | N/A | Conditionally | Only with permission | Only with permission | Each client must individually grant logo use permission | Do not use any logo without written permission |

---

# 13. Russian Legacy Client Handling

## The Risk

Many of Practicals' most impressive historical case studies involve Russian corporations. Some of these are:

- **Sanctioned entities:** Sberbank, VTB24, Evraz, Gazprom Neft, Lukoil, Russian Railways
- **Politically sensitive:** Any Russian state-linked organisation
- **Reputationally complex:** Any large Russian company post-2022

Global multinational buyers — particularly those based in the EU, UK, US, Gulf States, or with US/UK parent companies — may react negatively if they see these names prominently displayed.

## The Policy

**Never display on homepage or primary proof strips:**
Sberbank, VTB24, Evraz, Gazprom Neft, Lukoil, Russian Railways, Irkutsk Energo, Rostelekom, MTS, VimpelCom (Beeline)

**Use with care and anonymisation on deeper pages (case studies, experience):**
Frame as "major European financial institution" / "major telecom operator" / "international energy company" / "major Russian airport" — omit names unless specifically approved and contextually safe

**Acceptable to use, verify current status:**
Home Credit Bank (Czech/Chinese-owned, Russian operations — check current status), Heidelberg Cement (German-owned operations), ABB, Samsung (not Russian), Ericsson (not Russian)

**Safe globally safe proof to lead with everywhere:**
Coca-Cola HBC, Nestlé, GSK, AstraZeneca, P&G, Bosch, FedEx, Reitan Group, SEB, Nordea, Swedbank, Heidelberg Cement, Stockholm School of Economics, BA School of Business and Finance

## The Framing Approach

Historical work in Russia and the former Soviet space was real and substantial. It does not need to be erased — but it needs to be contextualised as historical delivery in a broader international career.

Suggested framing: "Practicals has delivered across 15+ countries, including extensive work across the Baltic states, Northern Europe, and the Gulf region."

The Russia chapter of the company history can be included in the Company History / About page as a factual timeline entry without making it the lead proof narrative.

---

# 14. CTA Architecture

## Primary CTA (Site-Wide)

**`Request a Corporate Simulation Consultation`**

Appears: navigation (persistent), homepage hero, page endings throughout site.

**Variant for Executive Education audience:**
`Request a Programme Discussion`

**Variant for Custom Design enquiries:**
`Discuss a Custom Simulation for Your Organisation`

**Variant for Licensing enquiries:**
`Discuss an Internal Facilitator Programme`

---

## Secondary CTA (Site-Wide)

**`Download Corporate Simulation Catalogue`**

Appears: navigation (persistent, secondary style), homepage, simulation pages (inline C10 component), experience page.

---

## Tertiary / Contextual CTAs

| Context | CTA Text |
|---|---|
| Homepage simulation section | `View Full Simulation Portfolio →` |
| Homepage method section | `See How Simulations Work →` |
| Simulation card | `View [Simulation Name] →` |
| Solutions overview | `Explore [Challenge Name] →` |
| Executive Education section | `Discuss a Simulation Module for Your Programme` |
| Custom Simulation page | `Discuss a Custom Simulation for Your Organisation` |
| Licensing page | `Discuss an Internal Facilitator Programme` |
| About / Founder | `View Company History →` |
| Experience | `Read Case Studies →` |
| Insights | `Discuss This with Us` (soft) + `Download Catalogue` (content) |

---

## CTA Tone Rules

**Use:** Request · Consultation · Discussion · Programme · Portfolio · Challenge · Objective · Module · Engagement

**Never use:** Book · Free · Chat · Connect · Let's talk · Reach out · Get in touch · Unlock · Discover · Start your journey · Sign up · Join · Play · Fun · Explore your potential

---

# 15. Asset Checklist

## Content Verification (Required Before Writing Final Copy)

- [ ] Confirmed list of clients that can be named publicly, by name and sector
- [ ] Current status of Home Credit Bank — reputational check post-2022
- [ ] Business 24h — what is this? Details of the programme and what can be stated
- [ ] Exact countries delivered to (current, not historical only)
- [ ] Current languages available per simulation
- [ ] Which simulations are currently deliverable (are all 11 active?)
- [ ] Which simulations are currently available for licensing
- [ ] Which simulations are suitable for executive education and which are confirmed as deployed
- [ ] Which simulations require Ugis personally vs. can be delivered by trained facilitators
- [ ] Custom simulation — is Practicals currently accepting new custom design projects?
- [ ] Sberbank case — confirm whether it can be referenced, how, and whether anonymisation is required
- [ ] Pulkovo Airport — confirm naming or anonymisation approach
- [ ] VimpelCom / Beeline — confirm naming or anonymisation approach

## Visual Assets

- [ ] Professional portrait photography for Ugis (serious, not casual)
- [ ] Photography of simulations in delivery:
  - MERKIS physical setup (production floor, toy train, assembly)
  - PRESIDENT full floor layout with 50+ participants
  - PEAK NEGOTIATOR tournament format
  - FRONTLINE game boards
  - TEAM EVEREST construction activities
  - ISLANDS AND BRIDGES game in use
- [ ] Simulation board/game photography for product pages
- [ ] Workspace / facilitation room photography

## Proof Assets

- [ ] Client logos — written permission required from each client before use
- [ ] Testimonials — written approval required from each named individual before publication
- [ ] Specific outcome data where measurable (promotion rates, performance improvements, assessment scores)
- [ ] Stockholm School of Economics — confirm what can be stated publicly about the MERKIS module
- [ ] BA School of Business and Finance — confirm current guest lecturing status and what can be stated

## Commercial and Operational

- [ ] Is pricing public or proposal-only? (Recommend: proposal-only — do not publish pricing)
- [ ] Corporate catalogue PDF — does one exist? Does it need to be designed as part of the build?
- [ ] Current contact details (confirm phone, WhatsApp, email for publication)
- [ ] Form destination — which email address or CRM system should receive form submissions?
- [ ] Legal/privacy text — who drafts Terms of Use and Privacy Policy?
- [ ] Whether video testimonials exist or can be recorded

## Legal

- [ ] Trademark / brand name — "Practicals" vs. "Nordic Training International" — which legal entity is used on the website?
- [ ] All named testimonials must be individually approved by the named person before publication
- [ ] All named case studies must be approved by the client organisation before publication
- [ ] All client logos must have written permission before display

---

# 16. Implementation Order for Claude Code

*This is the build sequence for Claude Code implementation. The critical rule: data models and proof governance come before any page content. Components come before any page layout. Homepage comes before any other page. Every subsequent page is an instance of an approved template.*

---

**Step 1 — Site Context, Brand Rules, and CLAUDE.md**
Define and document: typography stack, colour system, spacing scale, tone of voice rules (approved and forbidden language), component naming conventions, design tokens. Create a CLAUDE.md context file that Claude Code references throughout the entire build. This file is the source of truth for brand, language, and proof rules.

**Step 2 — Proof Governance Data File**
Before writing any content, create the proof claims data file (Model D from Section 8). Populate it with all claims from Section 12 (Proof Governance Table). Set `verification_status`, `homepage_safe`, `nav_adjacent_safe`, and `sensitivity` for every claim. Any claim with `verification_status: needs-verification` is a draft placeholder only — it may not be published. This step gates all content writing.

**Step 3 — Content Data Files**
Populate the four content models (Section 8):
- Simulation records: all 11 simulations, all fields
- Solution records: all 8 solution areas, all fields
- Case study records: all 5 case studies, with `public_safe` and `client_approved` flags set accurately
- Proof claim records: as created in Step 2

**Step 4 — Global Layout and Navigation**
Build: site shell, header with "Who It's For" dropdown (two-column layout: Corporate Buyers | Educational Buyers), persistent CTA buttons (Download Catalogue / Request Consultation), footer (full structure per Section 4), mobile navigation, responsive grid system.

**Step 5 — Reusable Component Library**
Build all components (Section 9) before building any page. Each component is independently testable. Sequence: C1 Proof Strip → C2 Simulation Card → C3 Solution Card → C4 Case Study Card → C5 CTA Block (double) → C6 Founder Block → C7 Boutique Block → C8 Delivery Formats → C9 Executive Education Block → C10 Catalogue Block (inline) → C11 Comparison Table → C12 Format Specification Table → C13 Testimonial Block → C14 Client Sector Grid → C16 FAQ/Objection Block → C17 Academic Integration Note.

Proof strip (C1) and client name components must only render names from proof records where `homepage_safe: true`. This is enforced at the component level, not at the content editor level.

**Step 6 — Homepage**
First full page. Serves as the visual and tonal reference for all subsequent pages. Do not proceed to Step 7 until homepage is reviewed and approved. Proof strip must only use claims with `homepage_safe: true` and `nav_adjacent_safe: true`.

**Step 7 — Simulations Overview Page**
Build using C2 (cards), C11 (comparison table), C5 (CTA block). Populate from simulation data model. All 11 simulations.

**Step 8 — Individual Simulation Page Template, Then All 11 Pages**
Build Template A first, approved before any simulation page content is written. Then populate all 11 simulation pages from the data model. Parallel-safe once the template is approved.

**Step 9 — Solutions Overview and All 9 Solution Pages**
Build Template B first. Populate for all 9 solutions. The Simulation-Based Assessment & Leadership Pipeline page (6.5a) uses Template B as its base but requires additional sections not in the standard template: the eight use cases grid, the "how the assessment works" mechanics section, the language governance note, and the extended internal justification block. Build the standard 8 solution pages from Template B first, then build the assessment page as a Template B extension. Confirm internal links from all 9 solution pages to simulation pages, and from MERKIS, PEAK NEGOTIATOR, and PRESIDENT simulation pages back to the assessment solution page.

**Step 10 — How It Works**
Long-form single page. Uses C16 (FAQ), C8 (delivery), C7 (boutique). References simulation pages throughout.

**Step 11 — Experience Overview**
Uses C1 (proof strip), C14 (client sector grid), C4 (case study cards), C13 (testimonials), C6 (founder). Only approved proof records render.

**Step 12 — Case Studies Overview and All 5 Case Study Pages**
Build Template C first. Then build individual pages. `client_approved: true` is required before any named case study is published. Pages with pending approval are built but not deployed.

**Step 13 — Who It's For — All 7 Audience Pages**
Build Template D first. Then build: Overview page, HR & L&D Leaders, Corporate Academies, Senior Executive Sponsors, Executive Education & Universities, Business Schools, Executive MBA Programmes.

**Step 14 — Delivery Section**
Build: How Delivery Works, International Engagements, Custom Simulation Design, Licensing & Internal Facilitation. Use "How Delivery Works" and "Delivery Formats" language throughout. Do not claim a global facilitator network.

**Step 15 — About Section**
Build: About Practicals, Founder page (Uģis Strauss), Company History.

**Step 16 — Download Catalogue Page**
Build form + confirmation flow + post-download email trigger.

**Step 17 — Request Consultation Page**
Build dual-form (corporate variant / executive education variant) + confirmation flow.

**Step 18 — Insights Section**
Build: overview page, article template. Populate exactly three launch articles. No placeholder articles. No "coming soon" links.

**Step 19 — Legal and Compliance Pages**
Add: Privacy Policy, Terms of Use, Cookie notice.

**Step 20 — Final Consistency Audit**
Check: all internal links resolve, all CTAs use approved language (see Section 14), all proof claims on all pages match records in the proof governance data file, no Russian state-linked names appear in any homepage-level or nav-adjacent component, no "fun" / "game" as primary category label on any strategic page, "How Delivery Works" language used throughout (no "global network" claims), all three Insights articles are published with no placeholder text.

**Step 21 — Pre-Launch Review**
Check: mobile responsiveness on all pages, form submission testing with real destination email/CRM, catalogue download flow, proof governance flags all resolved, SEO metadata on all pages, 404 handling.

---

# 17. Risks and Safeguards

| Risk | How It Manifests | Safeguard |
|---|---|---|
| Site reads as team-building | Imagery of people laughing and playing games; copy using "fun," "energising," "bonding" | Language rules enforcement; hero imagery must be serious; no "fun" on strategic pages |
| Site reads as generic training | Vague language: "unlock potential," "world-class facilitation," "transformative" | Word-level editing before implementation; specific proof replaces vague claims |
| Site reads as solo freelancer | Too much first-person from Ugis; no institutional language; no company structure visible | "Practicals / Nordic Training International" as the brand; Ugis presented as founder of a firm, not an independent consultant |
| Site overclaims global delivery | "Global network," "offices worldwide," "delivered everywhere" | Honest language: "founder-led international engagements," "15+ countries delivered," specific geography only |
| Site hides boutique strength | Trying to look bigger than it is; downplaying founder-led model | Boutique positioning is presented as a choice and an advantage, not a concession |
| Site overuses "game" | Simulations described as games on primary pages | "Game" is acceptable in historical context and in product-specific technical descriptions; never as the primary category label |
| Site buries proof | Proof appears only on Experience page | Layer 1 proof on homepage, Layer 2 proof inline throughout, Layer 3 proof on Experience |
| Site leads with sensitive Russian proof | Sberbank, Evraz, or other sanctioned names on homepage | Proof governance table enforced; homepage client strip contains globally safe names only |
| Simulations look childish | Physical game elements (toy trains, tweezers, construction kits) described too casually | Frame physical elements as "physical implementation of business decisions under real time pressure" — precision, not play |
| Too many pages with duplicated content | Solution pages, simulation pages, and audience pages all say the same thing | Each page template has a distinct job; solution pages focus on problem; simulation pages focus on reveal; audience pages focus on buyer anxiety |
| Site sounds anti-technology | Emphasising physical simulations in a way that implies digital is inferior | "Physical simulations" is positioned as a deliberate design choice for pressure and consequence — not a rejection of technology |
| Site sounds like SaaS | Over-systematising; using language like "platform," "modules," "scalable solution" | Use: simulation, programme, engagement, delivery — not platform, product, solution, module in software sense |
| Site sounds like executive education imitation | Trying to look like a business school | Practicals is adjacent to executive education but different; the differentiator is the pressure environment and the debrief rigour — not the academic brand |
| Buyer path is unclear | Visitors land and don't know where to go next | Every page has a clear primary CTA and at least two internal links; homepage has an audience signal block to direct buyers to their section |
| Pages without jobs | Adding pages because they look comprehensive | Each page in the sitemap has been verified against the page-job test (buyer question / risk / proof / next step); pages that fail any of the four are merged or removed |
| Corporate buyers are hidden under an academic nav label | "Executive Education" as the top nav item implies the site is primarily for universities | Corrected: top nav uses "Who It's For" with a two-column dropdown showing equal weight to corporate and academic audiences |
| Academic buyers are an afterthought | Academic audience buried in "For Corporate Buyers" or not in the nav at all | Corrected: Business Schools and Executive MBA Programmes are top-level items in the "Who It's For" dropdown |
| Sensitive Russian proof appears in catalogue opening | First pages of catalogue include Sberbank or other sanctioned entities | Proof governance model enforces `catalogue_safe: true` flag before any claim is rendered in the catalogue |
| Proof published before verification | Claims written into pages before sources are confirmed | Proof governance data file (Model D) must be populated and verified before any page copy is written; draft status blocks publication |
| Site claims a facilitator network that doesn't exist | Language like "our global network of certified facilitators" | Use "How Delivery Works" framing: founder-led engagements, small senior team when needed, licensing for internal capacity |
| Insights section grows into a content blog | Placeholder "future articles" in the architecture invite speculative expansion | Architecture specifies exactly three launch articles; additional articles are added when written, not planned in advance |
| Data and templates built after pages | Implementation starts with pages, then tries to extract patterns | Build order enforces: proof governance → data models → components → templates → pages |

---

*Document version: 2.1 — Revised*
*Changes from 2.0: Navigation corrected ("Who It's For" replaces "Executive Education"); sitemap audience section unified; page-job test added to Section 6; Content Data Models added as Section 8; Insights restricted to 3 launch articles; Russian proof restrictions reinforced with data-model flags; delivery language corrected; all audience pages renumbered; build order updated to enforce data-model-first sequence.*
*Prepared from: Gulf Catalogue, CV, Case Studies, All Simulation Descriptions, Client List, NTI History, Testimonials, Licensing Programme, Old Website Content, Custom Development Notes, Competitive Research Reports (×2)*
*Next action: Review with Ugis → verify proof governance claims → confirm asset checklist → proceed to Claude Code implementation*
