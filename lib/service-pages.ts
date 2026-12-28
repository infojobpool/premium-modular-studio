import type { StudioLocationId } from "@/lib/locations";

type LocalContent = { introduction: string; planning: string; projectPath: string; projectLabel: string };
type ServicePage = {
  slug: string; title: string; label: string; image?: string; alt?: string; summary: string;
  considerations: readonly { heading: string; body: string }[];
  cities: Record<StudioLocationId, LocalContent>;
};

export const SERVICE_PAGES: readonly ServicePage[] = [
  {
    slug: "interior-design", title: "Residential Interior Design", label: "Home interiors",
    image: "/gallery/portfolio/living-room-tv-feature-wall.png", alt: "Living room with integrated TV wall and wood detailing",
    summary: "Plan a cohesive home around space, storage, materials and everyday routines.",
    considerations: [
      { heading: "Space planning", body: "Start with a measured plan of each room, its circulation paths and natural light. Define what furniture stays, what will be built in, and where electrical and lighting points should sit before detailing finishes." },
      { heading: "Materials and lighting", body: "Coordinate flooring, wall finishes, cabinetry and lighting as one palette. Compare samples in the room’s actual lighting rather than choosing surfaces in isolation." },
      { heading: "Design to delivery", body: "Discuss the scope, budget and approval milestones with the studio. Finalize dimensions, visualizations and specifications before fabrication or on-site work begins." },
    ],
    cities: {
      hyderabad: { introduction: "For Hyderabad apartments and villas, Vivid In2erio plans living areas, bedrooms, dining spaces and integrated storage around the way each household uses its home. From our Sainikpuri office, discuss your floor plan, finish preferences and project scope.", planning: "In a multi-storey apartment, identify lift access, building working hours and fixed service shafts before finalizing bulky joinery. For an independent villa, coordinate interior layouts with staircases, circulation and exterior openings early.", projectPath: "/hyderabad/projects/sheeba-villa-157-indukuri", projectLabel: "Explore Sheeba Villa 157 design concepts" },
      bhubaneswar: { introduction: "For Bhubaneswar homes and apartments, Vivid In2erio approaches the brief through function, light and long-term care of finishes. Bring your plan to the Puri Bypass studio to discuss layout, furniture, modular storage and the character you want for your home.", planning: "Discuss ventilation, monsoon moisture and cross-breezes before selecting wall treatments and cabinetry. In compact apartments, reserve clear movement paths and avoid obstructing windows with full-height storage.", projectPath: "/bhubaneswar/projects/coastal-apartment-bbsr", projectLabel: "Explore the coastal apartment design concept" },
    },
  },
  {
    slug: "modular-kitchens", title: "Modular Kitchen Design", label: "Modular kitchens",
    image: "/gallery/portfolio/modular-kitchen-wood-beige.png", alt: "Modular kitchen with wood-tone cabinets and integrated appliances",
    summary: "Kitchen layouts, cabinetry, storage and finishes planned as one functional system.",
    considerations: [
      { heading: "Layout and workflow", body: "Select a straight, L-shaped, U-shaped or parallel arrangement based on room geometry. Plan the relationship between preparation, cooking, refrigeration, washing and the dining area." },
      { heading: "Storage for real routines", body: "List cookware, pantry goods and appliances. Choose drawer widths and depths, accessible shelves and corner solutions around what you actually need to store." },
      { heading: "Specifications before execution", body: "Confirm appliance cutouts, plumbing, electrical points, countertops, ventilation and hardware with your designer before ordering cabinetry. Review the material and finish schedule alongside the design." },
    ],
    cities: {
      hyderabad: { introduction: "Design a modular kitchen in Hyderabad around your cooking routine and available space. Vivid In2erio helps you explore cabinet planning, appliance integration, counter surfaces and lighting, with consultations through the Hyderabad office.", planning: "For urban apartments, start with builder-provided water, drain and ventilation locations. If a utility balcony is available, coordinate cleaning and wet-preparation tasks with the main kitchen without sacrificing usable counter space.", projectPath: "/hyderabad/projects/joseph-kitchen-design", projectLabel: "View Joseph Kitchen Design" },
      bhubaneswar: { introduction: "A Bhubaneswar kitchen needs considered storage, easy cleaning and a comfortable cooking environment. At Vivid In2erio's Odisha studio, discuss your household size, food preparation routines, utility space and finish preferences before settling on a modular layout.", planning: "Discuss humidity, wet utensil storage, splashback details and airflow around the sink and cooking zone. Choose substrate, edging and hardware with these conditions in mind, rather than judging a finish by appearance alone.", projectPath: "/bhubaneswar/projects/modular-kitchen-odisha", projectLabel: "View the Odisha modular kitchen and dining concept" },
    },
  },
  {
    slug: "wardrobes", title: "Custom Wardrobe & Storage Design", label: "Wardrobes & storage",
    image: "/gallery/portfolio/bedroom-wardrobe-tinted-glass.png", alt: "Bedroom with tinted-glass wardrobe and integrated storage",
    summary: "Built-in bedroom, dressing and study storage suited to your belongings and layout.",
    considerations: [
      { heading: "Start with an inventory", body: "List hanging garments, folded clothes, luggage, accessories and everyday items. Plan storage zones rather than using an identical shelf arrangement for everyone." },
      { heading: "Door and circulation planning", body: "Study bed clearance, room entrances and drawer movement. Sliding and hinged doors each have different clearance, access and hardware requirements; compare them with the measured room layout." },
      { heading: "Finishes and detailing", body: "Coordinate handles, internal lighting, ventilation, mirrors and finishes with the bedroom palette. Confirm measurements and hardware specifications before fabrication." },
    ],
    cities: {
      hyderabad: { introduction: "Plan a custom wardrobe for your Hyderabad apartment or villa with Vivid In2erio. The design brief can include everyday bedroom storage, dressing areas, study joinery and integrated workspaces, based on the actual usable floor area.", planning: "If a bedroom doubles as a home office, set separate zones for work equipment and clothing. Keep electrical access and clear desk movement independent of wardrobe doors. For a villa, decide whether a dressing room or bedroom-integrated joinery makes better use of the plan.", projectPath: "/hyderabad/gallery", projectLabel: "Browse Hyderabad interior and joinery concepts" },
      bhubaneswar: { introduction: "Vivid In2erio's Bhubaneswar studio helps plan bedroom wardrobes, dressing storage and study units as part of a coordinated interior. Share your room plan, storage needs and preferred materials to explore an arrangement that feels comfortable and organized.", planning: "In rooms exposed to humid weather or exterior walls, discuss ventilation, care and material specifications with the designer. Keep frequently used storage accessible and allow sensible clearances around windows and AC units.", projectPath: "/bhubaneswar/projects/wardrobe-study-patia", projectLabel: "Explore the wardrobe and study concept for Patia" },
    },
  },
  {
    slug: "commercial-interiors", title: "Commercial Interior Design", label: "Commercial interiors",
    summary: "Workspace and commercial interior planning with purposeful circulation, finishes and lighting.",
    considerations: [
      { heading: "Brief and zoning", body: "Start with the purpose of the space, expected visitors, staff circulation, meeting needs and service access. Separate public-facing zones and quieter work areas according to your operations." },
      { heading: "Lighting, finishes and services", body: "Coordinate brand expression, task lighting, electrical and data requirements, acoustics and maintenance-friendly materials. Where an installation requires technical or regulatory review, arrange that before final approvals." },
      { heading: "Execution planning", body: "Review scope, furniture, equipment, building requirements and lead times with the studio. Confirm a realistic sequence with the property owner and project team before changing an operational space." },
    ],
    cities: {
      hyderabad: { introduction: "Vivid In2erio offers commercial and residential interior design through its Hyderabad office. Whether planning a new workspace or refreshing an existing office, start with the brief, measured layout, team needs and business identity.", planning: "For a leased Hyderabad office, identify landlord approvals, common area rules, access hours and existing electrical or AC provisions early. Plan furniture and partitions so the workspace supports collaboration without blocking circulation.", projectPath: "/hyderabad/gallery", projectLabel: "Explore the Hyderabad design gallery" },
      bhubaneswar: { introduction: "Discuss a commercial interior brief with Vivid In2erio's Bhubaneswar studio, from how customers arrive to how staff use the space each day. The design conversation can cover planning, finishes, joinery, lighting and coordinated execution.", planning: "For customer-facing spaces, plan the arrival and waiting area, durable surfaces, cleaner access and airflow. Consider monsoon entry conditions and equipment placement before approving a layout for the premises.", projectPath: "/bhubaneswar/gallery", projectLabel: "Explore the Bhubaneswar design gallery" },
    },
  },
];

export function getServicePage(slug: string) { return SERVICE_PAGES.find((service) => service.slug === slug); }
export function servicePath(city: StudioLocationId, slug: string) { return `/${city}/services/${slug}`; }
