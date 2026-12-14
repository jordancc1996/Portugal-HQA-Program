export const headerNav = [
  { label: "The programme", href: "/programme" },
  { label: "Process", href: "/process" },
  { label: "Costs & tax", href: "/costs-and-tax" },
  { label: "Families", href: "/families" },
  { label: "Insights", href: "/insights" },
] as const;

export const footerNav = [
  { label: "About", href: "/about" },
  { label: "Editorial policy", href: "/editorial-policy" },
  { label: "Contact", href: "/contact" },
  { label: "Privacy", href: "/privacy" },
  { label: "Terms", href: "/terms" },
  { label: "Disclaimer", href: "/disclaimer" },
] as const;

export const consultationNav = [
  { label: "Request a call", href: "/#consultation" },
  { label: "How it works", href: "/process" },
  { label: "FAQs", href: "/#questions" },
] as const;

export const drawerExtra = [
  { label: "Privacy", href: "/privacy" },
  { label: "Contact", href: "/contact" },
] as const;

/** Profile URLs are not confirmed. These point at the networks until the owner supplies them. */
export const socialNav = [
  { label: "LinkedIn", href: "https://www.linkedin.com/" },
  { label: "Instagram", href: "https://www.instagram.com/" },
  { label: "YouTube", href: "https://www.youtube.com/" },
] as const;
