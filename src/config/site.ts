/**
 * SITE CONFIGURATION — "Who does the website belong to?"
 *
 * This is the only file most client duplications need to touch (plus assets).
 * It controls branding, navigation, social links, design tokens and the
 * ACTIVE TEMPLATE. It contains no business logic and no data fetching.
 */
import logo from "@/assets/upcount-logo.png.asset.json";

export type TemplateId = "default" | "editorial" | "modern";

export interface SiteTheme {
  /** Core colors — CSS color values (any valid CSS color). */
  colors: {
    background: string;
    foreground: string;
    primary: string;
    primaryForeground: string;
    secondary: string;
    accent: string;
    muted: string;
    mutedForeground: string;
    border: string;
    card: string;
    success: string;
    warning: string;
    error: string;
  };
  typography: {
    headingFont: string;
    bodyFont: string;
    navFont: string;
    headingWeight: string;
    bodyWeight: string;
    headingTracking: string;
    bodyLineHeight: string;
  };
  layout: {
    containerWidth: string;
    proseWidth: string;
    sidebarWidth: string;
    sectionSpacing: string;
    gridGap: string;
    containerPadding: string;
  };
  shape: {
    radiusCard: string;
    radiusButton: string;
    radiusInput: string;
    borderWidth: string;
  };
  effects: {
    shadowCard: string;
    transition: string;
    overlay: string;
  };
}

export interface SiteConfig {
  name: string;
  tagline: string;
  description: string;
  logo: string;
  favicon: string;
  /** Active UI template. Change this one value to reskin the whole site. */
  template: TemplateId;
  contactEmail: string;
  theme: SiteTheme;
  socialLinks: Partial<
    Record<"facebook" | "instagram" | "twitter" | "linkedin" | "youtube", string>
  >;
  navigation: { label: string; to: string }[];
  footerNavigation: { title: string; links: { label: string; to: string }[] }[];
}

export const siteConfig: SiteConfig = {
  name: "Upcount Online",
  tagline: "Your E-commerce Digital Operations Partner",
  description:
    "We help e-commerce businesses operate smarter, grow efficiently, and stay secure. From marketing analytics and financial management to AI automation and cybersecurity, we provide the expertise and solutions that help businesses run better.",
  logo: logo.url,
  favicon: "/favicon.png",

  template: "default",

  contactEmail: "hello@upcountonline.com",

  theme: {
    colors: {
      background: "oklch(1 0 0)",
      foreground: "oklch(0.145 0 0)",
      primary: "oklch(0.145 0 0)",
      primaryForeground: "oklch(0.985 0 0)",
      secondary: "oklch(0.965 0 0)",
      accent: "oklch(0.55 0.08 250)",
      muted: "oklch(0.965 0 0)",
      mutedForeground: "oklch(0.5 0.015 260)",
      border: "oklch(0.918 0.005 260)",
      card: "oklch(1 0 0)",
      success: "oklch(0.6 0.14 150)",
      warning: "oklch(0.75 0.13 80)",
      error: "oklch(0.55 0.2 25)",
    },
    typography: {
      headingFont: '"Inter", ui-sans-serif, system-ui, sans-serif',
      bodyFont: '"Inter", ui-sans-serif, system-ui, sans-serif',
      navFont: '"Inter", ui-sans-serif, system-ui, sans-serif',
      headingWeight: "600",
      bodyWeight: "400",
      headingTracking: "-0.03em",
      bodyLineHeight: "1.7",
    },
    layout: {
      containerWidth: "1600px",
      proseWidth: "56rem",
      sidebarWidth: "18rem",
      sectionSpacing: "6rem",
      gridGap: "1.5rem",
      containerPadding: "1.25rem",
    },
    shape: {
      radiusCard: "0px",
      radiusButton: "9999px",
      radiusInput: "9999px",
      borderWidth: "1px",
    },
    effects: {
      shadowCard: "none",
      transition: "200ms cubic-bezier(0.4, 0, 0.2, 1)",
      overlay: "color-mix(in oklab, black 55%, transparent)",
    },
  },

  socialLinks: {
    instagram: "https://www.instagram.com/upcount.online",
    facebook: "https://www.facebook.com/Upcount.Online/",
    linkedin: "https://www.linkedin.com/company/upcount-online/",
  },

  navigation: [
    { label: "Home", to: "/" },
    { label: "Blog", to: "/blogs" },
    { label: "About", to: "/about" },
    { label: "Contact", to: "/contact" },
  ],

  footerNavigation: [
    {
      title: "Read",
      links: [
        { label: "All articles", to: "/blogs" },
        { label: "Operations", to: "/blogs?category=Operations" },
        { label: "Finance", to: "/blogs?category=Finance" },
        { label: "Growth", to: "/blogs?category=Growth" },
      ],
    },
    {
      title: "Company",
      links: [
        { label: "About", to: "/about" },
        { label: "Contact", to: "/contact" },
      ],
    },
  ],
};
