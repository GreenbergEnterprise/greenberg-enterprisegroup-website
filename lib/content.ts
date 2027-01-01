/**
 * Central site content.
 *
 * Every piece of copy on the page lives here so it is easy to edit in one
 * place. This module can be replaced by (or backed by) a database fetch that
 * returns the same `SiteContent` shape — the
 * page components consume the typed object and do not care where it comes from.

 */

export interface NavLink {
  label: string;
  href: string;
}

export interface SnapshotStat {
  value: string;
  label: string;
}

export interface BrandLink {
  label: string;
  href: string;
}

export interface Company {
  index: string;
  monogram: string;
  kicker: string;
  name: string;
  meta: string[];
  description: string;
  /** Rendered as the direct call-to-action link on the row (e.g. "Visit company"). */
  visit?: { label: string; href: string; ariaLabel?: string };
  /** Rendered inside the company body when a company operates multiple brands. */
  brands?: BrandLink[];
  /** Rendered as the right-hand status label when there is no visit link. */
  stage?: string;
}

export interface Principle {
  num: string;
  title: string;
  body: string;
}

export interface Exit {
  id: string;
  category: string;
  name: string;
  note: string;
  status: string;
}

export interface SiteContent {
  brand: {
    name: string;
    legalName: string;
    tagline: string;
    email: string;
  };
  nav: NavLink[];
  hero: {
    eyebrow: string;
    headline: string;
    lede: string;
    ctaLabel: string;
    ctaHref: string;
    imageAlt: string;
    snapshotTitle: string;
    snapshot: SnapshotStat[];
  };
  intro: {
    num: string;
    label: string;
    eyebrow: string;
    headingLines: string[];
    paragraphs: string[];
  };
  portfolio: {
    num: string;
    label: string;
    heading: string;
    companies: Company[];
  };
  approach: {
    num: string;
    label: string;
    eyebrow: string;
    heading: string;
    principles: Principle[];
  };
  history: {
    num: string;
    label: string;
    heading: string;
    exits: Exit[];
  };
  contact: {
    eyebrow: string;
    headingLines: string[];
    ctaLabel: string;
    email: string;
  };
  footer: {
    links: NavLink[];
    copyrightYear: number;
  };
}

const EMAIL = "hello@greenbergenterprisegroup.com";

export const content: SiteContent = {
  brand: {
    name: "Greenberg Enterprise Group",
    legalName: "Greenberg Enterprise Group, LLC",
    tagline: "We build and grow businesses.",
    email: EMAIL,
  },

  nav: [
    { label: "About", href: "#about" },
    { label: "Portfolio", href: "#portfolio" },
    { label: "Approach", href: "#approach" },
  ],

  hero: {
    eyebrow: "Operator-led holding company",
    headline: "We build and grow businesses.",
    lede: "Greenberg Enterprise Group brings together Brian Greenberg’s work in insurance, software, financial services, marketing and e-commerce.",
    ctaLabel: "Explore Our Portfolio",
    ctaHref: "#portfolio",
    imageAlt: "Monumental limestone architecture in warm sunlight",
    snapshotTitle: "Portfolio snapshot",
    snapshot: [
      { value: "06", label: "Portfolio businesses" },
      { value: "03", label: "Business sales" },
      { value: "20+", label: "Years of experience" },
    ],
  },

  intro: {
    num: "01",
    label: "Who we are",
    eyebrow: "Our founder",
    headingLines: ["From insurance agent", "to software founder."],
    paragraphs: [
      "Brian Greenberg founded True Blue Life Insurance in 2005. Helping customers compare policies exposed a gap. A quick quote meant little if the customer couldn’t qualify for the coverage.",
      "That experience led to Quoteplicity, where agents can compare rates and check carrier guidelines in one place. Across the portfolio, we use the same approach. We start with the work people do every day and build tools to make it easier.",
    ],
  },

  portfolio: {
    num: "02",
    label: "Current portfolio",
    heading: "Our businesses and brands.",
    companies: [
      {
        index: "01",
        monogram: "Q",
        kicker: "Insurance Technology",
        name: "Quoteplicity",
        meta: ["Operating", "Portfolio company"],
        description:
          "Life insurance agents use Quoteplicity to compare quotes from over 50 carriers, check underwriting guidelines and follow up with clients. Software teams can connect through its API.",
        visit: {
          label: "Visit company",
          href: "https://quoteplicity.com",
          ariaLabel: "Visit Quoteplicity",
        },
      },
      {
        index: "02",
        monogram: "I",
        kicker: "Insurance Distribution",
        name: "Insurancy",
        meta: ["Operating", "Portfolio company"],
        description:
          "An independent life insurance agency where shoppers compare quotes online and connect with an agent to complete an application.",
        visit: {
          label: "Visit company",
          href: "https://insurancy.com",
          ariaLabel: "Visit Insurancy",
        },
      },
      {
        index: "03",
        monogram: "S",
        kicker: "Financial Services",
        name: "Six Oaks Advisory Partners",
        meta: ["Wealth management", "Introductions"],
        description:
          "Six Oaks introduces families and business owners to wealth management professionals. The firm may receive compensation for introductions.",
        visit: { label: "Visit Six Oaks", href: "https://sixoaksadvisorypartners.com" },
      },
      {
        index: "04",
        monogram: "R",
        kicker: "Marketing Services",
        name: "Rocket Llama",
        meta: ["Home services", "Marketing automation"],
        description:
          "Rocket Llama helps home service businesses attract customers and turn new inquiries into appointments with digital marketing, AI phone receptionists and automated follow-up.",
        visit: { label: "Visit Rocket Llama", href: "https://rocketllamalabs.com" },
      },
      {
        index: "05",
        monogram: "T",
        kicker: "Life Insurance",
        name: "True Blue Life Insurance",
        meta: ["Founded in 2005", "Operating brand"],
        description:
          "Brian built True Blue into a nationwide online life insurance agency. He continues to own and operate True Blue after selling Insurist.com in December 2024.",
        stage: "Founder-led",
      },
      {
        index: "06",
        monogram: "W",
        kicker: "Commercial Supply & E-Commerce",
        name: "Wholesale Warehouse Supply",
        meta: ["Operating", "Affiliated operating company"],
        description:
          "This family business supplies workplaces with janitorial products, office essentials and touch-free restroom equipment through two online stores.",
        brands: [
          { label: "Wholesale Janitorial Supply", href: "https://wholesalejanitorialsupply.com" },
          { label: "TouchFree Concepts", href: "https://touchfreeconcepts.com" },
        ],
        stage: "Two operating brands",
      },
    ],
  },

  approach: {
    num: "03",
    label: "Our approach",
    eyebrow: "How we create value",
    heading: "How we work with each business.",
    principles: [
      {
        num: "01",
        title: "Build with purpose",
        body: "We ask customers where they get stuck, whether they’re comparing insurance or ordering supplies.",
      },
      {
        num: "02",
        title: "Operate actively",
        body: "We work with the people who handle calls, process orders and help customers decide.",
      },
      {
        num: "03",
        title: "Use technology wisely",
        body: "We automate repeat tasks such as sending reminders and updating inventory so people have more time for customers.",
      },
      {
        num: "04",
        title: "Think in decades",
        body: "We look at what brings customers back and use their feedback to guide the next product decision.",
      },
    ],
  },

  history: {
    num: "04",
    label: "Selected history",
    heading: "Businesses and brands sold.",
    exits: [
      {
        id: "exit-bjg-digital",
        category: "Digital services",
        name: "BJG Digital",
        note: "Digital marketing and automation for home service businesses.",
        status: "Sold Dec 2025",
      },
      {
        id: "exit-insurist-true-blue",
        category: "Digital insurance",
        name: "Insurist.com",
        note: "An online insurance comparison brand built within True Blue Life Insurance.",
        status: "Sold Dec 2024",
      },
      {
        id: "exit-seo-services-internet-marketing",
        category: "Digital marketing & SEO",
        name: "SEO Services Internet Marketing LLC",
        note: "Search engine optimization and digital marketing services.",
        status: "Sold 2012",
      },
    ],
  },

  contact: {
    eyebrow: "Let's build what lasts",
    headingLines: ["Have an opportunity", "worth exploring?"],
    ctaLabel: "Start a conversation",
    email: EMAIL,
  },

  footer: {
    links: [
      { label: "Brian Greenberg", href: "https://briangreenberg.com" },
      { label: "History", href: "#history" },
      { label: "About", href: "#about" },
      { label: "Portfolio", href: "#portfolio" },
      { label: "Approach", href: "#approach" },
    ],
    copyrightYear: 2027,
  },
};
