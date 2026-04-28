export type NavSubItem = {
  label: string
  description: string
  path: string
}

export type NavMegaItem = {
  label: string
  description: string
  path: string
  highlighted?: boolean
}

export type NavLink = {
  label: string
  path: string
  megaMenu?: {
    categories: NavMegaItem[]
    subItems: NavSubItem[]
  }
}

export const navLinks: NavLink[] = [
  { label: 'About Us', path: '/about' },
  {
    label: 'Investment Solutions',
    path: '/services',
    megaMenu: {
      categories: [
        {
          label: 'Investment Solutions',
          description: 'Wider ditching globalize timepoint reference',
          path: '/services',
          highlighted: true,
        },
        {
          label: 'Funds & Investment Schemes',
          description: 'Banner event performance feed food value-added vec.',
          path: '/our-funds',
        },
        {
          label: 'Advisory & Capital Solutions',
          description: 'Protocol first-order quick community meeting people cta.',
          path: '/services',
        },
      ],
      subItems: [
        { label: 'Fixed Income Investments', description: 'Protocol first-order quick community meeting people cta.', path: '/our-funds' },
        { label: 'Money Market & Treasury Solutions', description: 'Protocol first-order quick community meeting people cta.', path: '/our-funds' },
        { label: 'Equities & Capital Markets', description: 'Protocol first-order quick community meeting people cta.', path: '/our-funds' },
        { label: 'Alternative Investments', description: 'Protocol first-order quick community meeting people cta.', path: '/our-funds' },
        { label: 'Real Estate Investment Solutions', description: 'Protocol first-order quick community meeting people cta.', path: '/our-funds' },
        { label: 'Fund & Portfolio Management', description: 'Protocol first-order quick community meeting people cta.', path: '/our-funds' },
      ],
    },
  },
  { label: 'Our Funds', path: '/our-funds' },
  { label: 'Track Records', path: '/track-record' },
  { label: 'Insights', path: '/insights' },
  { label: 'Contact', path: '/contact' },
]
