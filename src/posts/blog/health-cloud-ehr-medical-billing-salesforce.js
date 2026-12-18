// "Your Health Cloud build deserves an EHR that doesn’t double the bill" (December 18, 2026). Body
// copy, title, slug, SEO title, meta description and keywords are exactly as supplied; the
// supplied "Publishing notes" block is not part of the post. The FAQ below renders the FAQ section
// and the FAQPage structured data (PostSeo), so the two always match.
// Not published, pending input: the license-math image (elixir-license-math.png, not supplied; its
// numbers are in the text below) and the "About the author" line (its name is a "[Name]" placeholder).
import featuredImage from '../../assets/posts/blog/health-cloud-ehr-medical-billing-salesforce.webp';

const strong = (text) => ({ text, strong: true });
// A bold lead sentence followed by the rest of its paragraph, as in the supplied copy.
const lead = (label, text) => ({ type: 'paragraph', text: [strong(label), ` ${text}`] });

const faq = [
  {
    question: 'Is there an EHR built natively on Salesforce Health Cloud?',
    answer:
      'Yes. Elixir by Mirketa is an ONC-certified EHR and medical billing solution built natively on Salesforce. It runs in the same org as Health Cloud (Agentforce Health), so clinical, billing and engagement data share one patient record.',
  },
  {
    question: 'Should we build a custom EHR on Health Cloud ourselves?',
    answer:
      'It is possible, but rarely practical. A custom build carries the full development cost plus ongoing ONC certification, attestations, Real World Testing, EPCS audits, 42 CFR Part 2 compliance and retesting with every Salesforce release. A prebuilt, certified EHR on Salesforce like Elixir gives you the same platform benefits without owning that compliance burden.',
  },
  {
    question: 'Can Elixir handle EHR and medical billing for behavioral health and addiction treatment?',
    answer:
      'Yes. Elixir includes a 42 CFR Part 2 consent engine, ASAM-aligned assessments, therapy note templates, outcomes measures such as PHQ-9 and GAD-7, MAT/MOUD support, and revenue cycle tools for eligibility, prior authorization, claims and denials.',
  },
  {
    question: 'Does Elixir support home care and eldercare providers?',
    answer:
      'Yes. Elixir includes Electronic Visit Verification (EVV), a caregiver mobile app, EVV for Salesforce Field Service, care plans and care coordination, so scheduling, visits and billing stay on one platform.',
  },
  {
    question: 'Can pharma, medical device and care navigation organizations use Elixir?',
    answer:
      'Yes. Pharma patient support and hub services, medical device and DME suppliers, care navigation programs and student health centers can switch on only the EHR and billing features they need, from a minimal EHR to fully automated workflows.',
  },
  {
    question: 'Do Elixir users need full Health Cloud licenses?',
    answer: 'No. Elixir’s OEM license includes the core Salesforce Platform license, at $80 per user per month.',
  },
  {
    question: 'Does Elixir work with Agentforce and Salesforce AI?',
    answer:
      'Elixir data is native Salesforce data, so it is available to the Agentforce agents, Flow automations and Data 360 configured in your org. Elixir also includes its own Kratu AI tools for visit prep, documentation and accounts receivable.',
  },
];

export default {
  title: 'Your Health Cloud build deserves an EHR that doesn’t double the bill',
  excerpt:
    'How Elixir brings EHR and medical billing natively onto Salesforce for behavioral health, home care, eldercare, pharma, medical device companies and more',
  publishDate: '2026-12-18',
  category: ['Salesforce Health Cloud', 'EHR', 'Medical Billing'],
  seo: {
    title: 'Health Cloud EHR & Medical Billing on Salesforce | Elixir',
    description:
      'Elixir is an ONC-certified EHR and medical billing solution native to Salesforce Health Cloud, for behavioral health, home care, eldercare, pharma and more.',
    keywords: [
      'Health Cloud EHR',
      'Salesforce EHR',
      'medical billing for behavioral health',
      'home care EHR',
      'eldercare EHR',
      'EHR for medical device and DME companies',
      'pharma patient support hub software',
      'care navigation software',
      'student health center EHR',
      'Agentforce Health',
    ],
  },
  faq,
  cardImage: { src: featuredImage, alt: 'Elixir EHR and medical billing running natively on Salesforce Health Cloud' },
  heroImage: {
    src: featuredImage,
    alt: 'Elixir EHR and medical billing running natively on Salesforce Health Cloud',
    width: 1672,
    height: 941,
  },
  content: [
    {
      type: 'lead',
      text: 'How Elixir brings EHR and medical billing natively onto Salesforce for behavioral health, home care, eldercare, pharma, medical device companies and more',
    },
    {
      type: 'paragraph',
      text: 'Over the last few years, hospitals, behavioral health centers, home care agencies, eldercare providers, pharma companies and medical device suppliers have done the hard work of building on Salesforce Health Cloud, now called Agentforce Health. Intake, referrals, care navigation, patient outreach and the contact center run on one platform, and the patient experience is better for it.',
    },
    { type: 'paragraph', text: 'Then the clinical note and the claim show up.' },
    {
      type: 'paragraph',
      text: 'In most organizations, the chart lives in a separate EHR and billing lives in a separate practice management system. Health Cloud sits beside them, connected by an integration that someone has to build, monitor and pay for every year. The patient is one person. The organization is paying for three systems to describe them.',
    },
    { type: 'paragraph', text: 'That is the gap Elixir was built to close.' },

    { type: 'heading', level: 2, text: 'What Health Cloud and the Salesforce platform get right' },
    {
      type: 'paragraph',
      text: 'This is not an argument against Health Cloud. Salesforce has built the strongest platform in healthcare for running the patient journey, and it gets better with every release.',
    },
    lead(
      'A complete view of every patient.',
      'FHIR-aligned clinical and insurance data models, care plans and care coordination give teams one view of each patient, clinical and nonclinical.',
    ),
    lead(
      'AI that acts, not just answers.',
      'Agentforce brings prebuilt, configurable AI agents to healthcare. In March 2026, Salesforce added agents for referral triage and assessments, EHR read-write, claims and coverage questions, home and rural health, and hospital operations (Salesforce announcement).',
    ),
    lead(
      'Trusted, unified data.',
      'Data 360 brings clinical, claims, engagement and social determinants data together with zero-copy access, and the Einstein Trust Layer protects sensitive health information when AI uses it.',
    ),
    lead(
      'Automation and integration.',
      'Flow automates routine work, MuleSoft connects outside systems, and the platform is built to support HIPAA compliance.',
    ),
    lead('An ecosystem.', 'Slack, analytics and thousands of AppExchange partners extend what a care team can do without new infrastructure.'),
    {
      type: 'paragraph',
      text: 'Salesforce now sells Health Cloud as Agentforce Health, which shows where the platform is heading. The question isn’t whether to build on it. It’s how to bring the people who chart and bill onto the same platform without paying for them twice.',
    },

    { type: 'heading', level: 2, text: 'Why not just build the EHR on Health Cloud?' },
    {
      type: 'paragraph',
      text: 'Building your own EHR on Health Cloud sounds good in theory. The clinical data models, care plans and Flow are already there, so a custom EHR can look like a few sprints away. In practice, it is one of the most expensive decisions a healthcare organization can make on Salesforce, because the build is only the beginning.',
    },
    lead(
      'The build never really ends.',
      'Charting, orders, e-prescribing, lab interfaces, claim generation, eligibility and denial workflows each take months to design, test and validate. Payer rules, state requirements and code sets change every year, and every change is yours to make.',
    ),
    lead(
      'Certification is a standing commitment.',
      'Medicare’s Promoting Interoperability and MIPS programs require certified EHR technology. Staying certified with ONC means recurring attestations, Real World Testing, published patient-access APIs, information blocking compliance, and an update every time ONC raises the standard.',
    ),
    lead(
      'Controlled substances add another audit.',
      'Under DEA rules, an application that prescribes controlled substances electronically must be audited or certified by a third party every two years, and again whenever that functionality changes.',
    ),
    lead(
      'Behavioral health raises the bar again.',
      '42 CFR Part 2 consent and re-disclosure rules, psychotherapy-note separation and state privacy laws all have to be designed, tested and revalidated as the rules evolve.',
    ),
    lead(
      'Every Salesforce release is your regression test.',
      'Salesforce ships three major releases a year, and a custom EHR has to be retested, and its compliance evidence refreshed, each time.',
    ),
    {
      type: 'paragraph',
      text: 'All of that cost lands on whoever owns the code. With Elixir, we own the ONC certification, the compliance updates and the release testing, and spread that cost across every customer instead of putting it on one.',
    },

    { type: 'heading', level: 2, text: 'Where the two-system model breaks down' },
    {
      type: 'paragraph',
      text: 'The problems look different in each care setting, but they share a root: clinical and financial data living outside the platform where the rest of the patient journey runs.',
    },
    { type: 'heading', level: 3, text: 'Hospitals and health systems' },
    {
      type: 'paragraph',
      text: 'The enterprise EHR is not going anywhere, and it shouldn’t. But the programs around it, such as navigation, outpatient behavioral health, community outreach and post-discharge follow-up, often don’t fit its workflows or justify its per-seat cost. Teams build those programs in Health Cloud, then fight to get clinical data in and out. HL7 and FHIR help, but the standards don’t guarantee that two systems mean the same thing by the same code, so terminology mapping, duplicate patients and “which system wins” disputes become a permanent maintenance line.',
    },
    { type: 'heading', level: 3, text: 'Behavioral health and addiction treatment' },
    {
      type: 'paragraph',
      text: 'These providers were largely left out of the federal EHR incentive programs, and many run on grant funding where every license matters. An HHS report found that while 84% of behavioral health facilities use an EHR, only 43% send records to outside organizations and 37% receive them. In a 2025 Behavioral Health Business survey, 47% of providers named limited integration with external partners as a top pain point, and 47% named reporting and analytics. Add 42 CFR Part 2 consent rules, and every interface becomes a compliance question, not just a technical one.',
    },
    { type: 'heading', level: 3, text: 'Home care' },
    {
      type: 'paragraph',
      text: 'Home health agencies were also ineligible for the incentive programs, and they run on thin margins. HHS found that only 36% could integrate outside health information into their own records. Medicaid-funded personal care and home health must also meet Electronic Visit Verification rules, so scheduling, caregiver mobile apps, visit verification and billing all have to agree. When those live in different systems, every missed sync becomes a denied claim.',
    },
    { type: 'heading', level: 3, text: 'Eldercare and senior living' },
    {
      type: 'paragraph',
      text: 'In the same HHS research, only 12% of nursing homes could integrate outside clinical information, and just 3% were interoperable across finding, sending, receiving and integrating data. Assisted living adoption trailed further behind. These organizations coordinate with hospitals, physicians, pharmacies and families every day, usually by fax, phone and portal logins.',
    },
    {
      type: 'paragraph',
      text: 'In every one of these settings, Health Cloud solves the engagement and coordination problem well. The external EHR adds a second license, a second login and a long-term integration project.',
    },

    { type: 'heading', level: 2, text: 'What changes when the EHR lives on Salesforce' },
    {
      type: 'paragraph',
      text: 'Elixir is an ONC-certified EHR and medical billing solution built natively on Salesforce, so it inherits the data model, security, automation and reporting your team already uses. The chart, the claim and the patient conversation are the same record. There is no second database to reconcile.',
    },
    {
      type: 'paragraph',
      text: 'That also means Elixir works with Salesforce AI rather than beside it. The clinical and billing data Elixir captures is native Salesforce data, available to the Agentforce agents, Flow automations, Data 360 and reports in your org, with no overnight sync to wait for. An Agentforce agent answering a patient’s billing question or triaging a referral works from the same chart and claim your staff see.',
    },
    { type: 'paragraph', text: 'Out of the box, Elixir covers the clinical and financial core:' },
    {
      type: 'list',
      items: [
        [strong('EHR:'), ' patient charts, care plans, medications and e-prescribing, scheduling and a patient portal.'],
        [
          strong('Revenue cycle management:'),
          ' eligibility verification, electronic prior authorization, professional and institutional claim preparation, and denial management.',
        ],
        [strong('Care coordination and care management:'), ' care plans, value-based care and social determinants of health.'],
        [strong('Electronic Visit Verification:'), ' a caregiver mobile app and EVV for Salesforce Field Service.'],
        [
          strong('Behavioral health:'),
          ' a native 42 CFR Part 2 consent engine, ASAM-aligned assessments, outcomes measures like PHQ-9 and GAD-7, MAT/MOUD support and residential bed management.',
        ],
        [strong('Kratu AI:'), ' AI tools for visit prep, documentation drafts and accounts receivable follow-up.'],
      ],
    },
    { type: 'paragraph', text: 'Because it is Salesforce, you decide how much of it to switch on.' },

    { type: 'heading', level: 2, text: 'From a minimal EHR to an intelligent one' },
    {
      type: 'paragraph',
      text: 'Not every organization needs a full EHR. Many need just enough clinical documentation and billing to support the program they already run in Health Cloud:',
    },
    {
      type: 'list',
      items: [
        'Care navigation and coordination programs that need structured assessments, care plans and referral tracking, but not full order entry.',
        'Pharma patient support and hub services that run benefits verification, prior authorization and adherence outreach, and need clean, auditable patient records.',
        'Medical device, durable medical equipment (DME) and medical supply companies that need intake, documentation, eligibility, prior authorization and claims in one flow.',
        'Student health centers, telehealth practices and aesthetic or wellness clinics that need visit notes, scheduling, a portal and billing without enterprise overhead.',
      ],
    },
    {
      type: 'paragraph',
      text: 'At the other end are organizations with complex, regulated workflows: residential addiction treatment with withdrawal management and bed census, mobile crisis and ACT teams documenting offline, Medicaid home care agencies reconciling EVV with billing, and Collaborative Care programs calculating monthly billing. For them, Elixir becomes an intelligent EHR, combining Salesforce automation and Agentforce with Elixir’s own Kratu AI.',
    },
    {
      type: 'paragraph',
      text: 'We saw this in practice with a sleep apnea treatment center that was running CRM, EHR and billing on separate platforms. Implementing Elixir on Salesforce gave them one end-to-end workflow, tuned for clinical staff, billing staff and administrators, and cut the screen-switching that was slowing everyone down.',
    },

    { type: 'heading', level: 2, text: 'The license math' },
    { type: 'paragraph', text: 'This is where the model really changes.' },
    {
      type: 'paragraph',
      text: 'Salesforce lists Health Cloud from $350 per user per month for Sales & Service Core, up to $725 for the full Sales & Service Max edition, billed annually (Salesforce pricing). If every clinician and biller needs a full Health Cloud seat, plus a seat in an external EHR, plus the integration in between, costs stack up fast.',
    },
    {
      type: 'paragraph',
      text: 'Elixir users don’t need full Health Cloud licenses. Elixir’s OEM license includes the core Salesforce Platform license those users need, at $80 per user per month. Your Elixir users work in the same Salesforce org as everyone else, not in a separate system.',
    },
    { type: 'paragraph', text: 'For a team of 50 clinical and billing users, the license line alone looks like this at list price:' },
    { type: 'heading', level: 3, text: 'Health Cloud plus an external EHR' },
    {
      type: 'list',
      items: [
        [strong('Health Cloud licenses:'), ' $210,000 to $435,000 a year'],
        [strong('External EHR and billing system:'), ' an additional subscription'],
        [strong('EHR integration build and upkeep:'), ' an additional cost, every year'],
      ],
    },
    { type: 'heading', level: 3, text: 'Elixir with an OEM license' },
    {
      type: 'list',
      items: [
        [strong('Elixir licenses, core Salesforce Platform license included:'), ' $48,000 a year'],
        [strong('External EHR and billing system:'), ' not needed'],
        [strong('EHR integration:'), ' not needed'],
      ],
    },
    {
      type: 'paragraph',
      text: 'Salesforce offers meaningful discounts on Health Cloud, so treat list prices as a ceiling, not a quote. Even at half off list, a Core seat costs more than twice the Elixir price, and the external EHR and integration costs don’t go away.',
    },
    {
      type: 'paragraph',
      text: 'Your care coordinators and engagement teams can stay on Health Cloud. The people who chart and bill get a purpose-built license.',
    },

    { type: 'heading', level: 2, text: 'The bottom line' },
    {
      type: 'paragraph',
      text: 'Health Cloud is a strong foundation for the patient journey. It shouldn’t force you to buy, integrate and maintain a second system, or build and certify your own, just to write a note or send a claim.',
    },
    {
      type: 'paragraph',
      text: [
        'If you’re running Health Cloud next to an external EHR, or planning a build and dreading the integration, ',
        { text: 'request a demo', to: '/request-demo/' },
        ' and we’ll walk through the numbers for your team.',
      ],
    },

    { type: 'heading', level: 2, text: 'Frequently asked questions' },
    ...faq.flatMap(({ question, answer }) => [
      { type: 'heading', level: 3, text: question },
      { type: 'paragraph', text: answer },
    ]),
  ],
};
