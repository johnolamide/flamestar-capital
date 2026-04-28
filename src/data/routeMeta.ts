export type RouteMeta = {
  title: string
  description: string
}

export const routeMeta: Record<string, RouteMeta> = {
  '/': {
    title: 'Flamestar Capital — Strategic Asset Management',
    description:
      'Flamestar Capital provides disciplined, data-driven investment strategies across fixed income, equities, and alternative investments.',
  },
  '/about': {
    title: 'About Us — Flamestar Capital',
    description:
      'Learn about Flamestar Capital, our mission, vision, leadership team, and our commitment to delivering sustainable wealth solutions.',
  },
  '/services': {
    title: 'Services — Flamestar Capital',
    description:
      'Explore our investment services including fixed income, money market, equities, and capital market solutions.',
  },
  '/our-funds': {
    title: 'Our Funds — Flamestar Capital',
    description:
      'Discover our diversified fund offerings across real estate, fixed income, equities, and wealth management.',
  },
  '/track-record': {
    title: 'Track Record — Flamestar Capital',
    description:
      'Review our performance history, AUM growth, and case studies demonstrating measurable investment results.',
  },
  '/insights': {
    title: 'Insights — Flamestar Capital',
    description:
      'Read our latest market outlooks, investment commentary, and educational resources.',
  },
  '/contact': {
    title: 'Contact Us — Flamestar Capital',
    description:
      "Get in touch with Flamestar Capital. We're here to help you build your financial future.",
  },
  '/privacy-policy': {
    title: 'Privacy Policy — Flamestar Capital',
    description: 'Read our privacy policy and regulatory disclosures.',
  },
}
