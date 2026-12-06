export interface CatalogProduct {
  id: string
  number: string
  name: string
  category: 'Outerwear' | 'Tops' | 'Bottoms' | 'Accessories'
  description: string
  image: string
  imageAlt: string
  featured?: boolean
}

export const catalogProducts: CatalogProduct[] = [
  {
    id: 'after-hours',
    number: 'PE—01',
    name: 'After Hours Varsity',
    category: 'Outerwear',
    description: 'A varsity silhouette with contrast and a point of view.',
    image: '/images/street-collective.png',
    imageAlt: 'Four friends wearing layered streetwear on a city sidewalk',
    featured: true,
  },
  {
    id: 'off-duty',
    number: 'PE—02',
    name: 'Off-Duty Hoodie',
    category: 'Tops',
    description: 'A relaxed layer for off-duty hours.',
    image: '/images/red-puffer-look.png',
    imageAlt: 'Woman in a red puffer jacket seated on city steps',
  },
  {
    id: 'city-uniform',
    number: 'PE—03',
    name: 'City Uniform Tee',
    category: 'Tops',
    description: 'A familiar essential, reworked with a clean signature.',
    image: '/images/graphic-logo-tee.webp',
    imageAlt: 'Black graphic T-shirt with a multicolor stripe on a light background',
    featured: true,
  },
  {
    id: 'cut-above',
    number: 'PE—04',
    name: 'Cut Above Denim',
    category: 'Bottoms',
    description: 'A utility-inspired shape with a cleaner point of view.',
    image: '/images/graphic-tee-look.jpeg',
    imageAlt: 'Woman in a graphic tee and pleated skirt standing outdoors',
  },
  {
    id: 'five-point',
    number: 'PE—05',
    name: 'Five Point Cap',
    category: 'Accessories',
    description: 'A low-profile finish. A signature without the noise.',
    image: '/images/street-collective.png',
    imageAlt: 'Four friends wearing layered streetwear on a city sidewalk',
  },
  {
    id: 'cross-current',
    number: 'PE—06',
    name: 'Cross Current Bag',
    category: 'Accessories',
    description: 'Carry the essentials. Leave the expected behind.',
    image: '/images/red-puffer-look.png',
    imageAlt: 'Woman in a red puffer jacket seated on city steps',
    featured: true,
  },
]
