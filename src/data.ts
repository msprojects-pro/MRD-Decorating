import { Service, PortfolioItem, Testimonial } from './types';

// Properly import assets so Vite bundles and hashes them correctly for Cloudflare / production
// @ts-ignore
import heroImg from './assets/images/mrd_hero_wall_1783100187645.jpg';
// @ts-ignore
import paintingImg from './assets/images/mrd_painting_gallery_1783100205058.jpg';
// @ts-ignore
import bathroomImg from './assets/images/mrd_bathroom_gallery_1783100222024.jpg';

export const HERO_PATH = heroImg;

export const SERVICES: Service[] = [
  {
    id: 'paint-decor',
    title: 'Interior & Exterior Painting',
    description: 'Bespoke, flawless painting services utilizing high-quality, durable paints that stand the test of time, tailored specifically to your design vision.',
    iconName: 'Paintbrush',
    details: [
      'Precision masking & thorough surface preparation',
      'Ceiling, walls, trim, and woodwork detailing',
      'Exterior masonry, render, and timber protective painting',
      'Dust-free sanding technology for pristine finishes'
    ]
  },
  {
    id: 'decor-wall',
    title: 'Decorating & Wallpapering',
    description: 'Expertly hung wallcoverings, feature walls, and precise decorative techniques to add texture, luxury, and personality to any room.',
    iconName: 'Palette',
    details: [
      'High-end designer wallpaper hanging',
      'Seamless lining paper installation',
      'Feature wall concepts & visual styling advice',
      'Coving, dado rails, and molding installations'
    ]
  },
  {
    id: 'media-walls',
    title: 'Media Walls & Feature Walls',
    description: 'Custom-designed structural media walls that integrate state-of-the-art televisions, modern electric fireplaces, storage, and ambient LED lighting.',
    iconName: 'Tv',
    details: [
      'Bespoke timber framing & high-end plasterboard construction',
      'Integrated cable management for a clutter-free look',
      'Recessed storage alcoves and decorative shelving',
      'Smart LED color-changing background lighting options'
    ]
  },
  {
    id: 'plastering',
    title: 'Plastering & Skimming',
    description: 'Expert plastering services to repair damaged walls or skim over textured surfaces, leaving a perfectly smooth, ready-to-decorate finish.',
    iconName: 'Layers',
    details: [
      'Full skimming over existing textured/Artex ceilings & walls',
      'Dry lining, plasterboarding, and stud partitions',
      'Damaged plaster patching and structural crack repairs',
      'Damp-proofing integration & base coats'
    ]
  },
  {
    id: 'property-maintenance',
    title: 'Property Maintenance & Repairs',
    description: 'Comprehensive handyman and planned maintenance services keeping residential and commercial properties in pristine operating condition.',
    iconName: 'Wrench',
    details: [
      'Gutter cleaning, repairs, and fascias restoration',
      'Door hanging, lock replacements, and general joinery',
      'Small plumbing repairs and light fixture upgrades',
      'Pre-tenancy and landlord property checks'
    ]
  },
  {
    id: 'bath-kitchen',
    title: 'Bathroom & Kitchen Refurbs',
    description: 'Complete project-managed refurbishments, turning outdated kitchens and bathrooms into highly functional, luxurious modern spaces.',
    iconName: 'Home',
    details: [
      'Plumbing, vanity, bath, and shower cubicle installations',
      'Kitchen cabinetry, countertops, and appliances integration',
      'Waterproof wet-room wall boards and decorative paneling',
      'Turn-key services from demolition to final clean'
    ]
  },
  {
    id: 'flooring-tiling',
    title: 'Flooring & Tiling',
    description: 'Professional supply and installation of elegant floor coverings and porcelain, ceramic, or mosaic tiles for stunning kitchens and bathrooms.',
    iconName: 'Grid',
    details: [
      'Laminate, luxury vinyl tiles (LVT), and engineered wood flooring',
      'Skirting board matching and seamless thresholds',
      'Precision wall and floor tiling (kitchen backsplashes & wet zones)',
      'Subfloor leveling, soundproofing, and underlay installation'
    ]
  }
];

export const PORTFOLIO_ITEMS: PortfolioItem[] = [
  {
    id: 'p1',
    title: 'Custom LED Media Wall & Fireplace',
    category: 'media-walls',
    categoryLabel: 'Media Walls',
    imageUrl: HERO_PATH,
    description: 'A bespoke living room media wall featuring integrated smart TV, electric linear fireplace, custom floating shelving, and warm ambient backlighting.'
  },
  {
    id: 'p2',
    title: 'Precision Luxury Living Room Painting',
    category: 'painting',
    categoryLabel: 'Painting & Decorating',
    imageUrl: paintingImg,
    description: 'Meticulous dust-free surface prep and flawless application of rich warm off-white and charcoal tones for a modern premium home aesthetic.'
  },
  {
    id: 'p3',
    title: 'Luxury Porcelain Tiled Bathroom',
    category: 'renovations',
    categoryLabel: 'Property Refurbishments',
    imageUrl: bathroomImg,
    description: 'A complete bathroom refurbishment with large-format marble-effect porcelain tile installation, elegant floating vanity, and chrome fixtures.'
  },
  {
    id: 'p4',
    title: 'Premium Kitchen Backsplash & Flooring',
    category: 'renovations',
    categoryLabel: 'Property Refurbishments',
    imageUrl: 'https://images.unsplash.com/photo-1556911220-e15b29be8c8f?auto=format&fit=crop&w=800&q=80',
    description: 'High-end kitchen renovation with customized under-cabinet lighting, sleek tiling, and beautiful water-resistant laminate flooring.'
  },
  {
    id: 'p5',
    title: 'Modern Designer Wallpapering Project',
    category: 'painting',
    categoryLabel: 'Painting & Decorating',
    imageUrl: 'https://images.unsplash.com/photo-1615529182904-14819c35db37?auto=format&fit=crop&w=800&q=80',
    description: 'Seamless alignment of premium geometric wallcovering to create a striking luxury bedroom feature wall.'
  },
  {
    id: 'p6',
    title: 'Flawless Plastering & Ceiling Skim',
    category: 'maintenance',
    categoryLabel: 'Plastering & Maintenance',
    imageUrl: 'https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&w=800&q=80',
    description: 'Removal of dated Artex stipple and restoration to a perfectly smooth plaster skim ready for painting.'
  }
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: 't1',
    name: 'Mark Henderson',
    location: 'Bawtry, Doncaster',
    rating: 5,
    comment: 'MRD built an incredible media wall in our living room. From the custom framing to the final paint work, the attention to detail was exceptional. They left the place spotless every single day. Highly recommended!',
    service: 'Media Wall & Decorating'
  },
  {
    id: 't2',
    name: 'Sarah Jenkins',
    location: 'New Rossington, Doncaster',
    rating: 5,
    comment: 'We hired MRD to paint the entire exterior of our house and renovate our main bathroom. Their craftsmanship is second to none, and they completed the work right on schedule. It is refreshing to find builders who are so polite, honest, and professional.',
    service: 'Exterior Painting & Bathroom Refurb'
  },
  {
    id: 't3',
    name: 'David Thompson',
    location: 'Tickhill, Doncaster',
    rating: 5,
    comment: 'Absolute perfectionists! They skimmed our old bumpy dining room ceilings and hung designer wallpaper on the feature wall. You cannot see a single seam in the wallpaper. 15+ years of experience really shows in their quality.',
    service: 'Plastering & Wallpapering'
  },
  {
    id: 't4',
    name: 'Emma Watson',
    location: 'Doncaster City Centre',
    rating: 5,
    comment: 'Prompt, clean, and extremely professional. They handled all our property maintenance repairs, door adjustments, and hallway tiling. Will definitely be using them for all future work!',
    service: 'Property Maintenance & Tiling'
  }
];
