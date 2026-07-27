export type PropertyStatus = "For Sale" | "For Rent" | "Short Let" | "Investment" | "Sold" | "Pending";

export type PropertyType =
  | "House"
  | "Villa"
  | "Apartment"
  | "Penthouse"
  | "Land"
  | "Commercial"
  | "Office"
  | "Warehouse"
  | "Short Let";

export type PropertyCategory =
  | "Houses"
  | "Apartments"
  | "Villas"
  | "Lands"
  | "Commercial"
  | "Offices"
  | "Warehouses"
  | "Luxury Homes"
  | "Short Lets"
  | "Investment Properties";

export interface Property {
  id: string;
  title: string;
  subtitle?: string;
  description: string;
  priceUSD: number;
  originalPriceUSD?: number;
  status: PropertyStatus;
  type: PropertyType;
  category: PropertyCategory;
  bedrooms: number;
  bathrooms: number;
  toilets?: number;
  garages: number;
  floors?: number;
  landSizeSqft: number;
  buildingSizeSqft: number;
  yearBuilt: number;
  address: string;
  city: string;
  stateRegion: string;
  country: string;
  postalCode?: string;
  lat: number;
  lng: number;
  features: string[];
  amenities: string[];
  images: string[];
  videoUrl?: string;
  virtualTourUrl?: string;
  floorPlanUrl?: string;
  agentId: string;
  isFeatured: boolean;
  isPopular?: boolean;
  createdDate: string;
  rating: number;
  reviewsCount: number;
  viewsCount: number;
  nearbyPlaces?: {
    schools?: string;
    hospitals?: string;
    shopping?: string;
    airports?: string;
  };
}

export type AgentStatus = "Pending" | "Approved" | "Rejected";

export interface AgentApplication {
  id: string;
  fullName: string;
  email: string;
  phone: string;
  whatsapp: string;
  agencyOrBrokerage?: string;
  licenseNumber: string;
  experienceYears: number;
  locationsCovered: string[];
  specialty: string;
  photoUrl?: string;
  bio: string;
  agreedToTerms: boolean;
  agreedToSOP: boolean;
  digitalSignature: string;
  submissionDate: string;
  status: AgentStatus;
  rejectionReason?: string;
  commissionSplitPct: number; // e.g. 70
}

export interface Agent {
  id: string;
  name: string;
  position: string;
  phone: string;
  whatsapp: string;
  email: string;
  photo: string;
  bio: string;
  experienceYears: number;
  rating: number;
  activeListingsCount: number;
  totalTransactionsCount: number;
  locationsCovered: string[];
  licenseNumber?: string;
  commissionSplitPct?: number;
  status?: AgentStatus;
  socialLinks?: {
    linkedin?: string;
    instagram?: string;
    twitter?: string;
    facebook?: string;
  };
}

export interface BlogPost {
  id: string;
  title: string;
  slug: string;
  category: string;
  snippet: string;
  content: string;
  image: string;
  author: {
    name: string;
    role: string;
    avatar: string;
  };
  publishDate: string;
  readTime: string;
  tags: string[];
}

export interface Inquiry {
  id: string;
  propertyId: string;
  propertyTitle: string;
  clientName: string;
  clientEmail: string;
  clientPhone: string;
  message: string;
  date: string;
  status: "New" | "In Progress" | "Closed";
}

export interface Appointment {
  id: string;
  propertyId: string;
  propertyTitle: string;
  clientName: string;
  clientEmail: string;
  clientPhone: string;
  date: string;
  time: string;
  type: "In-Person Inspection" | "Virtual Live Tour" | "Advisory Call";
  status: "Confirmed" | "Pending" | "Completed" | "Cancelled";
}

export interface User {
  id: string;
  name: string;
  email: string;
  phone?: string;
  avatar?: string;
  role: "user" | "agent" | "admin";
  savedPropertyIds: string[];
  recentlyViewedIds: string[];
  documents?: { id: string; name: string; date: string; size: string; status: string }[];
}

export interface FilterState {
  search: string;
  status: string; // 'All' | PropertyStatus
  type: string; // 'All' | PropertyType
  category: string; // 'All' | PropertyCategory
  city: string; // 'All' | City Name
  priceMin: number;
  priceMax: number;
  bedrooms: string; // 'Any' | '1+' | '2+' | '3+' | '4+' | '5+'
  bathrooms: string;
  amenities: string[];
  sortBy: "newest" | "price-low" | "price-high" | "most-viewed" | "featured";
}

export type Currency = "USD" | "NGN" | "EUR" | "GBP";

export interface CurrencyConfig {
  code: Currency;
  symbol: string;
  rateFromUSD: number; // e.g. 1 USD = 1520 NGN, 0.92 EUR, 0.78 GBP
}

export interface Review {
  id: string;
  authorName: string;
  authorRole: string;
  authorPhoto: string;
  rating: number;
  comment: string;
  propertyTitle?: string;
  date: string;
}

export interface SaleTransaction {
  id: string;
  propertyTitle: string;
  buyerName: string;
  salePriceUSD: number;
  commissionRatePct: number; // e.g. 5%
  totalCommissionUSD: number;
  agentSplitPct: number; // e.g. 70% agent, 30% agency
  agentCommissionUSD: number;
  agencyNetUSD: number;
  agentName: string;
  agentId: string;
  closingDate: string;
  status: "Completed" | "Pending Escrow" | "Under Contract" | "Cancelled";
  paymentReference?: string;
}

