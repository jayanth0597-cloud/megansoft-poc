// All site text lives here, so content can be updated without touching layout code.
// Facts are taken from megansoft.com. Items marked DRAFT are proposed copy for the client to confirm.

export const company = {
  name: 'Megan Soft',
  tagline: 'Expertise. Excellence.',
  phone: '+1 (248) 230 9655',
  phoneHref: 'tel:+12482309655',
}

export const nav = [
  { label: 'About', to: '/about' },
  {
    label: 'Capabilities', to: '/#capabilities',
    children: [
      { label: 'Product Engineering', to: '/#capabilities' },
      { label: 'Cloud Capabilities', to: '/#capabilities' },
      { label: 'Data Engineering', to: '/#capabilities' },
      { label: 'Enterprise Integration', to: '/#capabilities' },
    ],
  },
  { label: 'Clientele', to: '/#industries' },
  { label: 'ITSAC – Texas', to: '/#industries' },
  { label: 'Government', to: '/#industries' },
  { label: 'Careers', to: '/#talent' },
]

export const heroSlides = [
  {
    kicker: 'Engineering-led excellence',
    title: ['Empowering enterprise', 'solutions globally'],
    text: 'A trusted partner in digital transformation — modernizing core systems, accelerating innovation and scaling digital capabilities.',
    cta: { label: 'Explore capabilities', to: '/#capabilities' },
    tab: 'Digital Transformation',
  },
  {
    kicker: 'Product & cloud engineering',
    title: ['Modernize, optimize', 'and scale with confidence'],
    text: 'Product engineering, cloud operations, data engineering and enterprise integration — delivered through a proven global model.',
    cta: { label: 'Our capabilities', to: '/#capabilities' },
    tab: 'Engineering & Cloud',
  },
  {
    kicker: 'Talent solutions',
    title: ['We connect you', 'with top talent'],
    text: 'Contingent staffing, contract-to-hire and direct hire — flexible workforce models for enterprises and government agencies.',
    cta: { label: 'Talent solutions', to: '/#talent' },
    tab: 'Talent & Staffing',
  },
]

export const stats = [
  { value: 20, suffix: '+', label: 'Years of experience' },
  { value: 10, suffix: '+', label: 'Industries of expertise' },
  { value: 100, suffix: '+', label: 'Clients served' },
  { value: 25, suffix: '+', label: 'In-house projects' },
]

export const capabilities = [
  { icon: 'code', title: 'Product Engineering', text: 'End-to-end product design, development and modernization that helps you ship faster and scale reliably.' },
  { icon: 'cloud', title: 'Cloud Operations', text: 'Cloud-first architecture, migration and managed operations that reduce cost and complexity.' },
  { icon: 'data', title: 'Data Engineering', text: 'Modern data platforms and pipelines that turn information into confident decisions.' },
  { icon: 'link', title: 'Enterprise Integration', text: 'Connected core systems so data and processes flow cleanly across the enterprise.' },
  { icon: 'gov', title: 'Government Solutions', text: 'A preferred technology partner for State Government programs and public-sector agencies.' },
  { icon: 'people', title: 'ITSAC – Texas', text: 'IT staffing augmentation contracts that place vetted technology talent quickly.' },
]

// Sectors named on megansoft.com. Client to add the rest of their "10+ industries".
export const industries = ['Automotive OEM', 'State Government', 'Public Sector Agencies', 'Technology Providers', 'Global Enterprises']

export const talent = [
  { title: 'Contingent Staffing', tag: 'Flexible · On-demand', text: 'Skilled professionals for short-term or project-based needs — cost-efficient, agile and scalable, without long-term commitments.' },
  { title: 'Contract-to-Hire', tag: 'Evaluate · Then hire', text: 'Evaluate talent during a trial period before a permanent decision — reducing hiring risk and ensuring cultural fit.' },
  { title: 'Direct Hire', tag: 'Permanent · Long-term', text: 'A streamlined recruitment process that matches you with quality candidates aligned with your goals and culture.' },
]

export const vision = 'Empower businesses with advanced technology solutions that drive growth, enhance efficiency, and deliver lasting value.'
export const mission = 'To be a trusted partner for businesses delivering innovative technology solutions that drive transformation and create sustainable growth.'

export const milestones = [
  { year: 2005, title: 'Where it all began', text: 'Megan Soft is founded in Michigan with a clear vision: engineering excellence delivered through long-term client partnerships.' },
  { year: 2010, title: 'Going global', text: 'Established offshore capability for global recruitment — opening access to a deeper talent pool for clients.' },
  { year: 2015, title: 'Hyderabad goes live', text: 'Preferred vendor for Auto OEM, State Government and other technology clients. The first Hyderabad office, established in 2014, became fully operational in 2015.' },
  { year: 2020, title: 'Accelerated growth', text: '50% growth in employees over a two-year period as clients trusted us with larger, mission-critical programs.' },
  { year: 2024, title: 'Expanding the network', text: 'Established development centers in Chennai, a second office in Hyderabad, and Dubai.' },
]

export const process = [
  { title: 'Discovery', text: 'Deeply understand the client’s business, goals and pain points to craft a tailored solution.' },
  { title: 'Co-Creation', text: 'Collaborate closely with the client to design and implement the optimal solution.' },
  { title: 'Execution', text: 'Leverage our global delivery capabilities to ensure seamless and successful implementation.' },
]

export const values = [
  { icon: 'star', title: 'Engineering Excellence', text: 'Architecture-first solutions built to perform and last.' },
  { icon: 'globe', title: 'Global Delivery', text: 'Onshore insight with offshore scale across continents.' },
  { icon: 'shield', title: 'Trusted Partnership', text: 'High retention and long-term client relationships.' },
  { icon: 'chart', title: 'Measurable Outcomes', text: 'Every engagement tied to business results.' },
]

// Offices, headings and addresses exactly as shown on megansoft.com/contact (checked 2026-12-21).
export const offices = [
  { key: 'mi', city: 'Michigan (H.O)', label: 'United States', tz: 'America/Detroit', hq: true,
    address: '17177 N. Laurel Park Drive, STE 337, Livonia, Michigan 48152',
    phone: '+1 (248) 230 9655', phoneHref: 'tel:+12482309655' },
  { key: 'hy1', city: 'Hyderabad', label: 'India', tz: 'Asia/Kolkata',
    address: '1-81617/3, Flat No 302, R&V Vimala Nilayam, 3rd Floor, Prakash Nagar, Begumpet, Hyderabad – 16',
    phone: '+91 988858 76768', phoneHref: 'tel:+9198885876768' },
  { key: 'hy2', city: 'Hyderabad', label: 'India', tz: 'Asia/Kolkata',
    address: 'Elemental #337, 4rth Floor, Gachibowli, Financial District, Hyderabad, India 500032',
    phone: '(+91) 949124449', phoneHref: 'tel:+91949124449' },
  { key: 'ch', city: 'Chennai', label: 'India', tz: 'Asia/Kolkata',
    address: 'Alpha Block, 4rth Floor, Alpha City IT Park Building Campus, Door No 25, Old Mahabalipuram Road, Navalur, Chengalapattu District, Chennai – 6000130.',
    phone: '+91 73056 14132', phoneHref: 'tel:+917305614132' },
]

export const topics = ['Product Engineering', 'Cloud', 'Data Engineering', 'Enterprise Integration', 'Staffing', 'Government / ITSAC']
export const timelines = ['As soon as possible', '1–3 months', '3–6 months', 'Just exploring']
