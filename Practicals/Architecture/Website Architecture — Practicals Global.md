# Website Architecture — Practicals Global Credibility Website
*Implementation-ready structure for a B2B corporate buyer audience*

---

# 1. Strategic Summary

## The Core Logic

The website must do one thing above all: make a multinational corporate buyer feel safe recommending Practicals internally without risking their professional credibility.

That buyer is not looking for innovation. They are looking for proof that this will not embarrass them in front of their CEO, their board, or their procurement team. Every page, every section, every CTA must be designed around that single fear.

The recommended architecture uses a **trust funnel**, not a product catalogue. The homepage establishes category seriousness. The method page removes the "it's just a game" objection. The solutions layer helps buyers self-identify their problem. The simulation portfolio shows depth and range. The proof architecture makes the company enterprise-safe. The consultation flow closes with professional seriousness.

## The Structural Logic

The site is built on four pillars:

**Pillar 1 — Category Definition.**
The site must first define what business simulations are and why they exist. Buyers often confuse simulations with team-building games. That confusion must be resolved within the first ten seconds of the homepage, not buried on a methodology page.

**Pillar 2 — Problem Entry.**
Buyers do not think in simulation products. They think in business problems. The architecture must allow buyers to enter the site through their problem — leadership gaps, commercial performance, transformation readiness, team breakdown — and find a simulation mapped to that problem.

**Pillar 3 — Proof Before Ask.**
Proof must appear before any CTA. No serious corporate buyer will request a consultation without first seeing credible evidence. The site must sequence: category → method → proof → consultation, not category → product → CTA.

**Pillar 4 — Institutional Framing of the Founder.**
Ugis Strauss is the founder, designer, and intellectual engine behind the simulations. His credibility is real and substantial. However, the site must present him as an architect and institution-builder, not as a solo trainer or individual consultant. The framing is: "There is a serious designer behind the system, and a proven system behind the delivery."

## What This Site is Not

This is not a team-building agency website. It is not a business games catalogue. It is not a motivational speaker portfolio. It is not a software platform. It is a structured B2B site for enterprise simulation-based leadership development programmes — closer in register to BTS, CELEMI, or a premium executive education provider than to any training company.

---

# 2. Sitemap

## Minimum Version (Phase 1 Build)

```
Home
├── Simulations
│   ├── All Simulations (overview)
│   ├── MERKIS
│   ├── PEAK NEGOTIATOR
│   ├── PRESIDENT
│   ├── EXPANSION
│   ├── MAESTRO OF MANAGEMENT
│   ├── TIME MENTOR OFFICE
│   ├── TEAM EVEREST
│   ├── ISLANDS AND BRIDGES
│   └── FRONTLINE
├── How It Works
├── Solutions
│   ├── Leadership Decision-Making
│   ├── Negotiation & Commercial Performance
│   ├── Transformation & Change
│   ├── Management Consistency
│   ├── Collaboration & Trust
│   └── Customer Experience
├── Experience
├── About
├── Request Consultation
└── Download Catalogue
```

## Expanded Version (Phase 2–3 Build)

```
Home
├── Simulations
│   ├── All Simulations (overview with comparison table)
│   ├── [Individual simulation pages x10]
│   └── VALUES IN ACTION (added)
├── How It Works
├── Solutions
│   ├── [Individual solution pages x6–8]
│   └── By Industry (FMCG / Banking / Energy / Pharma / Retail)
├── Experience
│   ├── Case Studies
│   │   ├── Coca-Cola HBC — Talent Pipeline
│   │   ├── Home Credit Bank — Custom ProBank Simulation
│   │   ├── Reitan Group / Narvesen — Frontline Deployment
│   │   ├── Sberbank — Assessment at Scale
│   │   └── Pulkovo Airport — Custom Cross-Functional Simulation
│   └── Client Portfolio
├── Global Delivery
├── Custom Simulations
├── For HR & L&D Leaders
├── For Corporate Academies
├── Licensing / Internal Trainer Enablement
├── Insights
├── About
├── Request Consultation
└── Download Catalogue
```

---

# 3. Primary Navigation

## Recommended Navigation Labels

```
Simulations | How It Works | Solutions | Experience | About
```

Secondary: `Download Catalogue` (persistent button, right-aligned, secondary style)
Primary CTA: `Request Consultation` (persistent button, right-aligned, primary style)

## Navigation Logic

**Simulations** — product entry point for buyers who already understand what simulations are  
**How It Works** — method entry point for buyers who need the concept explained before they evaluate products  
**Solutions** — problem entry point for buyers who don't yet know which simulation fits their challenge  
**Experience** — proof entry point for procurement teams, risk-averse buyers, and internal justifiers  
**About** — credibility entry point for buyers checking founder and company legitimacy

## Footer Navigation

```
Simulations Overview       How It Works            Solutions
MERKIS                     The Simulation Method   Leadership Decision-Making
PEAK NEGOTIATOR            Pressure & Behaviour    Negotiation & Commercial Performance
PRESIDENT                  Debrief & Transfer      Transformation & Change
EXPANSION                  Customisation           Management Consistency
MAESTRO OF MANAGEMENT      Global Delivery         Collaboration & Trust
TIME MENTOR OFFICE                                 Customer Experience
TEAM EVEREST               About
ISLANDS AND BRIDGES        Founder
FRONTLINE                  History                 Legal
                           Client Portfolio        Privacy
                           Contact
```

---

# 4. Buyer Journey Map

## Journey Type 1 — The Informed L&D Buyer

*Knows what business simulations are, looking for a credible provider*

```
Homepage (confirms seriousness) 
→ Simulations Overview (evaluates portfolio breadth)
→ Individual Simulation Page (deep evaluation of relevant simulation)
→ Experience / Case Studies (proof check)
→ About (founder credibility check)
→ Download Catalogue (internal forwarding asset)
→ Request Consultation
```

## Journey Type 2 — The Business Problem Owner

*Has a specific leadership or commercial problem, has not decided on format*

```
Homepage (category orientation)
→ Solutions (problem self-identification)
→ How It Works (method understanding)
→ Individual Simulation Page (specific product evaluation)
→ Experience (proof)
→ Request Consultation
```

## Journey Type 3 — The Risk-Averse Internal Justifier

*Has been asked to research providers; needs internal ammunition*

```
Homepage (first impression check: is this serious?)
→ Experience (proof: who else has used this, at what scale)
→ About (founder and company legitimacy)
→ How It Works (can I explain this to my CEO?)
→ Download Catalogue (asset to forward internally)
→ Request Consultation
```

## Journey Type 4 — The Procurement / Vendor Assessment Route

*Processing this as a vendor selection decision*

```
Homepage
→ About (company age, legitimacy)
→ Experience (scale, sectors, countries)
→ Simulations (scope of offerings)
→ Global Delivery (can they deliver in our markets?)
→ Download Catalogue
→ Request Consultation
```

## The Psychological Gate

Every journey passes through a single invisible gate:

> "Can I recommend this without looking stupid?"

The gate opens when the buyer has seen:
1. A serious category definition (not a game)
2. A credible method (why simulations work)
3. Recognisable proof (clients, sectors, countries, scale)
4. A founder they can cite (not anonymous)
5. A professional next step (consultation, not "sign up")

The site architecture must ensure every journey path passes through all five of these gate elements before reaching the CTA.

---

# 5. Page-by-Page Architecture

---

## 5.1 HOME

**Page Job**
Establish category seriousness, orient the buyer, create enough trust for a second click.

**Buyer Belief Created**
"This is a serious, enterprise-grade provider of executive simulations. I should explore further."

---

### SECTION 1 — Hero

**Buyer Question:** What is this and is it serious?

**Content:**
- Headline: "Executive Business Simulations That Reveal How Leaders Perform Under Pressure."
- Sub-headline: "Training teaches concepts. Simulations reveal behaviour."
- One further explanatory line: "Structured decision environments where leaders face real business pressure, expose hidden patterns, and convert the experience into measurable performance change."
- Two CTAs: `Request Consultation` (primary) | `Download Simulation Catalogue` (secondary)

**Proof Required:** None in the hero itself — proof appears below.

**Design Note:** No imagery of fun, no game boards in the hero. Consider abstract geometric or architectural imagery, or photography of serious business people in a workshop setting. Tone: boardroom, not classroom.

**Risk Reduced:** "This sounds like a game" / "This is not serious."

**Source Material:** Gulf Catalogue positioning, brief headline, Research Report positioning recommendation.

---

### SECTION 2 — Category Orientation

**Buyer Question:** How is this different from normal leadership training?

**Content (tight 3-column or 2-column block):**
- "Normal training teaches what managers should do. Simulations create conditions where they must actually do it."
- "Under pressure, practiced behaviour and real behaviour are different. Simulations reveal which one your leaders actually have."
- "The debrief converts the simulation experience into specific, named action plans for back-at-work performance."

**Proof Required:** None — this is a conceptual orientation block.

**Design Note:** Short, dense, serious. No bullet points that look like a brochure. Consider large typography with a single contrasting colour.

**Risk Reduced:** "This is just a game" / "This is team-building."

---

### SECTION 3 — Business Problems Grid

**Buyer Question:** Is there a simulation for my problem?

**Content:**
Six problem tiles, each linking to a Solutions page or simulation page:

1. "Leaders who know strategy but freeze under operational pressure" → MERKIS / PRESIDENT
2. "Negotiations that consistently underperform on price and conditions" → PEAK NEGOTIATOR
3. "Change programmes that stall at the management level" → PRESIDENT / EXPANSION
4. "Management practices inconsistent across functions and regions" → MAESTRO OF MANAGEMENT
5. "Teams where trust or communication has broken down" → TEAM EVEREST / ISLANDS AND BRIDGES
6. "Customer-facing teams that know the standard but don't hold it" → FRONTLINE

**Proof Required:** Optional brief outcome note per tile (e.g., "Delivered to 600+ candidates, Sberbank talent programme").

**CTA per tile:** Link to relevant Solutions page or simulation.

**Risk Reduced:** "Can this fit our specific business?" / "Is there a simulation for what we need?"

---

### SECTION 4 — Featured Simulation Portfolio

**Buyer Question:** What simulations exist? What is the breadth?

**Content:**
Four to six featured simulation cards (not all nine). Recommend: MERKIS, PEAK NEGOTIATOR, PRESIDENT, FRONTLINE, MAESTRO OF MANAGEMENT, TEAM EVEREST.

Each card:
- Simulation name
- One-line business problem it solves
- Duration + participant range
- Link to full simulation page

Footer of section: `See Full Simulation Portfolio →`

**Proof Required:** Short observed outcome note on at least two cards.

**Risk Reduced:** "I don't know if they have the right product."

---

### SECTION 5 — How Simulations Work (Abbreviated)

**Buyer Question:** How does this actually work — briefly?

**Content:**
Three or four-step visual sequence:

1. Define the business challenge → 2. Participants face decision pressure → 3. Behaviour patterns become visible → 4. Debrief converts experience into action

One or two supporting sentences: "Simulations do not roleplay a simplified situation. Participants manage real P&L, negotiate live deals, govern real organisations, and deliver real outcomes under real time and resource pressure."

CTA: `Learn How Simulations Work →` (links to How It Works page)

**Risk Reduced:** "What actually happens during the simulation?"

---

### SECTION 6 — Proof Strip

**Buyer Question:** Has this been used at scale, by companies like mine?

**Content:**
Compact proof bar. Prioritise numbers and names over descriptions.

- Founded 1998
- 27 years of delivery
- 15+ countries
- 100+ global corporate clients
- 25+ business simulations developed

Below, client logo strip or client name list (select top 12–15 for credibility without clutter):

*Coca-Cola HBC | Sberbank | Nestlé | GSK | AstraZeneca | P&G | Bosch | Samsung | Heidelberg Cement | FedEx | Evraz | VTB24 | Reitan Group | Stockholm School of Economics*

**Proof Required:** This IS the proof section. All data must be accurate and confirmable.

**Risk Reduced:** "Is this company enterprise-scale?" / "Have companies like ours used this?"

---

### SECTION 7 — Founder Credibility Block

**Buyer Question:** Who is behind this? Is there a credible person I can cite?

**Content:**
One column photo (professional), one column text.

"Uģis Strauss founded Nordic Training International in 1998. Over 27 years, he has designed more than 25 business simulations and delivered leadership development to executives and managers across banking, energy, FMCG, pharma, retail, and professional services.

His simulations have been deployed by multinational corporations as talent pool assessment tools, transformation programmes, and management development curricula. He has trained more than 120 facilitators and built custom simulations for organisations including Home Credit Bank, Russian Railways, and Pulkovo Airport.

He is a guest lecturer at BA School of Business and Finance and holds degrees in Mathematics and European Studies."

**Design Note:** Serious portrait, not informal. No words like "passionate," "visionary," or "journey." His institutional roles and client-facing delivery volume are the credibility signals.

**Risk Reduced:** "Who is behind this — is there a credible person I can reference internally?"

**Source Material:** CV.md, Gulf Catalogue contacts section.

---

### SECTION 8 — Global Delivery Block

**Buyer Question:** Can they operate in our geography?

**Content:**
Short, honest, concrete.

"Simulations are designed for multinational delivery. Programmes have been run across 15+ countries in English, Russian, Latvian, and with local language adaptation. In-person, hybrid, and multi-country rollouts are available. Internal facilitator licensing is available for organisations that prefer internal delivery capacity."

World map visual optional, but only if accurate delivery markers are shown.

**Risk Reduced:** "Can they scale globally?" / "Can they operate in our market?"

---

### SECTION 9 — CTA Block

**Content:**
Two paths, clearly separated:

**Path 1 — Explore First**
"Download the Corporate Simulation Catalogue" — describes portfolio, formats, and observed outcomes. Can be forwarded to colleagues.
`Download Catalogue →`

**Path 2 — Talk First**
"Request a Corporate Simulation Consultation" — one conversation to discuss your business challenge, relevant simulations, and delivery options.
`Request Consultation →`

**No:** "Book a free call." **Yes:** "Request a Consultation."

---

## 5.2 SIMULATIONS OVERVIEW

**Page Job**
Show the full portfolio organised by business challenge. Help buyers find their relevant simulation. Demonstrate breadth and seriousness.

**Buyer Belief Created**
"There is probably a simulation that fits our specific challenge. I should look more closely."

---

### SECTION 1 — Page Orientation

**Content:**
"Nine executive simulations. Each built around a specific business challenge. Each structured to create decision pressure, reveal behaviour, and transfer learning into performance."

Dropdown or tab filter: `By Business Challenge | By Format | By Participant Size | By Duration`

---

### SECTION 2 — Simulation Cards Grid

**Organisation (by business challenge):**

**Enterprise Decision & Strategy**
- MERKIS — Leadership Decision-Making Under Pressure
- PRESIDENT — Strategic Leadership & Change
- EXPANSION — Competitive Market-Entry

**Negotiation & Commercial Performance**
- PEAK NEGOTIATOR — Cross-Cultural Negotiation

**Management & Productivity**
- MAESTRO OF MANAGEMENT — Core Leadership Practices
- TIME MENTOR OFFICE — Productivity & Focus

**Collaboration, Trust & Communication**
- TEAM EVEREST — Cross-Functional Collaboration
- ISLANDS AND BRIDGES — Team-Climate Restoration

**Customer Experience**
- FRONTLINE — Customer-Experience Excellence

**Each card:**
- Simulation name (large, clear)
- Business problem headline
- Target participant (e.g., "Senior managers and functional leaders")
- Duration (e.g., "1.5–2.5 days")
- Participant range (e.g., "12–150 participants")
- Format (in-person / hybrid)
- One observed outcome line
- `View Simulation →`

**Proof Required:** At least four cards should include a brief proof note (client name, outcome, or quote fragment).

---

### SECTION 3 — Comparison Table (Optional in Phase 1, Recommended in Phase 2)

|Simulation|Business Problem|Duration|Participants|Format|Target Level|
|---|---|---|---|---|---|
|MERKIS|Leadership under P&L pressure|1.5–2.5 days|12–150|In-person|Senior managers, directors|
|PEAK NEGOTIATOR|Negotiation discipline|1–3 days|8–50|In-person / hybrid|Commercial, sales, procurement|
|PRESIDENT|Transformation leadership|2 days|50–200|In-person|Senior leaders, executives|
|EXPANSION|Market entry strategy|1 day|10–100|In-person|Middle-senior managers|
|MAESTRO|Management consistency|1 day|5–100|In-person / hybrid|First-line to mid managers|
|TIME MENTOR|Productivity under pressure|1–1.5 days|8–100|In-person|Managers at all levels|
|TEAM EVEREST|Cross-functional collaboration|3–8 hours|10–100|In-person|Mixed teams|
|ISLANDS & BRIDGES|Team trust and climate|2–5 hours|4–100|In-person|Teams at any level|
|FRONTLINE|Customer experience execution|4 hours–3 days|10–100|In-person|Frontline + supervisors|

---

### SECTION 4 — Customisation Note

**Content:**
"Most simulations can be adapted to include company-specific business scenarios, KPI structures, competitor references, or cultural context. Custom simulation development is also available for organisations requiring a proprietary environment."

Link: `Learn About Custom Development →`

**Risk Reduced:** "This won't fit our context." / "Our business is too specific."

---

### SECTION 5 — Page CTA

`Request a Consultation to Discuss the Right Simulation for Your Challenge`

Secondary: `Download Full Simulation Catalogue`

---

## 5.3 INDIVIDUAL SIMULATION PAGE (see Section 6 for template)

*All nine core simulation pages use the template defined in Section 6.*

---

## 5.4 HOW IT WORKS

**Page Job**
Make the simulation method feel rigorous, evidence-based, and professionally grounded. Remove the "it's just a game" objection permanently.

**Buyer Belief Created**
"This is a structured, methodologically sound learning system. It is not entertainment. There is a reason it works."

---

### SECTION 1 — The Problem with Normal Training

**Buyer Question:** Why do simulations exist?

**Content:**
"Most leadership development teaches what good managers should do. It describes behaviour. It is rational, structured, and easily forgotten.

Simulations do something different. They create the conditions under which behaviour actually occurs — pressure, uncertainty, resource constraints, conflicting priorities — and reveal what a leader actually does when those conditions are real.

The gap between what managers believe they do and what they actually do under pressure is where most performance problems live. Simulations make that gap visible."

**Risk Reduced:** "Why not just run a workshop?"

---

### SECTION 2 — How Pressure Reveals Behaviour

**Buyer Question:** What makes simulations different from normal role-plays or case studies?

**Content:**
Three-point explanation:

**Real consequences.** In MERKIS, decisions affect P&L. Companies fail or succeed. Finance directors who over-invest in production bankrupt their company. The consequence is immediate and visible.

**No scripted answers.** Unlike case studies, simulations have no correct solution. Participants must analyse information, allocate resources, manage relationships, and commit to decisions in real time — as they would in actual business.

**Social pressure.** Participants are seen by peers and colleagues. Leadership patterns, avoidance behaviours, communication failures, and decision biases emerge in public, making them discussable.

**Risk Reduced:** "This is just a case study with props."

---

### SECTION 3 — The Simulation Process (5-Step Visual)

**Buyer Question:** What actually happens, step by step?

**Content:**

**Step 1 — Define the Business Challenge**
Before any simulation begins, the programme is aligned to a specific organisational objective: leadership readiness, negotiation performance, change management capability, or team culture.

**Step 2 — Select and Configure the Simulation Environment**
The appropriate simulation is selected or adapted. Scenarios, business parameters, and relevant business language are aligned to the organisation's context.

**Step 3 — Participants Face Decision Pressure**
Over one to three days, participants make decisions under real time, resource, and competitive pressure. Every decision has a consequence. Behaviour patterns emerge — including patterns the participants were not aware of.

**Step 4 — Behavioural Patterns Become Visible**
The facilitator observes and records. What was discussed, avoided, decided, and ignored. Where communication broke down. Which leaders led and which ones abdicated. This is the diagnostic layer of the simulation.

**Step 5 — The Debrief Converts Experience into Action**
The debrief is not a review of what happened. It is a structured conversation about what the experience revealed, what it means for real performance, and what each participant commits to changing. Without the debrief, simulation is just an event. With the debrief, it becomes development.

**Proof Required:** Reference specific simulations in each step. "In MERKIS, teams manage P&L across six fiscal years in two days. In PEAK NEGOTIATOR, each participant completes 12–18 live negotiation rounds."

---

### SECTION 4 — The Debrief

**Buyer Question:** How is learning transferred back to the workplace?

**Content:**
"The debrief is the most critical element of a simulation programme. It is where experience becomes insight, and insight becomes commitment.

A trained facilitator guides participants through three layers:
1. What happened — describing the observable events and decisions
2. What it revealed — interpreting behaviour patterns and their causes
3. What changes — converting insight into specific, named, calendar-committed actions

The transfer process does not end with the simulation. Effective programmes include a 30-day follow-up mechanism, manager observation, and where relevant, a second simulation run six to twelve months later to assess change."

**Proof Required:** Reference Coca-Cola HBC programme structure (8-month follow-up with monthly development events).

**Risk Reduced:** "What happens after the simulation? How do we know it worked?"

---

### SECTION 5 — Customisation Logic

**Buyer Question:** Can this be adapted to our organisation?

**Content:**
"All simulations are available in standard and customised format.

Customisation can include:
- Company-specific KPIs, products, and business language
- Industry-specific scenarios (banking, retail, energy, FMCG, etc.)
- Cultural and regional adaptation
- Integration with existing competency frameworks or leadership models
- Multi-language delivery

For organisations requiring a proprietary simulation — built around a specific business model, process, or performance challenge — custom development is available. Projects typically take four to seven months and include extensive testing rounds before deployment."

**Proof Required:** Reference ProBank (Home Credit Bank), Airport simulation (Pulkovo), Nuga Medical custom games.

**Risk Reduced:** "This won't fit our context / competency framework / culture."

---

### SECTION 6 — Facilitator Credibility

**Buyer Question:** Who runs these simulations? Are they credible in front of our senior leaders?

**Content:**
"Simulations are facilitated by Uģis Strauss or trained and certified facilitators. Facilitation of a business simulation requires a different skill set to workshop delivery — it requires the ability to observe behaviour in real time, hold back intervention while participants find their own patterns, and structure the debrief so that participants arrive at insight rather than being told it.

Facilitator certification is available for organisations that wish to build internal delivery capacity."

**Risk Reduced:** "Will a junior trainer be standing in front of our executives?"

---

### SECTION 7 — Page CTA

`Request a Consultation to Discuss the Right Simulation for Your Challenge`

Secondary: `Download Corporate Simulation Catalogue`

---

## 5.5 SOLUTIONS

**Page Job**
Allow buyers to enter by business problem, not by product. Create the belief that Practicals understands their challenge.

**Buyer Belief Created**
"They understand my specific business problem. They are not selling me a generic product."

---

### Page Structure

**Intro:** "Every simulation maps to a specific business problem. Select yours."

Six solution tiles, each linking to a solution page or anchor section:

---

### Solution 1 — Leadership Decision-Making Under Pressure

**Problem:** Leaders perform well in stable conditions. Under ambiguity, resource pressure, or competitive threat, decision quality falls and avoidance behaviour rises.

**What is needed:** An environment that creates real decision pressure and reveals authentic leadership patterns before the actual stakes arrive.

**Simulations:** MERKIS (primary), PRESIDENT, EXPANSION

**Observed outcomes:** "Finance and operations align. Authentic leadership patterns become visible. Leaders who lead under pressure are identified — and those who need development are not guessing."

**Proof:** Sberbank (600+ talent pool candidates assessed), Coca-Cola HBC (talent pipeline with early promotions), Heidelberg Cement (conflict resolution and change management).

---

### Solution 2 — Negotiation & Commercial Performance

**Problem:** Negotiation outcomes are inconsistent. Commercial teams underperform on price, yield too early on conditions, and manage multicultural dynamics poorly.

**What is needed:** Repeated, structured negotiation under pressure — not role-plays with scripted answers, but live tournament-format bargaining where every round is assessed.

**Simulations:** PEAK NEGOTIATOR

**Observed outcomes:** Structured preparation before negotiations. Calmer execution under pressure. Clearer concession boundaries. Better performance in multicultural negotiations.

**Proof:** VimpelCom/Beeline (50 regional offices), Metkombank (strategic retreat application).

---

### Solution 3 — Transformation & Change

**Problem:** Change programmes are designed at the top and stall at the management layer. Managers understand the rationale intellectually but do not adapt their behaviour or communication accordingly.

**What is needed:** An experience where managers lead change, see resistance, fail to communicate it, and discover — in a safe environment — that communication drives change more than decrees.

**Simulations:** PRESIDENT (primary), EXPANSION, MERKIS

**Observed outcomes:** Leadership teams discover where their transformation communication breaks down. Real resistance patterns surface. Change communication skills are rebuilt through experience, not training.

**Proof:** International Brewery (tested M&A scenarios and resolved top-management conflict), Eurochem (restructuring context).

---

### Solution 4 — Management Consistency

**Problem:** Management practices are inconsistent across regions, functions, and levels. Some managers develop people; others rescue, bypass, or avoid. The inconsistency undermines culture, performance, and succession.

**What is needed:** A shared experience of management situations that reveals where each manager's gaps are, and builds consistent practice across the organisation.

**Simulations:** MAESTRO OF MANAGEMENT (primary), TIME MENTOR OFFICE

**Observed outcomes:** Teams stop rescuing. Delegation increases. Feedback becomes more structured. Accountability rises while empathy is maintained.

---

### Solution 5 — Collaboration & Trust

**Problem:** Cross-functional teams cooperate transactionally. Communication is polite but not honest. After mergers, restructuring, or leadership changes, trust levels are low and meetings are unproductive.

**What is needed:** A structured experience that creates conditions for honest interaction, visible cooperation failure, and a shared commitment to different behaviour.

**Simulations:** TEAM EVEREST (primary), ISLANDS AND BRIDGES

**Observed outcomes:** Departments voluntarily cross-plan within days of the simulation. Junior managers challenge senior leaders in a structured setting. Psychological safety increases. Communication becomes more direct.

**Proof:** Reitan Group / Narvesen (800+ employees, won service excellence award), Coca-Cola HBC (team climate restoration).

---

### Solution 6 — Customer Experience Execution

**Problem:** Service standards are documented and trained. But frontline execution is inconsistent — some teams are excellent, others are merely polite. Customers experience the inconsistency.

**What is needed:** A repeated-practice environment where frontline teams and supervisors experience real service situations, receive peer feedback, and embed the standard through muscle memory, not instruction.

**Simulations:** FRONTLINE

**Observed outcomes:** Organisations standardise delivery across regions. Internal training dependence on external providers is reduced. Service vocabulary and behaviours become consistent.

**Proof:** Reitan Group / Narvesen (Frontline customised for convenience retail; "Excellent Service" award).

---

### Page CTA

`Request a Consultation to Discuss Your Specific Challenge`

---

## 5.6 EXPERIENCE

**Page Job**
Make Practicals enterprise-safe. Provide the institutional proof that supports internal recommendation. Give the buyer something to show their procurement team.

**Buyer Belief Created**
"This company has a serious track record with organisations like ours. I can safely recommend them internally."

---

### SECTION 1 — Company Overview

**Content:**
"Nordic Training International / Practicals was founded in Riga in 1998 by Uģis Strauss. Over 27 years, the company has designed and delivered executive simulations and leadership development programmes for multinational corporations across Europe, the Middle East, and Asia.

The company's portfolio of 25+ business simulations has been used for talent assessment, leadership development, management capability programmes, and custom corporate learning systems."

**Proof Required:** Founding year, simulation count, delivery geography — all accurate.

---

### SECTION 2 — Scale Proof Strip

Compact stat block:

- **Founded:** 1998
- **Years in operation:** 27
- **Simulations developed:** 25+
- **Countries of delivery:** 15+
- **Major corporate clients:** 100+
- **Custom simulations built:** 4+ (ProBank, Airport, Nuga, Railways)
- **Largest single deployment:** 20,000+ employees (Home Credit Bank ProBank rollout)
- **Largest talent assessment:** 600+ candidates (Sberbank)
- **Educational systems reached:** 800+ schools (Latvian Ministry of Education)

---

### SECTION 3 — Client Portfolio

**Industries represented:**

Banking: Sberbank, VTB24, Home Credit Bank, Nordea, Swedbank, SEB, Russian Standard, Toyota Bank

FMCG & Retail: Coca-Cola HBC, Nestlé, P&G, Wrigley, Reitan Group / Narvesen / 7-Eleven, X5 Retail

Pharma: GSK, AstraZeneca, Berlin Chemie, Boehringer Ingelheim

Technology & Telecoms: Bosch, Samsung, Ericsson, Siemens, HP, VimpelCom / Beeline

Energy & Resources: Evraz, Gazprom Neft, Lukoil, Rusal, Statoil, Latvenergo

Construction & Engineering: Heidelberg Cement, KBR East, Harsco, ABB

Transportation & Logistics: Pulkovo Airport, Russian Railways, FedEx

Education & Business Schools: Stockholm School of Economics, BA School of Business and Finance, Skolkovo

**Note:** Present as a visual grid or clean list. Do not write paragraphs about clients. Names are the proof.

---

### SECTION 4 — Case Studies (Abbreviated in Phase 1, Full Pages in Phase 2)

Four compact case blocks, each with:
- Company and challenge
- Simulation used
- Key observed outcome
- Brief quote if available

**Case 1 — Reitan Group (Narvesen, 7-Eleven, R-kioski, Pressbyrån)**
Challenge: Customer service consistency across 190 franchise owners and 800+ frontline employees.
Solution: FRONTLINE simulation, customised for convenience retail.
Outcome: Organisation won "Excellent Service in 2014" award. Custom game elements created for specific industry situations.

**Case 2 — Home Credit Bank**
Challenge: Strategic alignment and business acumen across 20,000+ employees at multiple levels (frontline, managers, senior).
Solution: Custom ProBank banking simulation developed over 7-phase process.
Outcome: Deployed as core succession development programme. Extended to VTB24 talent pool (300+ managers).

**Case 3 — Sberbank**
Challenge: Talent pool selection for 600+ candidates with a consistent, observable assessment methodology.
Solution: MERKIS used as assessment centre. Assessors (HR and line managers) participated as customers, vendors, and IRS — observing leadership behaviour under real business pressure.
Outcome: Scalable, high-credibility assessment process across a roadshow format.

**Case 4 — Coca-Cola HBC**
Challenge: Senior talent pipeline with accelerated development and early readiness.
Solution: 3-day MERKIS programme with 7 individual coaches, followed by 8-month development programme including monthly game-based events and structured assignments.
Outcome: Early promotions with appropriate readiness confirmation. Performance management system (COBRA) integrated into game mechanics.

---

### SECTION 5 — Testimonials (Where Available)

Select three to five testimonials that demonstrate business impact, not participant enjoyment.

Priority testimonials from source material:

- Konstantin Chukchukov (Coca-Cola): "Covered business principles efficiently... [simulation] worked as a guru trainer."
- Julia Maxota (Synergy East): "Makes us think, reveals weak spots, sees undiscovered potential."
- Natalya Nestrova (Gazprom Neft): "Professional adaptation, high-level licensing."
- Aleksey (VimpelCom): "Systemises expertise with new experiences."

**Note:** Names, roles, and companies must be confirmed before publication.

---

### SECTION 6 — Founder Credentials

Brief section connecting company history to founder:

"Uģis Strauss designed the first Practicals simulation — MERKIS — in 2001. In the years that followed, he created 24 further simulations, trained more than 120 corporate facilitators, and built custom simulation systems for five major organisations.

He holds a Master's Degree in European Studies from the College of Europe (Warsaw) and a degree in Mathematics from the University of Latvia. He has been a guest lecturer at BA School of Business and Finance since 1997."

---

### Page CTA

`Request a Corporate Simulation Consultation`

Secondary: `Download Simulation Catalogue`

---

## 5.7 ABOUT

**Page Job**
Establish the credibility and institutional seriousness of the founder. Position Practicals as a designed system, not a freelance service.

**Buyer Belief Created**
"There is a serious person and a serious system behind this. I know who I am dealing with."

---

### SECTION 1 — Company Statement

"Practicals / Nordic Training International was founded in 1998 as a specialist provider of business simulations for corporate leadership development.

The company is not a general training provider. It is a simulation design and delivery organisation — built around the belief that behaviour under pressure cannot be trained with words, only with structured experience."

---

### SECTION 2 — Founder Profile

**Uģis Strauss**
Founder and Simulation Architect

Professional portrait (serious, not casual).

"Uģis Strauss has spent 27 years building business simulations for corporate use. He has designed 25+ simulations — from real-time enterprise management environments to negotiation tournaments to custom banking and airport systems — and delivered leadership development programmes for multinational corporations across Europe, the Middle East, and Central Asia.

He holds a Master's Degree in European Studies from the College of Europe (Warsaw) and a Bachelor's degree in Mathematics from the University of Latvia. His mathematical background informs the design rigour behind every simulation: each game is built with precision around specific behavioural reveals and measurable debrief outcomes.

He is a guest lecturer at BA School of Business and Finance and has trained more than 120 corporate facilitators."

**What he is not:** A motivational speaker. A generic L&D consultant. A workshop facilitator.

**What he is:** A simulation architect who has designed systems that major multinational corporations use to select, develop, and prepare leaders.

---

### SECTION 3 — Company Timeline (Abbreviated)

Key milestones:

- **1998** — Nordic Training International founded in Riga
- **2001** — First simulation (MERKIS) designed and deployed
- **2002** — TimeMentor created (first time management simulation of its type)
- **2004** — President simulation created
- **2010** — Custom ProBank simulation built for Home Credit Bank
- **2011** — Peak Negotiator created; educational games distributed to 800 schools
- **2012** — Airport cross-functional simulation built for Pulkovo
- **2014** — Frontline simulation completed
- **2014** — Gulf / Middle East expansion (UAE, KSA, Kuwait, Oman, Qatar)
- **1998–present** — 100+ global clients across 15+ countries

---

### SECTION 4 — Company Model

"Practicals operates as a specialist simulation design and delivery organisation. The company designs new simulations, delivers programmes through trained facilitators, builds custom simulation systems for individual organisations, and licenses simulation use to internal training teams.

It is not a technology platform. The simulations are physical, hands-on environments — designed to create the tangible, consequential pressure that software cannot replicate."

---

### Page CTA

`Request a Consultation`

---

## 5.8 REQUEST CONSULTATION

**Page Job**
Provide a professional, enterprise-appropriate inquiry process. Make the buyer feel they are initiating a serious business conversation, not filling in a lead form.

**Buyer Belief Created**
"This is how a serious provider receives serious inquiries."

---

### Page Introduction

"Tell us about the challenge you are working on. We will identify the most relevant simulation or programme and propose an appropriate next step."

---

### Form Fields

Required:
- First and last name
- Business email address
- Organisation name
- Your role / title
- Country / region

Optional but recommended:
- Estimated participant level (frontline / managers / senior leaders / executives / mixed)
- Estimated number of participants
- Primary business challenge or development objective
- Preferred delivery format (in-person / hybrid / not yet decided)
- Approximate timeline
- How did you find us

Message:
- Describe the challenge you are working on, or any specific questions (optional but encouraged)

---

### CTA Button

`Request a Corporate Simulation Consultation`

(Not: "Send message." Not: "Submit." Not: "Book a free call.")

---

### Below Form

"Responses are typically provided within one business day. Consultations are conducted by Uģis Strauss or a senior programme specialist. There is no obligation to proceed."

---

## 5.9 DOWNLOAD CATALOGUE

**Page Job**
Provide a corporate-grade asset that buyers can forward internally. Capture lead data in exchange.

**Buyer Belief Created**
"I have something serious I can share with my colleagues and my manager."

---

### Page Introduction

"The Corporate Simulation Catalogue describes nine executive simulations — business challenge, participant experience, format, duration, and observed outcomes. It is designed to be forwarded to HR teams, procurement, or leadership committees."

---

### Form Fields

Required:
- First and last name
- Business email address
- Organisation name
- Your role
- Country

Optional:
- Area of interest (dropdown: Leadership / Negotiation / Transformation / Management / Collaboration / Customer Experience / Other)
- Estimated participant number
- How you found us

---

### CTA Button

`Download the Corporate Simulation Catalogue`

---

### Post-Download

Thank-you page / email confirms:
- Download link delivered
- "If you have a specific challenge in mind, we are ready for a consultation" + link to Request Consultation
- Contact details for Uģis Strauss directly

---

# 6. Simulation Page Template

*This template is reused for all nine individual simulation pages.*

---

## [SIMULATION NAME]

**[Business Problem Headline]**
e.g., "Leadership Decision-Making Under Pressure" (MERKIS)
e.g., "Cross-Cultural Negotiation Performance" (PEAK NEGOTIATOR)

---

### SECTION 1 — The Business Problem

**What it answers:** Is this simulation for a problem I recognise?

One paragraph describing the real business problem this simulation addresses — written from the buyer's perspective, not the product's perspective.

Example (MERKIS): "Leadership teams that perform well in stable conditions often deteriorate under ambiguity, resource constraints, or competitive pressure. Decisions slow down. Functions silo. Accountability blurs. The gap between the leader a person believes themselves to be and the leader they actually are under pressure is where performance risk lives."

---

### SECTION 2 — The Simulation Promise

One-sentence statement of what the simulation does:

"MERKIS creates real business pressure — P&L responsibility, competitive markets, scarce resources — and reveals how your leaders actually think, decide, and work together when calm is not available."

---

### SECTION 3 — Who It Is For

- Target participant level (e.g., "Senior managers, functional directors, potential successors, executive talent pools")
- Suitable programmes (e.g., "Talent pool development, succession assessment, senior team alignment, pre-promotion readiness")
- Not suitable for (e.g., "Frontline teams, technical specialists without management responsibility")

---

### SECTION 4 — The Scenario

What participants actually experience. Written as a scenario, not a description.

Example (MERKIS): "Participants run competing manufacturing companies. Each team of five to eight manages the full P&L — purchasing raw materials, managing production (physical assembly), hiring and managing workers, negotiating with suppliers, competing for customers. Every hour of the simulation equals one fiscal year. Six to seven years of business decisions are made in one to two days."

Example (PRESIDENT): "Fifty or more participants form a working economy. Half operate businesses — furniture manufacturers competing on price, quality, and delivery. Half govern — a President, Prime Minister, four ministers, a parliament, and a judicial structure. Rules change mid-game. Crises arrive without warning. The government must lead an economy it cannot fully control."

---

### SECTION 5 — What Participants Do

Concrete activity description. Bullet format acceptable here.

Example (MERKIS):
- Purchase raw materials from external vendors
- Manage production using physical components (precision assembly under time pressure)
- Set pricing, negotiate contracts, manage sales channels
- Allocate budget across functions
- Hire, fire, and develop workers
- Compete against other companies across six fiscal years
- Participate in a structured debrief after each game year

---

### SECTION 6 — What Gets Revealed

The diagnostic value of the simulation. What patterns become visible.

Example (MERKIS):
- Which leaders lead under ambiguity and which defer or avoid
- Whether finance and operations communicate effectively when both are under pressure
- Where decision-making authority actually lies in practice (not on paper)
- Which individuals perform better under pressure than in stable conditions
- Where cross-functional conflict patterns originate

This section is the most important differentiator from generic team-building. Name the specific behavioural reveals.

---

### SECTION 7 — What Changes After

The transfer logic. What is different at work after the simulation.

Example (MERKIS):
- Leadership teams have a shared vocabulary for discussing decision patterns
- Specific behavioural commitments are documented and calendared in the debrief
- HR and line managers have observed talent-pool candidates under real pressure
- Finance and operations have experienced the cost of siloed decision-making
- Participants have practised leadership at a level of pressure they had not previously experienced

---

### SECTION 8 — Programme Format

Clean specification block:

|Parameter|Specification|
|---|---|
|Duration|1.5–2.5 days|
|Participants|12–150|
|Format|In-person|
|Team size|5–8 per team|
|Language|English / Russian / Latvian / adaptation available|
|Delivery|Facilitated by Practicals or licensed internal facilitator|
|Customisation|Available|

---

### SECTION 9 — Customisation Options

What can be adapted:

- Company-specific products, services, and market context
- KPI structures aligned to internal performance management
- Industry-specific terminology and competitive dynamics
- Competitor modelling
- Integration with internal competency frameworks
- Multi-language delivery

---

### SECTION 10 — Proof

Two to three proof items. Can be:
- Case reference ("Deployed as talent assessment for 600+ candidates across Sberbank's management pipeline")
- Quote ("When pressure hits, only the practiced stay composed" — client feedback)
- Outcome data ("Finance and operations teams aligned within the simulation within four hours. Previous cross-functional conflict had persisted for two quarters.")

---

### SECTION 11 — CTA

`Request a Consultation About [Simulation Name]`

Secondary: `Download Simulation Catalogue`

---

# 7. Proof Architecture

## Principle

Proof must appear before any serious CTA. A buyer who reaches the consultation request without having seen proof will not convert.

Proof appears in three layers: compact proof (early), contextual proof (mid-page), and deep proof (dedicated sections).

---

## Proof Layer 1 — Compact Proof (Homepage, Simulations Overview, Individual Pages)

- Founding year (1998)
- Years in operation (27)
- Countries of delivery (15+)
- Major corporate clients (100+)
- Simulations in portfolio (25+)
- Client name strip (top 12–15 logos or names)

**Where:** Homepage proof strip, footer of simulations overview, sidebar of individual simulation pages.

---

## Proof Layer 2 — Contextual Proof (Per Page, Per Section)

Every major page includes at least one contextual proof reference:

- Business problem description → "This challenge has been addressed in the following sectors..."
- Simulation description → "Deployed as a talent assessment tool by Sberbank for 600+ candidates"
- Methodology section → "In Coca-Cola HBC, participants completed an 8-month follow-up programme following the initial simulation"
- Solutions page → "FRONTLINE was customised for the convenience retail sector and deployed across 190+ franchise partners in Reitan Group"

**Where:** Mid-page, inline, not in separate proof boxes.

---

## Proof Layer 3 — Deep Proof (Experience Page, Case Studies)

- Full case studies (abbreviated in Phase 1, full pages in Phase 2)
- Client portfolio organised by industry
- Testimonials with name, role, and organisation
- Founder credentials in full
- Company timeline

**Where:** Experience page, Case Studies pages (Phase 2), About page.

---

## Proof Types to Avoid

- Vague claims ("world-class facilitation," "innovative approach")
- Generic impact claims without attribution ("clients report significant improvement")
- ROI numbers without methodology ("30% increase in leadership performance")
- Testimonials without name and organisation

---

## Missing Proof Assets (See Section 10)

- Client logos (for logo strip — requires permission)
- Confirmed testimonial attributions (must verify names, roles, organisations)
- Specific ROI or outcome data (where measurable)
- Photography of simulations in delivery (for page imagery)
- Video testimonials (if available)

---

# 8. CTA Architecture

## Primary CTA (Site-Wide)

**`Request a Corporate Simulation Consultation`**

Appears:
- Navigation bar (persistent)
- Homepage hero
- Homepage bottom section
- All simulation pages
- How It Works page
- Solutions pages
- Experience page
- About page

**Tone standard:** Request. Consultation. Corporate. Never: Book. Free. Call. Chat. Talk to us.

---

## Secondary CTA (Site-Wide)

**`Download Corporate Simulation Catalogue`**

Appears:
- Navigation bar (secondary button)
- Homepage (below hero, as alternative entry)
- Homepage bottom section
- Simulations overview page
- Individual simulation pages (sidebar)
- Experience page

---

## Tertiary CTAs (Contextual)

- `See Full Simulation Portfolio →` (Homepage simulation section)
- `Learn How Simulations Work →` (Homepage method section)
- `View [Simulation Name] →` (Simulation cards)
- `Discuss a Custom Simulation →` (How It Works customisation section)
- `Contact Uģis Strauss Directly →` (About page — direct email, not form)

---

## CTA Tone Rules

**Use:** Request. Consultation. Discussion. Portfolio. Programme. Challenge. Objective.

**Avoid:** Book. Free. Chat. Connect. Let's talk. Reach out. Get in touch. Unlock. Discover. Start your journey.

---

# 9. Build Priority

## Phase 1 — Minimum Viable Credibility Site

*Goal: A site that a serious buyer can evaluate and forward internally.*

**Priority order:**

1. **Homepage** — Establishes category, credibility, and proof. Most important page on the site. Every other page is secondary.

2. **Simulations Overview** — Portfolio breadth. Allows buyers to evaluate range and find their problem.

3. **Individual Simulation Pages (5 core)** — MERKIS, PEAK NEGOTIATOR, PRESIDENT, FRONTLINE, MAESTRO OF MANAGEMENT. These are the most commercially requested simulations and cover the widest range of buyer types.

4. **How It Works** — Removes the "it's just a game" objection. Critical for buyers who are unfamiliar with simulation-based development.

5. **Experience** — Institutional proof. Required before buyers will convert to consultation.

6. **Download Catalogue** — Lead capture + internal forwarding asset.

7. **Request Consultation** — Final conversion point.

8. **About** — Founder credibility. Shorter page, high-impact content.

---

## Phase 2 — Depth and Conversion Optimisation

*Goal: Capture buyers who enter through problem rather than product, and buyers who require deeper proof.*

9. **Solutions Pages** (individual pages per solution area — 6 pages)

10. **Individual Simulation Pages (remaining 4)** — EXPANSION, TIME MENTOR OFFICE, TEAM EVEREST, ISLANDS AND BRIDGES

11. **Case Studies (individual pages)** — Coca-Cola HBC, Home Credit Bank, Sberbank, Reitan Group, Pulkovo Airport

12. **Global Delivery** — Addresses international buyers, procurement, and scale questions

---

## Phase 3 — Authority and Organic Traffic

*Goal: Build domain authority, support SEO, serve HR/L&D professionals who are in research mode.*

13. **For HR & L&D Leaders** — Audience-specific entry page

14. **For Corporate Academies** — Audience-specific entry page

15. **Custom Simulation Development** — Addresses bespoke programme buyers

16. **Licensing / Internal Trainer Enablement** — Addresses organisations that want internal delivery capacity

17. **Insights / Articles** — Long-form content for organic search and authority positioning

---

# 10. Open Questions / Missing Assets

## Content Assets Required Before Writing Final Copy

**From Ugis:**

- [ ] Confirmed list of client names and sectors that can be named publicly on the website
- [ ] Client logo files for logo strip (requires client permission in each case)
- [ ] Confirmed testimonial texts with name, role, and organisation (from testimonials source, but each must be verified and approved before publication)
- [ ] Specific outcome data where available (e.g., "productivity increased by X%," "promotion rate improved," "negotiation close rate improved")
- [ ] Photography of simulations in delivery — MERKIS physical setup, PRESIDENT floor layout, PEAK NEGOTIATOR tournament format, FRONTLINE game boards, Team Everest construction activities
- [ ] Professional portrait photography for founder profile
- [ ] Confirmed delivery geography (exact countries where programmes have run)
- [ ] Current language availability for each simulation
- [ ] Confirmed list of simulations currently available for licensing vs. direct delivery only
- [ ] Gulf/Middle East reference list (UAE, KSA, Kuwait, Oman, Qatar delivery confirmation and any client references)
- [ ] Custom simulation development — current availability and timeline (can Practicals currently take new custom development projects?)

## Structural Decisions Needed

- [ ] Domain / URL structure — will this replace NTI website or be a separate domain?
- [ ] Brand name for website — "Practicals" vs "Nordic Training International" vs combined approach
- [ ] Primary language — English only for Phase 1, or parallel Russian/Latvian versions?
- [ ] VALUES IN ACTION simulation — include in Phase 1 portfolio or Phase 2?
- [ ] ProBank, Airport, ProSales, UpSales — include in catalogue or position as custom/licensing only?
- [ ] Ugis's direct contact details (phone/WhatsApp) — display publicly on site or only after form submission?
- [ ] Third-party review or certification — any from ASTD/ATD, European professional associations, or business schools that can be displayed?

## Competitive Positioning Questions

- [ ] Is there a published price range or programme investment guide, or is all pricing by proposal only?
- [ ] Is online / virtual simulation delivery available? If so, for which simulations?
- [ ] What is the minimum feasible engagement size (minimum participant count, minimum programme budget)?
- [ ] Does Practicals have an active facilitator network outside Latvia/Russia, or is global delivery currently via Ugis + certified client facilitators?

## Legal / Compliance

- [ ] Testimonials — all named testimonials must be approved by the named individual before publication
- [ ] Client case studies — each case study must be approved by the client organisation before publication
- [ ] Logo use — client logo display on website requires individual client permission

---

*Document version: 1.0*
*Prepared based on: Gulf Catalogue, CV, Case Studies, Simulation Descriptions, Client List, NTI History, Competitive Research Reports, Custom Development Notes, Licensing Programme, Testimonials, Old Website Content*
*Next step: Review open questions with Ugis, confirm available proof assets, brief copywriter or begin page-by-page copy development*
