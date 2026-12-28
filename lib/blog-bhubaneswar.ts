import type { BlogPost } from "./blog-posts";

const portfolio = "/gallery/portfolio";
const date = "2026-12-29";

/** Separate editorial treatments for Odisha readers; these are not duplicate city-swapped articles. */
export const BHUBANESWAR_BLOG_POSTS: readonly BlogPost[] = [
  {
    slug: "art-of-designing-smarter-spaces",
    title: "Space-Saving Interior Ideas for Bhubaneswar Apartments",
    summary: "Plan a Bhubaneswar apartment with practical storage, clear circulation, daylight and adaptable rooms without sacrificing comfort.",
    publishedAt: date, category: "Bhubaneswar design journal",
    image: `${portfolio}/living-room-tv-feature-wall.png`,
    imageAlt: "Living room design with integrated TV and storage wall",
    lead: "Good apartment planning starts with the activities you need to fit into the space, not with a catalogue of furniture. For homeowners in Bhubaneswar, a practical brief balances storage, natural ventilation and enough room for a family to move comfortably.",
    sections: [
      { type: "heading", text: "Measure the routes people use every day" },
      { type: "paragraph", text: "Mark doors, windows, beams and fixed electrical points on a measured plan. Work out the route from the entrance to the living room, kitchen and bedrooms before placing large furniture. A small cabinet that interrupts the main route can make a room feel more cramped than its floor area suggests." },
      { type: "heading", text: "Organize storage around seasons and routines" },
      { type: "paragraph", text: "Separate daily-use items from seasonal bedding, luggage and festival supplies. Deep cabinets may work for bulky belongings, while a shallow entrance unit can handle keys and footwear. Discuss ventilation and ease of cleaning where storage sits beside a damp exterior wall or near a wet utility area." },
      { type: "heading", text: "Let rooms adapt rather than overfill them" },
      { type: "paragraph", text: "A study surface can serve homework and remote work; a dining bench with correctly planned clearance can offer extra seating. Keep a window or balcony connection open rather than filling every wall with tall cabinetry. Review the arrangement with the Bhubaneswar studio before finalizing joinery dimensions." },
      { type: "callout", eyebrow: "Consultation checklist", title: "Bring your builder plan and storage inventory", text: "Photos, furniture measurements and a list of daily routines help establish which changes will make the most difference to your home." },
    ],
    keywords: ["apartment interior design Bhubaneswar","space saving storage Odisha","home planning"],
  },
  {
    slug: "top-interior-design-trends-modern-homes",
    title: "Interior Design Trends for Bhubaneswar Homes",
    summary: "Explore enduring design choices for Odisha homes: comfortable palettes, adaptable furniture, daylight and easy-care finishes.",
    publishedAt: date, category: "Bhubaneswar design journal",
    image: `${portfolio}/living-room-sectional-circular-art.png`, imageAlt: "Contemporary living room with sectional seating and wall artwork",
    lead: "A modern Odisha home can make room for regional character without becoming a collection of short-lived trends. The most useful design decisions are the ones that improve daily comfort while fitting your actual building, available light and maintenance routine.",
    sections: [
      { type: "heading", text: "Build a quieter palette" },
      { type: "paragraph", text: "Consider a base of warm neutrals with a few carefully selected accent tones and textures. Test samples in morning and evening light so they complement the space instead of competing with artwork or furnishings. Use more expressive material in a defined feature area rather than repeating it everywhere." },
      { type: "heading", text: "Make flexibility part of the design" },
      { type: "paragraph", text: "An occasional guest room may also need a study or hobby corner. Choose furniture that can accommodate changing routines, and reserve access to sockets and windows. Built-in joinery works best when its functions are clearly explained before fabrication." },
      { type: "heading", text: "Plan finishes for the local climate" },
      { type: "paragraph", text: "Humidity and monsoon conditions make finish care a practical discussion. Compare how surfaces are cleaned, how joints and edges are protected, and how textiles handle regular use. Discuss cross-ventilation, shading and lighting with the design team rather than assuming that a finish works equally well in every room." },
      { type: "callout", eyebrow: "Design approach", title: "Choose a few lasting improvements", text: "Set a brief for layout, lighting, storage and durable finishes before chasing accessories or a trending color." },
    ],
    keywords: ["interior design Bhubaneswar","Odisha home interiors","modern residential interiors"],
  },
  {
    slug: "premium-kitchen-design-ideas",
    title: "Modular Kitchen Planning for Bhubaneswar Homes",
    summary: "A practical Odisha kitchen guide to workflow, sink zones, ventilation, cabinet materials and organized storage.",
    publishedAt: date, category: "Bhubaneswar design journal",
    image: `${portfolio}/galley-kitchen-samsung-fridge.png`, imageAlt: "Galley modular kitchen with organized work zones",
    lead: "A well-designed kitchen in Bhubaneswar should feel straightforward to cook in and simple to maintain. Begin with the household’s food preparation routine and the actual water, electrical and ventilation points in the kitchen.",
    sections: [
      { type: "heading", text: "Plan a dry and wet workflow" },
      { type: "paragraph", text: "Work out where vegetables are washed, chopped and cooked. Avoid moving across the room repeatedly between these activities. If there is a separate utility space, decide which tasks belong there, and coordinate counter space, draining and storage accordingly." },
      { type: "heading", text: "Specify cabinetry with maintenance in mind" },
      { type: "paragraph", text: "Ask about substrate, surface finish, edge detailing and hardware care, especially around sinks and frequently opened drawers. Compare samples against your cleaning routine and budget. Allow room to access pipes and connections for future servicing." },
      { type: "heading", text: "Make ventilation and access part of the layout" },
      { type: "paragraph", text: "Plan the cooking hood and its approved outlet with the building provisions. Keep access around refrigerator doors, appliance heat clearances and cabinet shutters. Consider lighting over prep surfaces, not just a ceiling light in the middle of the room." },
      { type: "list", items: ["Measure all appliance positions before choosing cabinet sizes.", "Locate frequently used cookware near its work zone.", "Review counter height and aisle clearance with the users.", "Discuss material care, hardware warranties and the final specification before ordering."] },
    ],
    keywords: ["modular kitchen Bhubaneswar","kitchen layout Odisha","kitchen storage"],
  },
  {
    slug: "architectural-planning-tips-luxury-home",
    title: "Architecture Planning Tips for Odisha Villas and Homes",
    summary: "Consider orientation, monsoon drainage, circulation, services and future flexibility before developing a residential plan in Odisha.",
    publishedAt: date, category: "Bhubaneswar design journal",
    image: `${portfolio}/living-room-tv-feature-wall.png`, imageAlt: "Residential interior planning with wood feature wall",
    lead: "Residential architecture in Odisha should respond to its actual plot and surroundings. Before developing a visual concept, gather site measurements, existing constraints, family requirements and relevant local approvals with the qualified project team.",
    sections: [
      { type: "heading", text: "Start with the site and orientation" },
      { type: "paragraph", text: "Record existing access, surrounding buildings, solar exposure and likely views. Talk through where light enters in different seasons, how shading may work and where openings can provide ventilation while respecting privacy." },
      { type: "heading", text: "Think about rain and everyday circulation" },
      { type: "paragraph", text: "Consider shelter at entrances, how rainwater can drain from outdoor areas and the transition from garden to indoor flooring. Plan pathways and service access alongside the interior layout. Discuss site drainage and construction details with the architect and relevant specialists." },
      { type: "heading", text: "Coordinate systems before detailed interiors" },
      { type: "paragraph", text: "Establish stair locations, structural requirements, service shafts, electrical and air-conditioning plans early. This helps the interior designer arrange ceiling levels, cabinetry and lighting around the building rather than working against it after construction." },
      { type: "heading", text: "Plan for changes over time" },
      { type: "paragraph", text: "Consider a future study, guest room or accessible bedroom as family needs evolve. Review furniture movement and circulation at the drawing stage. Confirm local building requirements with qualified professionals before committing to construction." },
    ],
    keywords: ["architecture Bhubaneswar","Odisha villa design","residential planning"],
  },
];
