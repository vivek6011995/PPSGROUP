import type { ListingProperties } from "./components/home/ListingPropertiesSection";

type ListingSeed = {
  title: string;
  location: string;
  price: string;
  status: string;
  bedrooms: number;
  bathrooms: number;
  areaSqFt: number;
  image: string;
};

type CategoryListingPage = {
  title: string;
  description: string;
  eyebrow: string;
  heading: string;
  properties: ListingProperties[];
};

function createProperties(
  category: string,
  listings: ListingSeed[],
): ListingProperties[] {
  return listings.map(({ image, ...listing }) => ({
    ...listing,
    category,
    images: [`/assets/img/popular/${image}`],
  }));
}

function createPage(
  title: string,
  description: string,
  eyebrow: string,
  heading: string,
  category: string,
  listings: ListingSeed[],
): CategoryListingPage {
  return {
    title,
    description,
    eyebrow,
    heading,
    properties: createProperties(category, listings),
  };
}

export const categoryListingPages: Record<string, CategoryListingPage> = {
  apartment: createPage(
    "Apartment",
    "Explore apartment listings from PPS Group of Reality.",
    "Find your next apartment",
    "Apartments for Sale",
    "cat1",
    [
      { title: "Parkside Apartment", location: "Sector 75, Noida", price: "₹81 Lakh", status: "For Sale", bedrooms: 3, bathrooms: 2, areaSqFt: 1450, image: "popular-1-1.jpg" },
      { title: "Skyline Residence", location: "Sector 137, Noida", price: "₹1.04 Cr", status: "For Sale", bedrooms: 3, bathrooms: 2, areaSqFt: 1620, image: "popular-1-2.jpg" },
      { title: "Willow Heights", location: "Sector 50, Noida", price: "₹65 Lakh", status: "For Sale", bedrooms: 2, bathrooms: 2, areaSqFt: 1180, image: "popular-1-3.jpg" },
    ],
  ),
  "builder-flats": createPage(
    "Builder Flats",
    "Browse builder-flat listings from PPS Group of Reality.",
    "Homes with independent-floor living",
    "Builder Flats",
    "cat1",
    [
      { title: "Maple Builder Floor", location: "Sector 41, Noida", price: "₹91 Lakh", status: "For Sale", bedrooms: 3, bathrooms: 2, areaSqFt: 1550, image: "popular-1-4.jpg" },
      { title: "Corner Builder Flat", location: "Indirapuram, Ghaziabad", price: "₹68 Lakh", status: "For Sale", bedrooms: 3, bathrooms: 2, areaSqFt: 1320, image: "popular-1-5.jpg" },
      { title: "Terrace Builder Flat", location: "Sector 15, Noida", price: "₹79 Lakh", status: "For Sale", bedrooms: 3, bathrooms: 3, areaSqFt: 1480, image: "popular-1-6.jpg" },
    ],
  ),
  "land-plot": createPage(
    "Land / Plot",
    "Explore land and plot listings from PPS Group of Reality.",
    "Room to build what's next",
    "Land and Plots",
    "cat3",
    [
      { title: "Green Valley Plot", location: "Yamuna Expressway", price: "₹35 Lakh", status: "For Sale", bedrooms: 0, bathrooms: 0, areaSqFt: 1800, image: "popular-1-7.jpg" },
      { title: "Corner Residential Plot", location: "Greater Noida", price: "₹56 Lakh", status: "For Sale", bedrooms: 0, bathrooms: 0, areaSqFt: 2400, image: "popular-1-8.jpg" },
      { title: "Investment Plot", location: "Noida Extension", price: "₹46 Lakh", status: "For Sale", bedrooms: 0, bathrooms: 0, areaSqFt: 2000, image: "popular-1-9.jpg" },
    ],
  ),
  townhouse: createPage(
    "Townhouse",
    "Browse townhouse listings from PPS Group of Reality.",
    "Space for every part of life",
    "Townhouses",
    "cat1",
    [
      { title: "Cedar Row House", location: "Sector 78, Noida", price: "₹1.54 Cr", status: "For Sale", bedrooms: 4, bathrooms: 3, areaSqFt: 2100, image: "popular-1-10.jpg" },
      { title: "Park Lane Townhome", location: "Greater Noida West", price: "₹1.43 Cr", status: "For Sale", bedrooms: 3, bathrooms: 3, areaSqFt: 1920, image: "popular-1-11.jpg" },
      { title: "Garden Court Townhouse", location: "Sector 150, Noida", price: "₹1.78 Cr", status: "For Sale", bedrooms: 4, bathrooms: 3, areaSqFt: 2350, image: "popular-1-12.jpg" },
    ],
  ),
  penthouse: createPage(
    "Penthouse",
    "Explore penthouse listings from PPS Group of Reality.",
    "Elevated homes and open views",
    "Penthouses",
    "cat1",
    [
      { title: "Sky Terrace Penthouse", location: "Sector 94, Noida", price: "₹2.78 Cr", status: "For Sale", bedrooms: 4, bathrooms: 4, areaSqFt: 2850, image: "popular-2-1.jpg" },
      { title: "The Horizon Residence", location: "Sector 128, Noida", price: "₹3.40 Cr", status: "For Sale", bedrooms: 5, bathrooms: 4, areaSqFt: 3200, image: "popular-2-2.jpg" },
      { title: "Crown View Penthouse", location: "Sector 150, Noida", price: "₹3.11 Cr", status: "For Sale", bedrooms: 4, bathrooms: 3, areaSqFt: 2950, image: "popular-2-3.jpg" },
    ],
  ),
  cottage: createPage(
    "Cottage",
    "Browse cottage listings from PPS Group of Reality.",
    "Quiet spaces with room to unwind",
    "Cottages",
    "cat4",
    [
      { title: "Meadow Cottage", location: "Noida outskirts", price: "₹1.20 Cr", status: "For Sale", bedrooms: 3, bathrooms: 2, areaSqFt: 1720, image: "popular-2-4.jpg" },
      { title: "Willow Creek Retreat", location: "Greater Noida", price: "₹1.39 Cr", status: "For Sale", bedrooms: 3, bathrooms: 2, areaSqFt: 1900, image: "popular-1-5.jpg" },
      { title: "Garden Cottage", location: "Sector 150, Noida", price: "₹1.10 Cr", status: "For Sale", bedrooms: 2, bathrooms: 2, areaSqFt: 1480, image: "popular-1-9.jpg" },
    ],
  ),
  kawasaki: createPage(
    "Kawasaki",
    "Explore Kawasaki property listings from PPS Group of Reality.",
    "Selected homes and investment spaces",
    "Kawasaki Properties",
    "cat1",
    [
      { title: "Kawasaki Garden Residence", location: "Kawasaki Collection", price: "₹1.89 Cr", status: "For Sale", bedrooms: 3, bathrooms: 2, areaSqFt: 1760, image: "popular-1-6.jpg" },
      { title: "Kawasaki Courtyard Home", location: "Kawasaki Collection", price: "₹2.20 Cr", status: "For Sale", bedrooms: 4, bathrooms: 3, areaSqFt: 2240, image: "popular-2-1.jpg" },
      { title: "Kawasaki View Apartment", location: "Kawasaki Collection", price: "₹1.64 Cr", status: "For Sale", bedrooms: 2, bathrooms: 2, areaSqFt: 1390, image: "popular-2-4.jpg" },
    ],
  ),
  "industrial-property": createPage(
    "Industrial Property",
    "Explore industrial property listings from PPS Group of Reality.",
    "Practical spaces for business",
    "Industrial Properties",
    "cat2",
    [
      { title: "Logistics Warehouse", location: "Ecotech, Greater Noida", price: "₹4.32 Cr", status: "For Sale", bedrooms: 0, bathrooms: 2, areaSqFt: 12500, image: "popular-1-7.jpg" },
      { title: "Industrial Unit 24", location: "Sector 80, Noida", price: "₹3.20 Cr", status: "For Sale", bedrooms: 0, bathrooms: 2, areaSqFt: 8400, image: "popular-1-8.jpg" },
      { title: "Manufacturing Estate", location: "Surajpur, Greater Noida", price: "₹5.73 Cr", status: "For Sale", bedrooms: 0, bathrooms: 3, areaSqFt: 18200, image: "popular-1-10.jpg" },
    ],
  ),
  "flats-buy": createPage(
    "Flats Buy",
    "Find flats available to buy with PPS Group of Reality.",
    "A clearer way to find your home",
    "Flats to Buy",
    "cat1",
    [
      { title: "Ready-to-Move Flat", location: "Sector 76, Noida", price: "₹87 Lakh", status: "For Sale", bedrooms: 3, bathrooms: 2, areaSqFt: 1510, image: "popular-1-2.jpg" },
      { title: "New Launch Residence", location: "Sector 137, Noida", price: "₹74 Lakh", status: "For Sale", bedrooms: 2, bathrooms: 2, areaSqFt: 1240, image: "popular-1-4.jpg" },
      { title: "Family Apartment", location: "Greater Noida West", price: "₹1.06 Cr", status: "For Sale", bedrooms: 3, bathrooms: 3, areaSqFt: 1780, image: "popular-1-11.jpg" },
    ],
  ),
  "flat-rent": createPage(
    "Flat Rent",
    "Find flats for rent with PPS Group of Reality.",
    "Rental homes for your next move",
    "Flats for Rent",
    "cat1",
    [
      { title: "Furnished City Flat", location: "Sector 50, Noida", price: "₹18,500 / month", status: "For Rent", bedrooms: 2, bathrooms: 2, areaSqFt: 1180, image: "popular-1-3.jpg" },
      { title: "Park View Rental", location: "Sector 78, Noida", price: "₹22,000 / month", status: "For Rent", bedrooms: 3, bathrooms: 2, areaSqFt: 1490, image: "popular-1-6.jpg" },
      { title: "Bright Corner Apartment", location: "Sector 137, Noida", price: "₹16,500 / month", status: "For Rent", bedrooms: 2, bathrooms: 1, areaSqFt: 990, image: "popular-2-2.jpg" },
    ],
  ),
  "flat-resale": createPage(
    "Flat Resale",
    "Browse resale flats with PPS Group of Reality.",
    "Pre-owned homes, thoughtfully selected",
    "Flats for Resale",
    "cat1",
    [
      { title: "Owner-listed 3 BHK", location: "Sector 45, Noida", price: "₹98 Lakh", status: "Resale", bedrooms: 3, bathrooms: 2, areaSqFt: 1580, image: "popular-1-5.jpg" },
      { title: "Renovated Park Apartment", location: "Sector 93, Noida", price: "₹1.18 Cr", status: "Resale", bedrooms: 3, bathrooms: 3, areaSqFt: 1760, image: "popular-1-12.jpg" },
      { title: "Compact City Home", location: "Sector 62, Noida", price: "₹63 Lakh", status: "Resale", bedrooms: 2, bathrooms: 1, areaSqFt: 1050, image: "popular-2-3.jpg" },
    ],
  ),
  "flat-interior-design": createPage(
    "Flat Interior Design",
    "Explore flat interior design projects and consultation options.",
    "Spaces shaped around your routine",
    "Interior Design Projects",
    "cat1",
    [
      { title: "Warm Minimal Apartment", location: "Design portfolio, Noida", price: "Request a quote", status: "Design project", bedrooms: 2, bathrooms: 2, areaSqFt: 1120, image: "popular-1-1.jpg" },
      { title: "Contemporary Family Flat", location: "Design portfolio, Noida", price: "Request a quote", status: "Design project", bedrooms: 3, bathrooms: 2, areaSqFt: 1580, image: "popular-1-9.jpg" },
      { title: "Natural Light Penthouse", location: "Design portfolio, Noida", price: "Request a quote", status: "Design project", bedrooms: 4, bathrooms: 3, areaSqFt: 2400, image: "popular-2-4.jpg" },
    ],
  ),
};
