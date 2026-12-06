export interface CityLandingConfig {
  pageTitle: string
  heroTitle: string
  heroSubtitle: string
  heroNote?: string
  heroCta: string
  introTitle: string
  introParagraphs: string[]
  introBullets?: string[]
  introOutro?: string
  introCta?: string
  failTitle?: string
  failSubtitle?: string
  failItems?: string[]
  failFact?: string
  challengesTitle: string
  challenges: Array<{ title: string; description: string }>
  includedTitle: string
  included: Array<{ title: string; description: string }>
  industriesTitle: string
  industriesSubtitle?: string
  industries: Array<{ title: string; description: string }>
  processSubtitle?: string
  process: Array<{ title: string; description: string }>
  processCta?: string
  storiesTitle?: string
  stories: Array<{ location: string; niche: string; result: string }>
  faqs: Array<{ q: string; a: string }>
  closingTitle: string
  closingParagraphs: string[]
  closingCta: string
  blogLink?: { label: string; to: string }
}

export const chicagoConfig: CityLandingConfig = {
  pageTitle: 'Web Design Chicago | Custom WordPress & SMB Websites | RP Web Expert',
  heroTitle: 'Web Design Chicago – Strategist Services for Small Businesses',
  heroSubtitle:
    'Looking for web design in Chicago that does more than look pretty? As a strategist, I design websites for small businesses across Chicago that are SEO-friendly, mobile-first, and built to convert visitors into paying clients.',
  heroNote: 'Unlike one-off freelance projects, I provide a framework that connects design, SEO, and conversions—so your site grows with you.',
  heroCta: 'Book Your Free Web Design Audit',
  introTitle: 'Why Choose Web Design in Chicago',
  introParagraphs: [
    'Chicago has no shortage of designers. But most small businesses in areas like River North, Wicker Park, Logan Square, and West Loop struggle with the same issues:'
  ],
  introBullets: [
    'Outdated sites that look unprofessional',
    'Mobile layouts that break',
    'No SEO structure for visibility',
    'Missing CTAs, so visitors don’t convert'
  ],
  introOutro: 'As a Chicago web design strategist, I focus on building websites that perform in search, convert users, and fit your market.',
  challengesTitle: 'Challenges SMBs Face',
  challenges: [
    { title: 'Low Traffic', description: 'A generic website won’t rank without SEO built in.' },
    { title: 'Template Fatigue', description: '“Affordable web design Chicago” often means cookie-cutter sites.' },
    { title: 'Low Conversions', description: 'CRO-focused design (forms, buttons, funnels).' },
    {
      title: 'Freelance vs Agency Confusion',
      description:
        'Freelancers may be cheaper but lack frameworks; agencies can be expensive and rigid. My strategist model combines flexibility + authority.'
    }
  ],
  includedTitle: 'My Chicago Web Design Services',
  included: [
    { title: 'Custom Web Design Chicago', description: 'Unique, brand-aligned layouts—no generic templates.' },
    { title: 'Responsive Web Design Chicago', description: 'Mobile-first builds tested across devices and browsers.' },
    { title: 'WordPress Web Design Chicago', description: 'From coaching websites to e-commerce, fully SEO-optimized.' },
    { title: 'SEO-Friendly Web Design Chicago', description: 'Schema, Core Web Vitals, internal linking baked into the design.' }
  ],
  industriesTitle: 'Niches I Serve in Chicago',
  industriesSubtitle:
    'Not every Chicago business needs the same kind of website. Over 15+ years, I’ve seen what works across industries—and I bring those insights into every project.',
  industries: [
    {
      title: 'Coaches & Consultants',
      description:
        'Chicago’s growing coaching community (business coaches in River North, wellness coaches in Lakeview) need personal-brand websites that generate discovery calls and leads.'
    },
    {
      title: 'Healthcare & Clinics',
      description:
        'From dental practices in Wicker Park to small therapy clinics downtown, healthcare providers need HIPAA-conscious, SEO-optimized websites that attract patients locally.'
    },
    {
      title: 'Legal & Professional Services',
      description:
        'Law firms near the Loop and CPAs across Chicago need credibility-first sites with clear practice areas and booking flows.'
    },
    {
      title: 'Home Services & Contractors',
      description:
        'Roofing companies, real estate brokers, and construction businesses in the suburbs (Naperville, Schaumburg) rely on responsive sites that capture “near me” searches.'
    },
    {
      title: 'E-Commerce & Startups',
      description:
        'Startups in Fulton Market and West Loop thrive on modern Shopify and WordPress stores with integrated analytics, funnels, and conversion tracking.'
    }
  ],
  processSubtitle: 'A proven 4-step framework that turns websites into lead-generating machines',
  process: [
    { title: 'Discovery', description: 'We define your goals, target clients, and competitors.' },
    { title: 'Design & Prototype', description: 'Wireframes + visual mockups before full build.' },
    { title: 'Development', description: 'Build on WordPress, Shopify, or Webflow. Optimized for SEO + speed.' },
    { title: 'Launch & Support', description: 'Deploy, test, and provide training or ongoing maintenance.' }
  ],
  processCta: 'Book a Free Chicago Web Design Consultation',
  storiesTitle: 'Case Insights & Proof',
  stories: [
    { location: 'NYC', niche: 'Business Coach Website', result: 'Redesigned site increased consult bookings by 40% in 90 days.' },
    { location: 'UK', niche: 'Dental Clinic Website', result: 'Migrated to WordPress, added schema → +150% patient inquiries.' },
    { location: 'USA', niche: 'Home Services Website', result: 'Faster load time cut bounce rate by half.' }
  ],
  faqs: [
    {
      q: 'Q. How much does web design cost in Chicago?',
      a: 'Most projects range from $1,500–$5,000. Final pricing depends on features, platforms, and integrations. I also provide phased builds for startups.'
    },
    {
      q: 'Q. Is freelance or agency web design better in Chicago?',
      a: 'Neither by default. Freelancers can be flexible but may lack frameworks; agencies are structured but costly. My strategist approach combines both: flexibility + long-term strategy.'
    },
    {
      q: 'Q. Do you build WordPress websites for Chicago businesses?',
      a: 'Yes. WordPress is my go-to for most SMBs, but I also work with Shopify and Webflow depending on needs.'
    },
    {
      q: 'Q. Can you redesign my old site?',
      a: 'Yes. We often migrate outdated sites to WordPress or Shopify for better SEO and conversions.'
    },
    {
      q: 'Q. How long does a Chicago website project take?',
      a: '3–6 weeks. Timelines vary by scope; small business sites can go live faster, while advanced e-commerce needs more time.'
    }
  ],
  closingTitle: 'Ready to Turn Your Chicago Website into a Lead Machine?',
  closingParagraphs: ['Book your free web design audit and see how a strategist can grow your business in Chicago.'],
  closingCta: 'Book My Free Audit',
  blogLink: {
    label: 'Read: Freelance Web Design Chicago vs Agency',
    to: '/freelance-web-design-chicago-vs-agency'
  }
}

export const losAngelesConfig: CityLandingConfig = {
  pageTitle: 'Freelance Web Design Los Angeles | Hire Web Designer in LA | RP Web Expert',
  heroTitle: 'Freelance Web Design Los Angeles – Websites That Rank & Convert',
  heroSubtitle:
    'Affordable like a freelancer. Strategic like an agency. Helping LA businesses grow online with fast, SEO-ready websites.',
  heroCta: 'Book a Strategy Call',
  introTitle: 'Why LA Businesses Need More Than Just Web Design',
  introParagraphs: [
    'Los Angeles is one of the most competitive markets in the U.S. From Hollywood production houses and creative agencies to healthcare clinics and real estate firms, every business needs a website that stands out.',
    'The problem? Many LA businesses hire freelancers who only focus on looks—or agencies that charge high retainers without personalization. The result: websites that look nice but don’t rank or convert.',
    'I started as a freelance web designer in Los Angeles and over 14+ years evolved into a web strategist. My approach balances creativity with SEO, ensuring your site is not just live, but discoverable, fast, and profitable.'
  ],
  introCta: 'Get Your Free LA Website Audit Today',
  failTitle: 'Why LA Websites Fail',
  failItems: [
    'Slow loading speed → poor Core Web Vitals → high bounce rate',
    'No SEO strategy → invisible in Google & AI answers',
    'Too much “design fluff” → weak CTAs, low conversions',
    'Agencies overcharging → $5K–$10K+ with no clear ROI',
    'No local focus → ignoring LA neighborhoods & industries'
  ],
  failFact: 'Fact: 57% of users won’t recommend a business with a poorly designed mobile site (Google).',
  challengesTitle: 'Challenges I Solve',
  challenges: [
    {
      title: 'Creative-First, SEO-Later Problem',
      description:
        'Example: A Hollywood media firm had a flashy site but no traffic. After redesigning with SEO + schema, they ranked in the top 10 for “LA creative agency web design.”'
    },
    {
      title: 'Healthcare & Clinic Visibility',
      description:
        'A Beverly Hills dental clinic struggled with patient leads. After local schema + optimized CTAs, leads doubled.'
    },
    {
      title: 'Ecommerce Speed Issues',
      description:
        'An LA fashion brand improved conversions 2.5× after I fixed load times and added structured product schema.'
    },
    {
      title: 'Agency Cost Overruns',
      description:
        'Multiple SMBs left big LA agencies due to cost. As a strategist, I delivered equal/better results at 50% lower pricing.'
    }
  ],
  includedTitle: 'What’s Included in Los Angeles Web Design Services',
  included: [
    { title: 'Custom WordPress & Shopify Builds', description: 'Tailored websites that are mobile-first, SEO-ready, and designed to convert.' },
    {
      title: 'Local & Creative SEO Setup',
      description: 'Schema markup, Google Business Profile, and content optimized for LA neighborhoods (Hollywood, Santa Monica, Beverly Hills).'
    },
    { title: 'Content & Blog Strategy', description: 'Framework for long-tail blog posts + landing pages that rank in Google Discover.' },
    { title: 'Speed & Security Optimization', description: 'Core Web Vitals compliance, SSL setup, caching/CDN, malware cleanup.' },
    { title: 'Conversion Tracking', description: 'GA4, Search Console, and heatmaps integrated to track leads, calls, and sales.' }
  ],
  industriesTitle: 'Industries I Serve in Los Angeles',
  industries: [
    { title: 'Film, Media & Creative Agencies', description: 'Showcase portfolios with SEO-driven design' },
    { title: 'Healthcare & Dental Clinics', description: 'Local SEO + HIPAA-ready websites' },
    { title: 'Real Estate Brokers & Builders', description: 'IDX integration + lead capture design' },
    { title: 'Startups & SMBs', description: 'Affordable websites with scalability' }
  ],
  process: [
    { title: 'Free Audit', description: 'Analyze speed, SEO gaps, UX issues' },
    { title: 'Blueprint', description: 'Keyword + design + funnel planning' },
    { title: 'Build/Redesign', description: 'Fast, SEO-ready site' },
    { title: 'Optimize & Support', description: 'Continuous SEO + updates' }
  ],
  stories: [
    { location: 'LA', niche: 'Creative agency site', result: '+220% organic traffic in 3 months after redesign.' },
    { location: 'CA', niche: 'Dental site', result: 'Leads doubled with schema + CTA optimization.' },
    { location: 'NYC', niche: 'Ecommerce brand', result: 'Checkout optimization boosted revenue 2.5×.' }
  ],
  faqs: [
    {
      q: 'Q: How much does freelance web design cost in Los Angeles?',
      a: 'Freelancers charge $1.5K–$3K. Agencies in LA often charge $5K–$10K+. Strategist-led freelancers provide SEO + design at fair pricing.'
    },
    {
      q: 'Q: Do you design only WordPress websites?',
      a: 'No. I build in WordPress and Shopify depending on business needs.'
    },
    {
      q: 'Q: Can you help my LA website rank in Google?',
      a: 'Yes. I integrate SEO, schema, and local optimization so your site ranks for “Los Angeles web design” and related queries.'
    },
    {
      q: 'Q: Why choose you over an agency?',
      a: 'I combine affordability with strategy. You get direct attention, SEO depth, and long-term support without agency overhead.'
    }
  ],
  closingTitle: 'Ready to Grow Your Los Angeles Business Online',
  closingParagraphs: [
    'Your website isn’t just digital real estate—it’s your growth engine. Los Angeles businesses don’t need another basic freelancer or overpriced agency. You need a strategist-led partner who designs, optimizes, and supports your long-term goals.'
  ],
  closingCta: 'Get Free Website Audit',
  blogLink: {
    label: 'Read: Expert Website Design in Los Angeles',
    to: '/expert-website-design-los-angeles'
  }
}

export const wpNewYorkConfig: CityLandingConfig = {
  pageTitle: 'Freelance WordPress Developer in New York | Hire WordPress Expert | RP Web Expert',
  heroTitle: 'Freelance WordPress Developer New York – Build, Fix & Scale',
  heroSubtitle:
    'Fast, secure, SEO-ready WordPress websites for New York businesses. Affordable like a freelancer, strategic like an agency.',
  heroCta: 'Get Free WordPress Audit',
  introTitle: 'Why Your NYC WordPress Site Needs More Than a Quick Fix',
  introParagraphs: [
    'WordPress powers over 40% of the internet, but in New York City, competition is fierce. Many businesses hire low-cost freelancers or agencies that deliver generic websites—but those sites often fail on speed, security, or SEO.',
    'I started as a freelance WordPress developer in NYC and, over 15+ years, evolved into a WordPress strategist. That means I don’t just fix broken sites or install themes—I design long-term solutions that rank in Google, appear in AI answers, and convert visitors into leads.'
  ],
  introCta: 'Book Your Free Strategy Call',
  failTitle: 'Why NYC Businesses Struggle With WordPress',
  failItems: [
    'Broken plugins and theme conflicts cause downtime',
    'Security gaps make sites vulnerable to hacks',
    'Slow loading speeds → poor Core Web Vitals → lost leads',
    'No SEO setup → site looks fine but doesn’t rank',
    'Freelancers disappear after launch → no long-term support'
  ],
  failFact: 'Fact: More than 50% of mobile users abandon a site if it takes more than 3 seconds to load (Google).',
  challengesTitle: 'Challenges I Solve',
  challenges: [
    {
      title: 'Emergency Fixes',
      description: 'Example: A Brooklyn salon’s booking site crashed during peak season. I fixed plugin conflicts and restored functionality within 24 hours.'
    },
    {
      title: 'Custom Theme Development',
      description: 'Manhattan startups often need unique branding. I build custom WordPress themes that reflect your business and are SEO-ready.'
    },
    {
      title: 'WooCommerce Optimization',
      description: 'A Queens ecommerce store doubled sales after I streamlined checkout, improved speed, and added schema.'
    },
    {
      title: 'Security & Speed',
      description: 'From SSL to malware cleanup, I keep NYC WordPress sites safe and fast.'
    },
    {
      title: 'Long-Term Growth',
      description: 'I set up blogs, local SEO, and analytics so your site keeps ranking after launch.'
    }
  ],
  includedTitle: 'What’s Included in WordPress Developer Services (NYC)',
  included: [
    { title: 'Full Website Builds', description: 'Custom WordPress websites designed with SEO and conversions in mind, not cookie-cutter templates.' },
    {
      title: 'Local SEO Setup',
      description: 'Schema markup, Google Business Profile, and citations so your WordPress site ranks in “WordPress developer NYC” and “near me” searches.'
    },
    { title: 'WooCommerce Stores', description: 'Ecommerce development, payment integrations, and product schema for better visibility.' },
    { title: 'Maintenance & Security', description: 'Regular backups, malware scans, and performance updates to keep your site reliable.' },
    { title: 'Conversion Tracking', description: 'GA4, Search Console, and heatmaps to track leads, calls, and sales from your WordPress site.' }
  ],
  industriesTitle: 'Industries I Serve in New York',
  industries: [
    { title: 'Startups & SMBs', description: 'Need affordable but scalable websites' },
    { title: 'Real Estate Brokers', description: 'IDX-ready WordPress sites for listings' },
    { title: 'Coaches, Trainers & Consultants', description: 'SEO + schema for patient discovery' },
    { title: 'Local Clinics & Dentists', description: 'Personal brand websites with lead funnels' }
  ],
  process: [
    { title: 'Free WordPress Audit', description: 'Review site speed, plugins, and SEO gaps' },
    { title: 'Fix or Build', description: 'Resolve urgent issues or create custom builds' },
    { title: 'Optimize', description: 'Improve Core Web Vitals, add schema, strengthen local SEO' },
    { title: 'Launch & Support', description: 'Ongoing maintenance, security, and reporting' }
  ],
  stories: [
    { location: 'Chicago', niche: 'Ecom Store', result: 'An ecommerce store improved load time from 8s → 2s → conversions doubled.' },
    { location: 'California', niche: 'Consultant Business', result: 'A consultant site hit the NYC Map Pack after local schema + SEO updates.' },
    { location: 'Global', niche: 'Startup', result: 'A startup reduced support costs by $3K/month after moving to WordPress with proper maintenance.' }
  ],
  faqs: [
    { q: 'Q: Do you handle urgent WordPress issues?', a: 'Yes. I fix site crashes, plugin conflicts, and errors within 24–48 hours.' },
    { q: 'Q: Can you make my WordPress site SEO-ready?', a: 'Yes. I set up schema, optimize speed, and add local SEO so your site ranks in NYC searches.' },
    { q: 'Q: Do you only work with WordPress?', a: 'WordPress is my specialty, but I also support Shopify and Wix if needed.' },
    { q: 'Q: How much does freelance WordPress development cost in NYC?', a: 'Typical freelance projects cost $1,000–$3,000. I offer strategist-level planning at freelancer rates.' }
  ],
  closingTitle: 'Ready to Grow Your NYC Business Online?',
  closingParagraphs: [
    'Work with a WordPress developer who understands New York’s competitive market—and builds websites that rank, convert, and scale.',
    'Don’t settle for one-time fixes or overpriced agency retainers. I combine the flexibility of a freelancer with the strategy of a consultant. From emergency support to full-scale builds, your WordPress site will be secure, SEO-ready, and built for growth.'
  ],
  closingCta: 'Book My Free WordPress Audit',
  blogLink: {
    label: 'Read: How to Find the Best Freelance Web Developers in New York',
    to: '/how-to-find-the-best-freelance-web-developers-in-new-york-for-your-project'
  }
}

export const webDesignNycConfig: CityLandingConfig = {
  pageTitle: 'Freelance Web Design New York City | Website Strategist NYC | RP Web Expert',
  heroTitle: 'Freelance Web Design New York City – Strategy That Converts',
  heroSubtitle:
    'Affordable websites designed to rank, convert, and grow. The flexibility of a freelancer, the strategy of an agency.',
  heroCta: 'Get Free NYC Website Audit',
  introTitle: 'Why Businesses in New York Need More Than Just Web Design',
  introParagraphs: [
    'New York City is crowded with options—freelancers promising fast delivery, agencies charging thousands per month, and DIY tools that leave you invisible in Google. The result? Too many NYC businesses launch websites that look good but fail to attract traffic or convert leads.',
    'That’s where I step in. I started as a freelance web designer in NYC, and over 14+ years I’ve evolved into a website strategist. I don’t just build websites; I design growth systems. Every project combines design, SEO, and conversion frameworks—so your site works in Google, AI Overviews, and local “near me” searches.',
    'Whether you’re a lawyer in Manhattan, a clinic in Queens, or a coach in Brooklyn, I help you stand out online with a website that delivers results.'
  ],
  introCta: 'Book Your Free Strategy Call',
  failTitle: 'Why Your NYC Website Isn’t Working',
  failSubtitle: 'Many business owners come to me after investing in websites that don’t perform. Here are the most common problems I see in New York:',
  failItems: [
    'No SEO framework: Sites built without keyword targeting or schema are invisible in Google.',
    'Slow performance: Poor hosting, heavy themes, and no optimization cause high bounce rates.',
    'Design without conversions: Pretty visuals but no clear calls-to-action = lost leads.',
    'Overpriced retainers: Agencies lock you into contracts that don’t deliver proportional value.',
    'No local optimization: Without borough-specific keywords and Google Business Profile setup, you’re missing NYC traffic.'
  ],
  failFact: 'Fact: More than 50% of searches in NYC are “near me” queries. If your site isn’t optimized for local SEO, you’re losing qualified leads daily.',
  challengesTitle: 'Challenges I Solve',
  challenges: [
    {
      title: 'Low Visibility in Google',
      description: 'A Manhattan law firm wasn’t ranking for “immigration lawyer NYC.” After optimizing their website with local SEO, they entered the Google Map Pack in 45 days.'
    },
    {
      title: 'Poor Conversion Rates',
      description: 'A Queens dentist had decent traffic but almost no leads. By restructuring their contact forms, adding clear CTAs, and redesigning the service page, conversions doubled.'
    },
    {
      title: 'Technical & UX Gaps',
      description: 'From broken plugins to confusing navigation, I fix technical issues and create simple, user-friendly designs that improve retention.'
    },
    {
      title: 'No Long-Term Strategy',
      description: 'Freelancers deliver a site and disappear. I stay with you—building blogs, updating SEO, and tracking results.'
    }
  ],
  includedTitle: 'What’s Included in Web Design Services NYC',
  included: [
    {
      title: 'Custom WordPress & Shopify Websites',
      description: 'Your site should reflect your business—not a generic template. I design custom WordPress and Shopify websites that are mobile-first, SEO-structured, and optimized for conversions from the start.'
    },
    {
      title: 'Local SEO Optimization',
      description: 'Ranking in NYC requires more than just keywords. I optimize your Google Business Profile, add structured schema, and build citations for Manhattan, Brooklyn, Queens, and the Bronx—so you show up when people search “web designer near me NYC.”'
    },
    {
      title: 'Content & Blog Integration',
      description: 'Websites without content rarely rank. I set up a blog system that covers NYC-specific keywords, FAQ-style posts, and industry insights—helping your site get featured in Google Discover and AI answers.'
    },
    {
      title: 'Website Security & Speed Optimization',
      description: 'A slow or insecure site costs you visitors and trust. I ensure your website passes Core Web Vitals, has SSL protection, daily backups, and strong defenses against hacks or downtime.'
    },
    {
      title: 'Conversion Tracking & Reporting',
      description: 'Without data, you can’t grow. I integrate GA4, Google Search Console, and heatmaps so you can see where visitors come from, what they click, and how to improve results.'
    }
  ],
  industriesTitle: 'Industries I Serve in New York',
  industries: [
    { title: 'Law Firms & Consultants', description: 'Competing in Manhattan requires authority. I structure websites with professional content, schema, and clear lead funnels that attract qualified clients.' },
    { title: 'Healthcare & Dental Clinics', description: 'Local patients search “dentist in Queens” or “clinic near me.” I optimize websites with local SEO so you appear in Google Maps and build trust with HIPAA-ready designs.' },
    { title: 'Coaches, Trainers & Consultants', description: 'Personal brands in NYC need more than a portfolio—they need lead-generating websites. I design simple yet powerful websites that capture inquiries.' },
    { title: 'Real Estate & Contractors', description: 'In New York’s competitive property market, online visibility is critical. I build websites with IDX integration, local keyword targeting, and CTA-focused layouts for lead generation.' }
  ],
  process: [
    { title: 'Free Audit & Strategy Call', description: 'We discuss your goals and review your current website.' },
    { title: 'Blueprint & Wireframe', description: 'I create a roadmap that includes keywords, design mockups, and technical requirements.' },
    { title: 'Design & Development', description: 'Your website is built with SEO, speed, and conversion in mind.' },
    { title: 'Launch & Support', description: 'Post-launch, I provide ongoing updates, SEO optimization, and performance reports.' }
  ],
  stories: [
    { location: 'Chicago', niche: 'Dental Clinic', result: '+180% patient inquiries within 3 months of redesign.' },
    { location: 'California', niche: 'Coaching Business', result: 'Doubled conversions by restructuring service pages + CTAs.' },
    { location: 'Global', niche: 'SaaS Startup', result: 'Saved $5,000/month by replacing agency retainers with a strategist-led site plan.' }
  ],
  faqs: [
    {
      q: 'Q: Is freelance web design cheaper than agencies in NYC?',
      a: 'Yes. Freelancers typically charge 30–50% less. My services combine the affordability of a freelancer with the long-term planning of a strategist.'
    },
    {
      q: 'Q: Can freelance websites really rank in Google?',
      a: 'Absolutely. With schema, local SEO, and content strategy, many freelance-built websites rank in Google’s AI Overviews, featured snippets, and Map Pack results.'
    },
    {
      q: 'Q: Do you also provide SEO, or just design?',
      a: 'Both. Every site I build is optimized for search, speed, and conversions. You don’t need separate vendors for SEO and web design.'
    },
    {
      q: 'Q: What makes your approach different from other NYC freelancers?',
      a: 'I don’t just deliver a finished site. I deliver a growth framework—combining design, SEO, and conversion strategy to help your business grow beyond launch.'
    }
  ],
  closingTitle: 'Ready to Grow Your NYC Business Online?',
  closingParagraphs: [
    'Get a website that ranks, converts, and builds trust in New York’s competitive market.',
    'Most websites in NYC fail because they’re either built without SEO or overloaded with agency overhead. I combine the creativity of a freelancer with the strategy of a consultant—so your site is affordable, optimized, and built to generate leads.'
  ],
  closingCta: 'Book Your Free Website Audit Today',
  blogLink: {
    label: 'Read: New York Web Strategy & SEO Partner Guide',
    to: '/new-york-web-strategy-seo-partner'
  }
}
