export interface ProductCategory {
  slug: string;
  title: string;
  shortTitle: string;
  description: string;
  image: string;
  imageAlt: string;
}

const categories: ProductCategory[] = [
  {
    slug: '/products/healthcare-supplies/',
    title: 'Healthcare Supplies',
    shortTitle: 'Healthcare Supplies',
    description:
      'Non-pharmaceutical hospital consumables, hygiene products, personal protective equipment, and general patient-care supplies for healthcare procurement teams.',
    image: 'https://images.pexels.com/photos/7722685/pexels-photo-7722685.jpeg?auto=compress&cs=tinysrgb&w=940&h=650&fit=crop',
    imageAlt: 'First aid supplies including gloves, face mask, and scissors arranged on a light surface',
  },
  {
    slug: '/products/medical-equipment/',
    title: 'Hospital & Medical Equipment',
    shortTitle: 'Hospital & Medical Equipment',
    description:
      'Hospital beds, patient-care and diagnostic equipment, laboratory devices, monitoring systems, and general hospital furniture for medical facilities.',
    image: 'https://images.pexels.com/photos/12104186/pexels-photo-12104186.jpeg?auto=compress&cs=tinysrgb&w=940&h=650&fit=crop',
    imageAlt: 'Modern operating room equipped with advanced medical devices and surgical lighting',
  },
  {
    slug: '/products/industrial-machinery/',
    title: 'Light Industrial Machinery',
    shortTitle: 'Light Industrial Machinery',
    description:
      'Workshop machinery, packaging equipment, light manufacturing lines, food-processing machines, and small industrial machines for production facilities.',
    image: 'https://images.pexels.com/photos/5532664/pexels-photo-5532664.jpeg?auto=compress&cs=tinysrgb&w=940&h=650&fit=crop',
    imageAlt: 'Automated packaging line processing beverage cans in a modern factory',
  },
  {
    slug: '/products/industrial-plant-equipment/',
    title: 'Industrial Plant & Maintenance Equipment',
    shortTitle: 'Plant & Maintenance Equipment',
    description:
      'General maintenance equipment, industrial tools, mechanical components, and non-hazardous plant utility equipment for factories and MRO teams.',
    image: 'https://images.pexels.com/photos/2760241/pexels-photo-2760241.jpeg?auto=compress&cs=tinysrgb&w=940&h=650&fit=crop',
    imageAlt: 'Engineer in a high-visibility vest and hard hat inspecting large machinery in a factory',
  },
  {
    slug: '/products/tractor-trucks/',
    title: 'Heavy-Duty Tractor Trucks',
    shortTitle: 'Heavy-Duty Tractor Trucks',
    description:
      'Heavy-duty tractor units, tractor head vehicles, and commercial trucks for long-haul and regional freight operations, with sourcing and import coordination.',
    image: 'https://images.pexels.com/photos/6563903/pexels-photo-6563903.jpeg?auto=compress&cs=tinysrgb&w=940&h=650&fit=crop',
    imageAlt: 'Red semi-truck with trailer driving on a desert highway with mountain views',
  },
];

export default categories;
