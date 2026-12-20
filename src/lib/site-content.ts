import type { Metadata } from "next";
import { z } from "zod";
import { prisma } from "@/lib/prisma";

export type CmsJson =
  | string
  | number
  | boolean
  | null
  | CmsJson[]
  | { [key: string]: CmsJson };

export type CmsLink = { label: string; href: string; visible?: boolean };
export type CmsSeo = {
  title: string;
  description: string;
  focusKeyword: string;
  secondaryKeywords: string[];
  canonicalUrl: string;
  robotsIndex: boolean;
  robotsFollow: boolean;
  ogTitle: string;
  ogDescription: string;
  ogImage: string;
  twitterCard: "summary" | "summary_large_image";
};
export type CmsArticle = {
  slug: string;
  title: string;
  category: string;
  excerpt: string;
  intro: string;
  imageUrl: string;
  imageAlt: string;
  seo: CmsSeo;
  sections: { heading: string; body: string }[];
};

function createSeo(title: string, description: string): CmsSeo {
  return {
    title,
    description,
    focusKeyword: "",
    secondaryKeywords: [],
    canonicalUrl: "",
    robotsIndex: true,
    robotsFollow: true,
    ogTitle: "",
    ogDescription: "",
    ogImage: "",
    twitterCard: "summary_large_image",
  };
}

export const CMS_DEFAULTS = {
  site: {
    navigation: [
      { label: "About", href: "/about", visible: true, primary: false },
      { label: "Services", href: "/#services", visible: true, primary: false },
      { label: "Why us", href: "/why-choose-us", visible: true, primary: false },
      { label: "Blog", href: "/blog", visible: true, primary: false },
      { label: "Book a call", href: "/contact", visible: true, primary: true },
    ],
    footer: {
      brand: "Zicky Media",
      description:
        "Digital marketing strategy and execution for brands ready to grow with clarity and confidence.",
      columns: [
        {
          title: "Explore",
          links: [
            { label: "About", href: "/about" },
            { label: "Why choose us", href: "/why-choose-us" },
            { label: "Blog", href: "/blog" },
          ],
          note: "",
        },
        {
          title: "Services",
          links: [
            { label: "Search marketing", href: "/#services" },
            { label: "Paid media", href: "/#services" },
            { label: "Content strategy", href: "/#services" },
            { label: "Social growth", href: "/#services" },
          ],
          note: "",
        },
        {
          title: "Contact",
          links: [{ label: "Start a project", href: "/contact" }],
          note: "Contact details configurable",
        },
      ],
      copyright: "© 2026 Zicky Media",
      legalLinks: ["Privacy", "Terms"],
    },
  },
  home: {
    seo: createSeo(
      "Digital Growth Agency",
      "Strategy, search, social and performance marketing built for measurable business growth.",
    ),
    hero: {
      eyebrow: "Digital growth agency",
      title: "Turn attention into",
      accent: "action.",
      copy: "We build connected search, social, content and paid campaigns that create measurable momentum for ambitious brands.",
      imageUrl: "",
      imageAlt: "",
      visualLabel: "Campaign growth",
      visualStat: "+148%",
      actions: [
        { label: "Start a project", href: "/contact", primary: true },
        { label: "Explore services", href: "/#services", primary: false },
      ],
    },
    services: {
      eyebrow: "What we do",
      title: "One team. Every growth channel.",
      copy: "Integrated strategy, creative and execution designed around real commercial outcomes.",
      cards: [
        {
          icon: "search",
          title: "Search Marketing",
          copy: "Technical SEO, content and local strategy that helps high-intent customers find you.",
        },
        {
          icon: "paid",
          title: "Paid Media",
          copy: "Full-funnel campaigns built to improve acquisition efficiency and scale what works.",
        },
        {
          icon: "content",
          title: "Brand & Content",
          copy: "Distinctive campaigns and useful content that earn trust across the buyer journey.",
        },
      ],
    },
    stats: [
      { value: "01", label: "Connected strategy" },
      { value: "360°", label: "Channel visibility" },
      { value: "Data", label: "Led decisions" },
      { value: "Growth", label: "Built to scale" },
    ],
    approach: {
      eyebrow: "Why Zicky",
      title: "Senior thinking without agency drag.",
      copy: "Clear priorities, fast feedback loops and a team that stays close to the numbers.",
      features: [
        {
          title: "Strategy tied to outcomes",
          copy: "No activity lists. Every initiative has a clear role in the growth plan.",
        },
        {
          title: "Transparent collaboration",
          copy: "Simple reporting, direct communication and no surprises.",
        },
        {
          title: "Focused expertise",
          copy: "Specialists brought in for the problem, not a one-size-fits-all package.",
        },
      ],
      panelTitle: "From fragmented to focused",
      panelCopy:
        "A single roadmap connecting customer insight, channel execution and commercial reporting.",
    },
    process: {
      eyebrow: "How we work",
      title: "A practical path to progress.",
      steps: [
        { title: "Diagnose", copy: "Find the constraints and strongest opportunities." },
        { title: "Prioritize", copy: "Build a focused roadmap around impact." },
        { title: "Execute", copy: "Launch coordinated work across channels." },
        { title: "Improve", copy: "Measure, learn and compound every win." },
      ],
    },
    testimonials: {
      eyebrow: "Client stories",
      title: "Trusted by ambitious teams.",
      copy: "A few words from the people we work alongside.",
      items: [
        {
          quote:
            "Zicky brought clarity to every marketing decision and helped us turn a disconnected strategy into focused, measurable growth.",
          name: "Aarav Mehta",
          role: "Marketing Director",
          company: "Growth-led brand",
          imageUrl: "",
          imageAlt: "",
        },
        {
          quote:
            "The team is thoughtful, responsive and commercially grounded. We always know what is working, why it matters and what comes next.",
          name: "Priya Kapoor",
          role: "Founder",
          company: "E-commerce business",
          imageUrl: "",
          imageAlt: "",
        },
        {
          quote:
            "Zicky connected our search, content and paid activity into one plan. The improvement in quality and consistency has been significant.",
          name: "Rahul Sharma",
          role: "Head of Growth",
          company: "Technology company",
          imageUrl: "",
          imageAlt: "",
        },
      ],
    },
    blogSection: {
      eyebrow: "Blog",
      title: "Latest from the blog.",
      copy: "Practical perspectives to help you make your next growth decision.",
      linkLabel: "View all blog posts",
      linkHref: "/blog",
    },
    cta: {
      eyebrow: "Ready when you are",
      title: "Make your next growth move count.",
      linkLabel: "Talk to our team",
      linkHref: "/contact",
    },
  },
  about: {
    seo: createSeo("About", "Learn about Zicky Media and the team approach behind our work."),
    hero: {
      eyebrow: "About Zicky",
      title: "Built for useful, accountable growth.",
      copy: "We connect marketing strategy to real business priorities, combining specialist thinking with hands-on delivery.",
    },
    approach: {
      title: "Our approach",
      copy: "Strong work begins with a shared definition of success. We establish the market context, identify constraints and turn insight into a focused plan.",
    },
    principlesTitle: "Our principles",
    principles: [
      "Clarity before complexity",
      "Evidence before opinion",
      "Partnership over process",
      "Learning over assumption",
    ],
  },
  why: {
    seo: createSeo("Why Choose Us", "Discover the advantages of working with Zicky Media."),
    hero: {
      eyebrow: "Why Zicky",
      title: "Less noise. More meaningful momentum.",
      copy: "A senior, connected team focused on decisions that move the right commercial metrics.",
    },
    cards: [
      {
        title: "Connected expertise",
        copy: "Search, creative, media and content decisions reinforce one another.",
      },
      {
        title: "Transparent reporting",
        copy: "Clear views of progress, context and next actions.",
      },
      {
        title: "Adaptive delivery",
        copy: "Strategy that evolves as evidence and market conditions change.",
      },
    ],
  },
  contact: {
    seo: createSeo("Contact", "Start a conversation with Zicky Media."),
    hero: {
      eyebrow: "Contact",
      title: "Tell us what you want to change.",
      copy: "Share your goals and the form details will be sent to the Zicky team.",
    },
    introduction: {
      title: "Start a conversation",
      copy: "We will use the details you provide to respond to your enquiry. Required fields are marked for review.",
    },
    form: {
      nameLabel: "Full name",
      emailLabel: "Email",
      phoneLabel: "Phone",
      companyLabel: "Company",
      serviceLabel: "Service interested in",
      messageLabel: "Message",
      submitLabel: "Send enquiry",
      serviceOptions: [
        "Search marketing",
        "Paid media",
        "Brand and content",
        "Not sure yet",
      ],
    },
  },
  blog: {
    seo: createSeo("Blog", "Practical marketing perspectives from Zicky Media."),
    readMoreLabel: "Read article",
    hero: {
      eyebrow: "Blog",
      title: "Ideas for better marketing decisions.",
      copy: "Practical thinking on growth, search, content and the changing role of digital trust.",
    },
    posts: [
      {
        slug: "building-a-connected-growth-plan",
        title: "Building a connected growth plan",
        category: "Strategy",
        excerpt: "How to turn separate marketing channels into one accountable growth system.",
        intro:
          "A growth plan is most useful when it makes choices explicit: who to serve, what to prioritize and how each channel contributes.",
        imageUrl: "",
        imageAlt: "",
        seo: createSeo(
          "Building a connected growth plan",
          "How to turn separate marketing channels into one accountable growth system.",
        ),
        sections: [
          {
            heading: "Start with the decision",
            body: "Useful marketing analysis should lead to a clear choice. Define the audience, constraint and intended outcome before selecting a channel or tactic.",
          },
          {
            heading: "Connect the evidence",
            body: "Combine customer research, market context and performance evidence. The strongest insight explains behavior instead of merely describing activity.",
          },
          {
            heading: "Review and adapt",
            body: "Create a regular learning rhythm. Compare results against the original hypothesis and update the plan when the evidence changes.",
          },
        ],
      },
      {
        slug: "search-intent-before-keywords",
        title: "Search intent comes before keywords",
        category: "SEO",
        excerpt:
          "A practical way to prioritize pages around the questions customers actually ask.",
        intro:
          "Keywords describe language; intent describes need. The strongest search strategies organize pages around both.",
        imageUrl: "",
        imageAlt: "",
        seo: createSeo(
          "Search intent comes before keywords",
          "A practical way to prioritize pages around the questions customers actually ask.",
        ),
        sections: [
          {
            heading: "Start with the decision",
            body: "Useful marketing analysis should lead to a clear choice. Define the audience, constraint and intended outcome before selecting a channel or tactic.",
          },
          {
            heading: "Connect the evidence",
            body: "Combine customer research, market context and performance evidence. The strongest insight explains behavior instead of merely describing activity.",
          },
          {
            heading: "Review and adapt",
            body: "Create a regular learning rhythm. Compare results against the original hypothesis and update the plan when the evidence changes.",
          },
        ],
      },
      {
        slug: "making-campaign-data-actionable",
        title: "Making campaign data actionable",
        category: "Analytics",
        excerpt:
          "Move beyond reporting to the signals that should change what you do next.",
        intro:
          "Good reporting explains what changed, why it matters and what decision should follow.",
        imageUrl: "",
        imageAlt: "",
        seo: createSeo(
          "Making campaign data actionable",
          "Move beyond reporting to the signals that should change what you do next.",
        ),
        sections: [
          {
            heading: "Start with the decision",
            body: "Useful marketing analysis should lead to a clear choice. Define the audience, constraint and intended outcome before selecting a channel or tactic.",
          },
          {
            heading: "Connect the evidence",
            body: "Combine customer research, market context and performance evidence. The strongest insight explains behavior instead of merely describing activity.",
          },
          {
            heading: "Review and adapt",
            body: "Create a regular learning rhythm. Compare results against the original hypothesis and update the plan when the evidence changes.",
          },
        ],
      },
    ],
  },
} satisfies Record<string, CmsJson>;

export type CmsKey = keyof typeof CMS_DEFAULTS;
export type CmsContent = { [K in CmsKey]: (typeof CMS_DEFAULTS)[K] };

export function toPageMetadata(seo: CmsSeo): Metadata {
  const title = seo.ogTitle || seo.title;
  const description = seo.ogDescription || seo.description;
  const images = seo.ogImage ? [seo.ogImage] : undefined;

  return {
    title: seo.title,
    description: seo.description,
    keywords: [seo.focusKeyword, ...seo.secondaryKeywords].filter(Boolean),
    alternates: seo.canonicalUrl ? { canonical: seo.canonicalUrl } : undefined,
    robots: { index: seo.robotsIndex, follow: seo.robotsFollow },
    openGraph: { title, description, images },
    twitter: {
      card: seo.twitterCard,
      title,
      description,
      images,
    },
  };
}

const jsonValueSchema: z.ZodType<CmsJson> = z.lazy(() =>
  z.union([
    z.string().max(10000),
    z.number().finite(),
    z.boolean(),
    z.null(),
    z.array(jsonValueSchema),
    z.record(z.string(), jsonValueSchema),
  ]),
);

function isRecord(value: CmsJson): value is { [key: string]: CmsJson } {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function mergeContent(defaultValue: CmsJson, savedValue: CmsJson): CmsJson {
  if (Array.isArray(defaultValue)) {
    if (!Array.isArray(savedValue)) return defaultValue;
    const example = defaultValue[0];
    if (example === undefined) return savedValue;
    return savedValue
      .filter((item) => typeof item === typeof example)
      .map((item) => mergeContent(example, item));
  }

  if (isRecord(defaultValue)) {
    if (!isRecord(savedValue)) return defaultValue;
    return Object.fromEntries(
      Object.entries(defaultValue).map(([key, defaultEntry]) => [
        key,
        key in savedValue
          ? mergeContent(defaultEntry, savedValue[key])
          : defaultEntry,
      ]),
    );
  }

  return typeof defaultValue === typeof savedValue ? savedValue : defaultValue;
}

function isSafeUrl(value: string, key: string) {
  if (!value) {
    return true;
  }
  if (/[\u0000-\u001f\\]/.test(value)) return false;
  if (value.startsWith("/")) return !value.startsWith("//");
  if (value.startsWith("#")) return true;
  try {
    const url = new URL(value);
    return (
      url.protocol === "https:" ||
      url.protocol === "http:" ||
      (["href", "linkHref"].includes(key) &&
        ["mailto:", "tel:"].includes(url.protocol))
    );
  } catch {
    return false;
  }
}

function validateContent(
  contentKey: CmsKey,
  value: CmsJson,
  path = "content",
): string | null {
  if (Array.isArray(value)) {
    for (const [index, item] of value.entries()) {
      const error = validateContent(contentKey, item, `${path}[${index}]`);
      if (error) return error;
    }
    return null;
  }

  if (!isRecord(value)) return null;

  for (const [fieldKey, item] of Object.entries(value)) {
    const nextPath = `${path}.${fieldKey}`;
    if (
      typeof item === "string" &&
      ["href", "linkHref", "canonicalUrl", "imageUrl", "ogImage"].includes(fieldKey) &&
      !isSafeUrl(item, fieldKey)
    ) {
      return `${nextPath} must be a relative path or an HTTP(S) URL.`;
    }
    if (
      fieldKey === "twitterCard" &&
      item !== "summary" &&
      item !== "summary_large_image"
    ) {
      return `${nextPath} must be a supported Twitter card type.`;
    }
    const error = validateContent(contentKey, item, nextPath);
    if (error) return error;
  }

  if (contentKey === "blog" && path === "content" && isRecord(value)) {
    const posts = value.posts;
    if (Array.isArray(posts)) {
      const slugs = posts.map((post) =>
        isRecord(post) && typeof post.slug === "string" ? post.slug : "",
      );
      if (
        slugs.some(
          (slug) =>
            slug.length > 80 || !/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(slug),
        )
      ) {
        return "Article slugs must use lowercase letters, numbers, and hyphens.";
      }
      if (new Set(slugs).size !== slugs.length) {
        return "Article slugs must be unique.";
      }
    }
  }

  return null;
}

export async function getCmsContent<K extends CmsKey>(
  key: K,
): Promise<CmsContent[K]> {
  const setting = await prisma.websiteSettings.findUnique({
    where: { key: `site-content:${key}` },
  });
  if (!setting) return CMS_DEFAULTS[key] as CmsContent[K];

  const parsed = jsonValueSchema.safeParse(setting.value);
  if (!parsed.success) {
    throw new Error(`Saved CMS content for "${key}" is not valid JSON.`);
  }

  const content = mergeContent(CMS_DEFAULTS[key], parsed.data);
  const contentError = validateContent(key, content);
  if (contentError) {
    throw new Error(`Saved CMS content for "${key}" is invalid: ${contentError}`);
  }
  return content as CmsContent[K];
}

export function parseCmsContent(value: unknown, key: CmsKey) {
  const parsed = jsonValueSchema.safeParse(value);
  if (!parsed.success) return { success: false as const, error: "Content must be valid JSON." };

  const content = mergeContent(CMS_DEFAULTS[key], parsed.data);
  const contentError = validateContent(key, content);
  if (contentError) return { success: false as const, error: contentError };

  return { success: true as const, data: content };
}
