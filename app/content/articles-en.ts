import type { Article } from "./articles";
import { eventArticlesEn } from "./events-en";
import { news2026En } from "./news-2026-en";

const evergreenArticlesEn: Article[] = [
  {
    slug: "strong-profile-vs-strong-case",
    tag: "United Kingdom · Global Talent",
    title: "How to turn a strong professional record into a convincing application",
    description: "How to evidence a specialist's achievements in a Global Talent application.",
    reading: "10 min read",
    published: "2026-08-10",
    author: "Nikita Samotsvetov",
    lead: "A convincing application explains the professional's contribution, recognition and position in the sector through verifiable evidence. A strong career does not become evidence by itself: the assessor must be able to see what each document establishes and why the source is reliable.",
    relatedCountry: "uk",
    sources: [
      { label: "GOV.UK – Global Talent in digital technology", href: "https://www.gov.uk/global-talent-digital-technology" },
      { label: "GOV.UK – documents for endorsement", href: "https://www.gov.uk/global-talent-digital-technology/documents-you-need-to-apply-endorsement" },
      { label: "GOV.UK – Appendix Global Talent", href: "https://www.gov.uk/guidance/immigration-rules/immigration-rules-appendix-global-talent" },
      { label: "GOV.UK – Global Talent caseworker guidance", href: "https://www.gov.uk/government/publications/global-talent-appendix-w-workers/global-talent-caseworker-guidance-accessible" },
    ],
    sections: [
      {
        title: "The question the evidence bundle must answer",
        paragraphs: [
          "A career develops over years and is often clear to colleagues without explanation. The assessing body is in a different position: it sees a limited set of documents outside the company's context and does not have to infer why a product, title or publication matters to the sector. The application must therefore connect the fact, the applicant's personal role and the professional recognition explicitly.",
          "The working unit of the bundle is a specific proposition. For example: the applicant made a technical decision; the decision produced a measurable result; an independent source confirms the scale; and the episode is consistent with the rest of the career. One item may support part of the chain, but rarely proves every element.",
          "Preparation begins by formulating a small number of central propositions. We then identify which facts are already supported, where a source depends on the employer and which connections currently exist only in the applicant's account. This map prevents strong material from disappearing among less significant exhibits.",
        ],
      },
      {
        title: "Build an achievements register first",
        paragraphs: [
          "A CV is useful for chronology but insufficient for evidence analysis. It usually combines responsibilities, projects and outcomes, and its wording is optimised for recruitment. An immigration matter needs a separate register showing the event, period, role, measurable result, available sources and the criterion the episode may support.",
          "The register should include more than the best-known names. A famous project may reveal little about personal contribution, while a less visible launch may have clear metrics, decision records and independent feedback. The value of an episode depends less on brand recognition than on the ability to build a verifiable chain of facts.",
          "Constraints should also be recorded at this stage: confidentiality, missing source files, a former employer, inconsistent job titles or the inability to obtain a letter from an earlier manager. The episode can remain useful, while the constraint changes the additional evidence that will be needed.",
        ],
        points: ["What happened and when", "The task the applicant addressed", "How the result was measured", "Who can confirm the role independently", "Which criterion the episode supports"],
      },
      {
        title: "Separate personal contribution from a team result",
        paragraphs: [
          "Revenue growth, an investment round, a product launch or a company award describes a team outcome. It becomes evidence of one person's professional standing when the material shows their area of responsibility, decisions and causal connection with the result. The job title alone does not establish that link.",
          "We look for records created during the work: project decisions, appointment announcements, release material, public talks, technical writing, metric records, client letters and sector reports. They help reconstruct the result and the mechanism of the contribution. A later letter from a manager is effective when it draws on those facts.",
          "Where a large team produced the outcome, the proposition should be precise. The applicant may have led the architecture, product direction, commercial implementation or a particular market, but not the company's entire growth. A narrow, verifiable statement is usually stronger than a broad formula the sources do not support.",
        ],
      },
      {
        title: "Independent sources add context and scale",
        paragraphs: [
          "Internal records are effective at proving role and factual metrics. An independent source answers a different question: did anyone outside the company recognise the significance of the work? Relevant material may include specialist media, a conference programme, a judging decision, a partner's public report, a sector ranking or material from an organisation the applicant does not control.",
          "The existence of an article is not enough. Its editorial independence, subject and connection with the applicant must be examined. A story about the company that does not name the professional or explain their contribution may establish that the company exists while saying very little about the person's recognition.",
          "A source is assessed against the proposition for which it is used. The same item may strongly support the scale of a product, moderately support the significance of a project and provide no evidence of personal role. We record that function in the evidence table before drafting.",
        ],
      },
      {
        title: "Recommendation letters should add to the documents",
        paragraphs: [
          "For digital technology, the official process requires three recommendation letters from different established experts with detailed knowledge of the applicant's work. Each letter should provide different examples of achievements, skills, experience and contribution. Identical letters with names substituted add pages without expanding the evidence.",
          "We first define the purpose of each referee. One may establish technical leadership, another the market effect of the result, and a third recognition beyond the company and the expected contribution to the UK digital economy. We then collect facts the author knows personally and can explain with dates and outcomes.",
          "A referee should not confirm matters they could not observe. A letter that retells the applicant's whole career, although the author worked with them on one project, may lose credibility. A strong letter has a clear boundary of knowledge and connects the assessment to specific episodes.",
        ],
      },
      {
        title: "One fact must remain consistent across the bundle",
        paragraphs: [
          "Material contradictions often arise from different versions of the same event even in a strong career. A CV gives one launch date and a letter another; a presentation refers to user growth while an article counts customers; a referee describes the applicant as leading an entire function when employment records show a narrower role.",
          "Before assembly, we create a fact register covering company and product names, titles, dates, currencies, metrics and the boundary of responsibility. Different measurement methods are explained directly. Registered users, for example, should not be compared with monthly active users without qualification.",
          "Consistency does not mean that every document repeats the same wording. It means that new detail expands one factual picture. Where a discrepancy cannot be resolved, the proposition is narrowed or the material is removed.",
        ],
      },
      {
        title: "Criteria provide the structure; the overall record determines the conclusion",
        paragraphs: [
          "Allocating material to criteria is useful for checking the bundle, but a professional is not the sum of ticked boxes. The endorsing body considers whether the record establishes leadership or potential leadership in the relevant field. Copying the same document into several sections does not multiply its evidential value.",
          "We distinguish the mandatory criterion from the optional criteria, check the threshold set and then read the bundle as one professional record. If the criteria appear filled but every item comes from one employer and describes one short period, the overall picture may remain narrow.",
          "A stronger application shows development: increasingly complex work, greater scale, independent recognition and a logical continuation. The documents do more than list the past; they explain the trajectory.",
        ],
      },
      {
        title: "The UK work plan should continue the evidenced trajectory",
        paragraphs: [
          "Future activity should not read like a separate essay added at the end. It grows from established skills and explains the work the applicant intends to undertake, the companies, markets or professional communities involved, and why the plan is realistic.",
          "Intention and fact should be kept separate. Discussions, invitations, memberships, planned talks and product plans have different evidential weight and should be described accurately. The more specific the future plan, the easier it is to connect it with the recommendations and past contribution without making claims that cannot be verified.",
        ],
      },
      {
        title: "Assembly follows the substantive review",
        paragraphs: [
          "Design and numbering make a bundle easier to read, but do not repair weak reasoning. The proposition map, fact register and source review are completed first. Each document is then given one principal function, a concise explanation and a place in the reading order.",
          "The final review uses two perspectives. The first is criterion-based: are the required elements present and is every proposition supported? The second is that of an independent reader: are the role, scale, chronology and reason for recognition clear without an oral explanation from the applicant?",
        ],
        points: ["Criteria and proposition map", "Fact and measurement register", "Table of sources and their functions", "Review of each referee's boundary of knowledge", "Final reading of the complete bundle"],
      },
      {
        title: "A readiness test before filing",
        paragraphs: [
          "The bundle is ready when every central proposition can be traced quickly to the primary fact, personal contribution, independent context and relevant criterion. If the answer depends on an oral explanation or one recommendation letter alone, the evidential task is unfinished.",
          "This method cannot guarantee the decision of a public authority. It reduces the risks that can be managed: gaps between documents, an overstated role, unsupported figures and unclear reasoning. That is how a strong professional record becomes a readable and verifiable application.",
        ],
      },
    ],
  },
  {
    slug: "usa-route-comparison",
    tag: "United States · Route comparison",
    title: "EB-1A, EB-2 NIW or O-1: how to compare the routes",
    description: "How to choose a US route by looking at the status required, available evidence and proposed work.",
    reading: "11 min read",
    published: "2026-08-11",
    author: "Nikita Samotsvetov",
    lead: "EB-1A, EB-2 NIW and O-1 may draw on the same career facts, but they ask different legal questions. A comparison starts with the required status, proposed work and filing structure before it turns to the criteria.",
    relatedCountry: "usa",
    sources: [
      { label: "USCIS – EB-1 and EB-1A", href: "https://www.uscis.gov/working-in-the-united-states/permanent-workers/employment-based-immigration-first-preference-eb-1" },
      { label: "USCIS – EB-2 and National Interest Waiver", href: "https://www.uscis.gov/working-in-the-united-states/permanent-workers/employment-based-immigration-second-preference-eb-2" },
      { label: "USCIS Policy Manual – EB-2 NIW", href: "https://www.uscis.gov/policy-manual/volume-6-part-f-chapter-5" },
      { label: "USCIS – O-1", href: "https://www.uscis.gov/working-in-the-united-states/temporary-workers/o-1-visa-individuals-with-extraordinary-ability-or-achievement" },
      { label: "USCIS Policy Manual – O-1", href: "https://www.uscis.gov/policy-manual/volume-2-part-m-chapter-4" },
    ],
    sections: [
      {
        title: "Start with the status required",
        paragraphs: [
          "EB-1A and EB-2 NIW are immigrant categories that may lead to permanent residence. O-1 is a temporary non-immigrant classification for work in the United States. This distinction affects the whole project: the sequence of stages, the position of family members, dependence on a petitioner and the category's place in the long-term plan.",
          "The question ‘which criteria are easier?’ therefore comes too early. First establish whether permanent residence is needed now, whether there is a structure for temporary work, where the applicant is located and how the category connects with other steps. A strong profile may support several options without making them interchangeable.",
          "We record the target outcome in one sentence: relocate for particular work by a given date; create a basis for permanent residence; retain flexibility between employers; move the family; or begin work through an agent or the applicant's own company. Constraints that additional achievements cannot solve then become visible.",
        ],
      },
      {
        title: "EB-1A examines recognition and continued work in the field",
        paragraphs: [
          "EB-1A requires extraordinary ability, sustained national or international acclaim and an intention to continue work in the area of expertise. Self-petitioning is possible, so a permanent employer is not an element of the petition itself. Future activity must nevertheless be genuine and connected with the field in which the achievements were established.",
          "The analysis does not end with a count of threshold criteria. After that examination, USCIS considers the record as a whole. An award, membership, published material or high remuneration is therefore assessed as part of the overall evidence of professional standing and sustained recognition.",
          "EB-1A often requires an especially clear separation between company success and the applicant's own contribution. If most material was created by the employer and covers internal results only, independent context may remain missing even where the labels of several criteria appear to fit.",
        ],
      },
      {
        title: "EB-2 NIW begins with the underlying EB-2 classification",
        paragraphs: [
          "NIW does not stand apart from EB-2. The applicant first establishes eligibility as an advanced-degree professional or a person of exceptional ability. USCIS then considers the request to waive the permanent job-offer and labour-certification requirements in the national interest.",
          "The main evidential structure centres on the proposed endeavour. Naming an important industry or a job title is insufficient. The filing should explain the task the applicant will address, for whom, through what method, with which resources and why the expected effect extends beyond one employer or client.",
          "The next question is whether the applicant is well positioned to advance that endeavour. Past results, specialist knowledge, work already begun, partners, funding and access to data, infrastructure or a market may be relevant. The final part explains why waiving the ordinary employer and labour-certification structure would benefit the United States in the particular circumstances.",
        ],
      },
      {
        title: "O-1 requires a US petitioner",
        paragraphs: [
          "O-1 does not permit self-petitioning. A US employer or US agent files the petition. Before investing heavily in the evidence bundle, the working structure should therefore be tested: who will petition, which projects or employers are included, who controls the work and which agreements support the proposed activity.",
          "Strong achievements do not cure the absence of an eligible petitioner. Equally, a willing employer does not replace evidence of extraordinary ability. The two parts progress together: past professional standing is established through career evidence, while future work is supported by agreements, letters, an itinerary and other records appropriate to the structure.",
          "O-1 covers different fields, and the standards and evidence types for O-1A and the various forms of O-1B are not identical. The comparison must use the precise classification.",
        ],
      },
      {
        title: "One document serves a different purpose in each category",
        paragraphs: [
          "Specialist media coverage may support recognition for EB-1A, help show the applicant is well positioned for NIW and evidence acclaim for O-1. The meaning does not transfer automatically. Each petition must explain the legal proposition for which the material is offered.",
          "The same applies to expert letters. For EB-1A, a letter may provide an independent account of the scale of an achievement. In NIW, it is stronger when the author explains the national importance of the particular work and why the applicant can advance it. In O-1, it may describe recognition and future projects, but cannot replace evidence of the petitioner and proposed engagements.",
          "We build a separate evidence table for each category even if the source folder is shared. This prevents mechanical copying and shows which documents genuinely travel across routes and which need category-specific work.",
        ],
      },
      {
        title: "Future activity sets the boundaries of the comparison",
        paragraphs: [
          "Past achievements answer what the applicant has already done. The strategy must also show what they will do in the United States. For EB-1A, that is continued work in the area of extraordinary ability; for NIW, advancement of the defined proposed endeavour; for O-1, work in the claimed classification through the US petitioner.",
          "A general promise to ‘work in technology’ does not allow a route to be tested. Tasks, types of client or employer, the expected reach, working arrangement and evidenced first steps are needed. The plan must not create false certainty: discussions remain discussions, while a signed agreement is described as such.",
          "Where the future work differs materially from the past, the transition needs an explanation. Sometimes the adjacent nature of the fields is clear from skills and results; sometimes a project, training, partnership or other bridge is required.",
        ],
      },
      {
        title: "The stages that make up the full status timetable",
        paragraphs: [
          "A comparison cannot be made by placing processing-time figures side by side. An immigrant petition, visa-number availability, consular processing or adjustment of status, and additional checks are separate parts of the process. O-1 also includes petition preparation and a later visa or status stage.",
          "Premium Processing accelerates a defined USCIS action on an eligible form. It does not change the evidential standard or guarantee approval. A request for evidence, consular procedure or administrative processing may still alter the overall calendar.",
          "A workable plan therefore records at least three dates: evidence readiness, petition filing and the anticipated ability to begin the relevant activity or obtain the next status. Those dates may have different significance for the family and an employer.",
        ],
      },
      {
        title: "Family position and freedom to change work also matter",
        paragraphs: [
          "A route is not assessed only through the principal applicant's profile. Dependent status, a spouse's ability to work, children's ages, education plans and the consequences of changing an employer or project should also be examined. These factors may change the preference even when the evidence is equally strong.",
          "O-1 is tied to the approved work structure and period of activity. Immigrant categories operate differently, but petition approval does not always mean immediate access to permanent residence. The sequence depends on location, the Visa Bulletin and other circumstances.",
          "We distinguish legal availability from practical durability. A category may be technically suitable while fitting poorly with a partner's move date, the end of a school year or the need to move freely between projects.",
        ],
      },
      {
        title: "A decision matrix shows the cost of each scenario",
        paragraphs: [
          "The final comparison is a matrix. For each route, it records the status, petitioner, proposed activity, strongest evidence, critical gaps, preparation horizon, government stages and dependence on outside participants.",
          "The cost of failure is recorded separately. One option may be blocked by the absence of a US agent, another by weak national importance and a third by insufficient independent recognition. Development tasks then remain specific and separate from a generic list of publications, awards and references.",
        ],
        points: ["Status delivered by the route", "Who files the petition", "How future work is described", "Which facts are already supported", "Which gap blocks filing", "Which stages follow petition approval"],
      },
      {
        title: "When parallel preparation is justified",
        paragraphs: [
          "Sometimes one profile can reasonably be prepared for two categories at the same time. Evidence of professional recognition may be collected for EB-1A while a concrete project develops for NIW; an O-1 working structure may be considered as a separate stage. Parallel work is justified when each route has its own function in the plan.",
          "It is not justified when a second package exists only from anxiety and repeats the first without a distinct rationale. An additional petition requires time, cost and factual consistency. Before starting, define the problem it solves and the event that would trigger filing.",
          "The decision produces a sequence of actions: evidence to collect now, relationships or projects to document, the date for another rules check and the conditions for filing. One strong profile then becomes several manageable but genuinely different scenarios.",
        ],
      },
    ],
  },
  {
    slug: "spain-digital-nomad-precheck",
    tag: "Spain · Remote work",
    title: "What to check before applying for Spain's international remote work visa",
    description: "An early review of the work arrangements, income and family documents required for Spain.",
    reading: "10 min read",
    published: "2026-08-12",
    author: "Nikita Samotsvetov",
    lead: "Many expensive mistakes occur before filing, when documents are translated and apostilled before anyone checks whether they describe the same working arrangement. An early review connects the contract, actual duties, payments, insurance and family bundle before irreversible costs are incurred.",
    relatedCountry: "spain",
    sources: [
      { label: "Spanish Ministry of Inclusion – International teleworkers", href: "https://www.inclusion.gob.es/web/unidadgrandesempresas/teletrabajadores" },
      { label: "Spanish Ministry of Inclusion – authorisations and requirements", href: "https://www.inclusion.gob.es/web/unidadgrandesempresas/autorizaciones-y-requisitos" },
      { label: "BOE – current consolidated Law 14/2013", href: "https://www.boe.es/buscar/act.php?id=BOE-A-2013-10074" },
      { label: "Official PRIE portal – Digital nomads", href: "https://prie.comercio.gob.es/es-es/Paginas/Teletrabajadores-caracter-internacional.aspx" },
    ],
    sections: [
      {
        title: "Record the genuine working arrangement first",
        paragraphs: [
          "The Digital Nomad Visa is intended for international remote work carried out through telecommunications for companies outside Spain. Employees and independent professionals evidence that arrangement differently. The review therefore begins with a relationship map: who commissions the work, on what basis, where the counterparty is located and how payment is generated.",
          "We draw a simple map of the applicant, employers or clients, agreements, duties, invoices, payment flows and countries. Contradictions become visible quickly. A contract may describe full-time employment while invoices are issued as an independent contractor and bank payments arrive from a third party with no clear basis.",
          "The filing route and outcome are then identified: a consular visa or an authorisation while lawfully present in Spain. Both belong to the international-telework framework, but they produce different initial documents and require the applicant's location to be considered.",
        ],
      },
      {
        title: "The contract must permit the remote work actually performed",
        paragraphs: [
          "A job title or the word remote does not describe the whole relationship. The agreement and supporting letters are checked for the parties, start date, duration, duties, place of work, amount and frequency of payment, permission to work from Spain and termination provisions. For a contractor, the scope of services, invoices and any history involving several clients also matter.",
          "A new letter should not rewrite the past. If remote work was agreed later, the date of the change should be shown accurately. If remuneration changed, payment records and amendments should explain the development. A perfectly polished account created for the visa that conflicts with earlier documents creates risk.",
          "Terminology is aligned before translation: employment agreement, services agreement, client, employer, salary and professional fee. Mixing statuses may affect social security, the evidence required and the permitted proportion of work with Spanish clients.",
        ],
      },
      {
        title: "The history of the relationship establishes continuity",
        paragraphs: [
          "The official requirements cover the genuine and continuous activity of the overseas company and a relationship with the applicant lasting at least three months before the application. A new letter alone is a weak way to prove those facts. A chronology should be built from agreements, statements, invoices, work output and corporate sources.",
          "For the company, registration and the period of activity are checked. For the applicant, the focus is the start of the particular relationship, actual duties and receipts. A break, change of legal entity or movement from employment to contracting is dated and explained through records.",
          "The source and authority of each document also matter. A letter with no signatory role, or assertions that conflict with payment records, needs to be clarified before apostille.",
        ],
      },
      {
        title: "Income: amount, regularity and evidence",
        paragraphs: [
          "The financial threshold depends on the current SMI and family composition. The contractual amount is only part of the analysis; actual payment regularity, currency, deductions, multiple income sources and the availability of bank evidence are also important.",
          "Where income is close to the minimum and paid in another currency, exchange movement can change the result. We calculate several scenarios, allow a margin and examine whether the particular sources can be combined. A one-off bonus and stable monthly remuneration serve different evidential functions.",
          "Figures should agree across the agreement, employer letter, invoices and statements. Any differences need a clear reconciliation: gross and net amount, accrual and receipt date, conversion rate, fees and the period to which the payment relates.",
        ],
      },
      {
        title: "Resolve social security before assembling the bundle",
        paragraphs: [
          "Social security is a separate legal and operational task. The required evidence depends on the country, the applicant's status, any applicable international agreement and whether the overseas employer will comply with obligations in Spain. There is no universal certificate for every case.",
          "The scenario is established with the employer or an appropriate specialist: continuing cover in the country of origin where legally available, registration in Spain or another permitted arrangement. The issue time and the period of cover are then compared with the move plan.",
          "Leaving the issue until the end is risky. The employer may not agree to the required steps, and the certificate may take longer than the translation of the remaining documents. That risk can affect the date and even the filing route.",
        ],
      },
      {
        title: "Health cover depends on the chosen scenario",
        paragraphs: [
          "Travel insurance and health cover for residence solve different problems. The territory, duration, exclusions, impermissible excesses and fit with the particular procedure should be checked. A polished certificate in English does not itself show that the cover is suitable.",
          "Health and social security should not be collapsed automatically into one question. Under one arrangement, access to healthcare may follow from social-security coverage; another may require a separate private policy. The conclusion should be reached before purchase.",
          "Every family member and the start date of cover should be reviewed. If the move occurs in stages, policy and filing dates should not leave unexplained gaps.",
        ],
      },
      {
        title: "Qualifications and experience must relate to the work",
        paragraphs: [
          "The procedure provides for evidence of education or professional experience depending on the circumstances. The evidence should relate to the work the applicant will perform remotely. A degree in one field and an agreement for a very different function requires an explanation of the career transition.",
          "If experience is relied upon, one line in a CV is insufficient. Employment records, contracts, references and results demonstrate its duration and substance. Periods are counted carefully without double-counting concurrent projects.",
          "The required form, apostille or legalisation and accepted translation are checked in advance. Substance and connection with the role come first; formalities are paid for afterwards.",
        ],
      },
      {
        title: "The family bundle changes the financial and document plan",
        paragraphs: [
          "Family composition affects the financial threshold, insurance, civil-status documents and timing. Marriage and birth records are checked for names, dates, place of issue and the legalisation chain. Different transliterations across passports and certificates should be corrected or explained before filing.",
          "The basis of dependency and current requirements must be established for partners and children. If documents were issued in several countries, preparation may follow different rules and take different periods.",
          "We use one family table showing the person, nationality, current status, relationship record, passport validity, financial increment, insurance and filing location. This avoids a situation in which the principal bundle is ready but one family document blocks the calendar.",
        ],
      },
      {
        title: "The filing route determines the timetable and outcome",
        paragraphs: [
          "A consular visa and an authorisation while lawfully present in Spain belong to the same international-telework category but are not the same process. Lawful presence on the filing date, the competent authority, electronic filing arrangements, the period of the document sought and the subsequent TIE steps should all be considered.",
          "The availability of an in-country application does not make it preferable for everyone. Source documents may be abroad, the remaining lawful stay may be short and the electronic process normally needs advance organisation. Consular filing also varies by location, with each post publishing its own instructions and appointment process.",
          "The choice should be made before travel is booked. We compare the time to obtain the documents, family location, access to originals, risk of a further-document request and the steps required after approval.",
        ],
      },
      {
        title: "Translation and apostille complete the review",
        paragraphs: [
          "The final document list is created after the substantive reconciliation. For every item, we record the issuing authority, validity period, apostille or legalisation requirement, translation format and place where it will be used. Short-validity records are ordered closer to filing, while lengthy formalities start earlier.",
          "Names, job titles, company names and financial terms are approved before the material goes to the translator. The same fact should be translated consistently throughout the bundle. Correcting one error after certification may require several connected documents to be remade.",
          "Readiness is established through a control review: agreements, payments, duties, qualifications, insurance and family records describe one arrangement; the filing dates are realistic; originals are available; and every mandatory requirement has a specific item of evidence. Technical assembly begins only then.",
        ],
        points: ["Map of relationships and payment flows", "Work chronology covering the required period", "Income calculation for the whole family", "Social-security and health-cover decision", "Qualification and experience review", "Apostille, translation and validity matrix"],
      },
    ],
  },
];

export const articlesEn: Article[] = [...news2026En, ...eventArticlesEn, ...evergreenArticlesEn]
  .sort((left, right) => right.published.localeCompare(left.published));
