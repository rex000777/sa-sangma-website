import { 
  Armchair, BedDouble, DoorOpen, Layers, 
  Proportions, GalleryHorizontal, Fence, Award, 
  CheckCircle2, Star, Wrench, Package, Building2 
} from "lucide-react";

export const NAV_LINKS = [
  { label: "Home", id: "home" },
  { label: "Furniture", id: "furniture" },
  { label: "Hardware", id: "hardware" },
  { label: "About", id: "about" },
  { label: "Contact", id: "contact" },
];

export const PRODUCTS = [
  { name: "Sofa", cat: "furniture", Icon: Armchair, desc: "All styles — L-shape, 3-seater, recliner & custom designs." },
  { name: "Bed", cat: "furniture", Icon: BedDouble, desc: "King, queen, single & custom wooden bed frames." },
  { name: "Chair", cat: "furniture", Icon: Armchair, desc: "Dining, lounge & decorative wooden chairs." },
  { name: "Table", cat: "furniture", Icon: Proportions, desc: "Dining, study, centre & side tables in all sizes." },
  { name: "Alna", cat: "furniture", Icon: Layers, desc: "Wardrobes, storage almirahs & custom cabinets." },
  { name: "Wooden Doors", cat: "hardware", Icon: DoorOpen, desc: "Solid wood doors crafted for all room types." },
  { name: "Glass & Mirrors", cat: "hardware", Icon: GalleryHorizontal, desc: "Window, door, building, decorative & mirror glass." },
  { name: "Plywood", cat: "hardware", Icon: Fence, desc: "All grades of plywood for construction & interiors." },
];

export const STRENGTHS = [
  { Icon: Award, title: "15+ Years Experience", desc: "Established in 2013, consistently serving Kharkutta Bazar with quality products." },
  { Icon: CheckCircle2, title: "Customer First", desc: "Every customer is treated with care, patience and honesty — always." },
  { Icon: Star, title: "Fair Pricing", desc: "Quality products at straightforward, competitive prices. No hidden costs." },
  { Icon: Wrench, title: "Custom Orders", desc: "Skilled craftsmen build furniture to your exact specifications." },
  { Icon: Package, title: "Wide Product Range", desc: "Furniture and hardware under one roof — sofas to plywood." },
  { Icon: Building2, title: "Trusted Local Business", desc: "A family business rooted in the Kharkutta community since 2013." },
];

export const MILESTONES = [
  { year: "2013", label: "Founded in Kharkutta Bazar", note: "Opened as a dedicated wooden furniture showroom serving the local community." },
  { year: "Later", label: "Sangma Hardware Launched", note: "Expanded into doors, glass and plywood to serve builders and homeowners." },
  { year: "Today", label: "15+ Years of Trusted Service", note: "Continuing to serve homeowners, builders and families across the region." },
];