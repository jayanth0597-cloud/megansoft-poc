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
  { label: 'Capabilities', to: '/#capabilities', mega: true },
  { label: 'Industries', to: '/#industries' },
  { label: 'ITSAC – Texas', to: '/#government' },
  { label: 'Government', to: '/#government' },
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

// "/#capabilities:<key>" opens that item in the explorer. Service names come from the
// Product Engineering, Cloud, Government and ITSAC pages on megansoft.com (checked 2026-12-24).
// DRAFT: Data Engineering has no page there yet, so its tags need the client's confirmation.
export const capabilities = [
  { key: 'product', icon: 'code', title: 'Product Engineering', short: 'Design, build and modernize products',
    lead: 'From first idea to a product customers rely on.',
    text: 'End-to-end design, development, testing and evolution of digital products, with clean architecture, performance and security built in from day one.',
    tags: ['New Product Development', 'Product Modernization', 'MVP Development', 'UI/UX Engineering', 'Quality Engineering', 'DevOps', 'Mobile First'] },
  { key: 'cloud', icon: 'cloud', title: 'Cloud Capabilities', short: 'Migrate, automate and optimize',
    lead: 'Move to the cloud once, and move there well.',
    text: 'Strategy, migration and day-to-day operations on modern cloud platforms, with governance, security and cost control designed in.',
    tags: ['Cloud Strategy', 'Cloud Migration', 'Cloud-Native Development', 'Infrastructure as Code', 'Security & Compliance', 'FinOps', 'Disaster Recovery', 'Multi-Cloud & Hybrid'] },
  { key: 'data', icon: 'data', title: 'Data Engineering', short: 'Turn raw data into decisions',
    lead: 'Data your leaders can actually decide with.',
    text: 'Modern data platforms and pipelines that bring scattered information together and turn it into confident decisions.',
    tags: ['Data Platforms', 'Data Pipelines', 'Data Analytics'] },
  { key: 'integration', icon: 'link', title: 'Enterprise Integration', short: 'Connect core systems cleanly',
    lead: 'Every system speaking the same language.',
    text: 'Reusable APIs and interoperable systems, so data and processes flow cleanly across the whole enterprise.',
    tags: ['API-Led Connectivity', 'Interoperability', 'Enterprise Applications', 'System Integration'] },
  { key: 'government', icon: 'gov', title: 'Government Solutions', short: 'Modern IT for public missions',
    lead: 'Technology that public missions can depend on.',
    text: 'Secure, scalable IT solutions and pre-screened professionals that help agencies replace aging systems and close skills gaps.',
    tags: ['Legacy Modernization', 'Cloud Computing', 'Data Analytics', 'IT Infrastructure', 'Turnkey Project Teams'] },
  { key: 'itsac', icon: 'people', title: 'ITSAC – Texas', short: 'State contract DIR-CPO-5639',
    lead: 'A ready-made route to IT talent for Texas.',
    text: 'IT staff augmentation for eligible Texas public bodies through the Department of Information Resources, at set not-to-exceed labor rates.',
    tags: ['State Agencies', 'Cities & Counties', 'School Districts', 'Higher Education', 'Public Hospitals'] },
]

// What clients gain. Figures come from the Government page on megansoft.com.
export const gains = [
  { big: '1', unit: 'partner', title: 'One accountable team', text: 'Engineering, cloud, data, integration and talent under one roof, with no gaps between vendors.' },
  { big: '48–72', unit: 'hours', title: 'Teams that start fast', text: 'For urgent projects, turnkey teams can be deployed within days, already aligned on domain and compliance.' },
  { big: '2', unit: 'continents', title: 'Work that follows the sun', text: 'Delivery centers in the USA and India give cost balance and coverage across time zones.' },
]

// Industries and client names as published on megansoft.com/clientile (checked 2026-12-24).
export const industries = [
  { key: 'auto', icon: 'car', title: 'Automotive', head: 'Connected vehicles, connected factories', text: 'Software for automotive, manufacturing, logistics and IoT, built for the scale global OEMs work at.', clients: ['Ford', 'Hyundai', 'Volkswagen', 'Mercedes-Benz', 'Stellantis'] },
  { key: 'gov', icon: 'gov', title: 'Government', head: 'Mission-critical public systems', text: 'Modernization and staffing for agencies that need secure, dependable technology and proven people.', clients: ['Michigan', 'Texas', 'Iowa', 'Georgia', 'Idaho'] },
  { key: 'fin', icon: 'card', title: 'FinTech', head: 'Secure platforms for financial services', text: 'Secure, scalable platforms shaped around strict regulatory and operational demands.', clients: ['Chase', 'Fifth Third Bank', 'TD Ameritrade'] },
  { key: 'health', icon: 'health', title: 'Healthcare', head: 'Managed healthcare that runs smoothly', text: 'Systems for managed healthcare that streamline operations and protect sensitive information.', clients: ['Anthem', 'BlueCross BlueShield', 'Optum'] },
  { key: 'tel', icon: 'signal', title: 'Telecom', head: 'Always-on platforms for telecom', text: 'Cloud, data and integration work that keeps high-volume digital operations moving.', clients: ['Verizon', 'T-Mobile', 'Cisco'] },
  { key: 'retail', icon: 'cart', title: 'Retail & FMCG', head: 'Data-driven retail ecosystems', text: 'Connected, data-driven systems that improve customer experience and speed up decisions.', clients: ['Walmart'] },
]

// Listed under "Our Cloud Partners" on megansoft.com/cloud-capabilities.
export const platforms = ['Google Cloud', 'AWS', 'Microsoft Azure', 'HashiCorp', 'Docker', 'Kubernetes', 'Terraform']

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
