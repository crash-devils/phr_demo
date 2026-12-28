// Static content for the PHR website concept. Kept as plain data so it can map
// onto WordPress post types / fields later. Facts come from boldnewheights.org;
// anything not verified there is marked illustrative.
import gatheringImg from "@/assets/phr-community-gathering.jpg";
import muralImg from "@/assets/phr-mural.jpg";
import groundbreakingImg from "@/assets/phr-groundbreaking.jpg";
import aerialImg from "@/assets/phr-aerial.jpg";
import announcementImg from "@/assets/phr-announcement.jpg";

export const LINKS = {
  official: "https://boldnewheights.org/",
  rfp: "https://boldnewheights.org/rfp-website/",
  donate: "https://boldnewheights.networkforgood.com/projects/30977-phr-website",
  contact: "https://boldnewheights.org/contact/",
  summit: "https://boldnewheights.org/impact-summit/",
  housing: "https://boldnewheights.org/housing-development/",
  collectiveImpact: "https://boldnewheights.org/how-we-work/",
  events: "https://boldnewheights.org/events/",
  news: "https://boldnewheights.org/news/",
  rentals:
    "https://www.myhousingsearch.com/dbh/SearchHousingSubmit.html?ch=MARY&text_search=21215&city_id=48369&zipcode=21215&zipcode_id=50698&type=rental",
  homesForSale: "https://www.redfin.com/zipcode/21215",
} as const;

export const NAV = [
  { to: "/", label: "Home" },
  { to: "/impact", label: "Our Impact" },
  { to: "/impact/housing", label: "Housing" },
  { to: "/community", label: "Community Hub" },
] as const;

export type Photo = { src: string; alt: string; caption: string };

// All photos are PHR's own, taken from boldnewheights.org and shown here only to
// preview this proposal. Captions say where PHR published each one.
const COURTESY = "Photo: Park Heights Renaissance, shown for this proposal preview.";

export const PHOTOS = {
  community: {
    src: gatheringImg,
    alt: "A very large crowd of Park Heights residents of all ages fills a tree-lined street at an outdoor community event, with tents and apartment buildings behind them.",
    caption: `Community gathering, as published on PHR’s homepage. ${COURTESY}`,
  },
  mural: {
    src: muralImg,
    alt: "People gather on the sidewalk in front of a large, colorful mural with a portrait and the words “Our Responsibility”.",
    caption: `Mural gathering, as published on PHR’s homepage. ${COURTESY}`,
  },
  groundbreaking: {
    src: groundbreakingImg,
    alt: "Nine people in white hard hats toss shovels of soil into the air at a housing groundbreaking ceremony.",
    caption: `Groundbreaking, as published on PHR’s Housing Development page. ${COURTESY}`,
  },
  aerial: {
    src: aerialImg,
    alt: "Aerial view down a tree-lined Park Heights street with rows of rowhouses on both sides and green neighborhoods stretching to the horizon.",
    caption: `Aerial view, as published on PHR’s Housing Development page. ${COURTESY}`,
  },
  announcement: {
    src: announcementImg,
    alt: "An audience seated in rows of red chairs applauds during a community announcement event.",
    caption: `Gillis Memorial announcement, 2026, as published on PHR’s Impact Summit page. ${COURTESY}`,
  },
} satisfies Record<string, Photo>;

export type AreaId = "wellness" | "education" | "workforce" | "housing" | "leadership" | "business";

export type ImpactArea = { id: AreaId; name: string; team: string; summary: string };

// Six areas and team names verified from PHR's Collective Impact page.
export const IMPACT_AREAS: readonly ImpactArea[] = [
  {
    id: "wellness",
    name: "Community Wellness & Safety",
    team: "Community Wellness & Safety Collaborative",
    summary:
      "Connecting families to wellness resources and healthcare access, and transforming open green spaces to build trust and safety.",
  },
  {
    id: "education",
    name: "Education",
    team: "Education / Out-of-School Time Network",
    summary:
      "Supporting students and families through quality out-of-school time activities, attendance and parent engagement.",
  },
  {
    id: "workforce",
    name: "Workforce Development",
    team: "Workforce Development Coalition",
    summary:
      "Helping residents reach job training and employment, alongside partners offering career readiness and certifications.",
  },
  {
    id: "housing",
    name: "Housing",
    team: "Developer’s Network",
    summary:
      "Coordinating strategic development that prioritizes community benefit, design standards and long-term growth.",
  },
  {
    id: "leadership",
    name: "Community Leadership",
    team: "Community Leadership & Advocacy Council",
    summary:
      "Supporting residents to lead, advocate and shape neighborhood decisions and improvement plans.",
  },
  {
    id: "business",
    name: "Local Business & Economic Development",
    team: "Business & Main Streets Program",
    summary:
      "Strengthening local businesses and revitalizing commercial corridors through the Park Heights Main Street designation.",
  },
];

export const YEARS = [2024, 2025, 2026] as const;
export type Year = (typeof YEARS)[number];

export type Metric = {
  id: string;
  areaId: AreaId;
  label: string;
  unit: string;
  values: Record<Year, number>;
  source: string;
};

export const SAMPLE_SOURCE = "Sample value — placeholder for PHR Data & Performance Team input";

// ILLUSTRATIVE DATA ONLY. These numbers are invented to demonstrate the layout
// and are not PHR results.
export const SAMPLE_METRICS: readonly Metric[] = [
  { id: "wel-1", areaId: "wellness", label: "Wellness events hosted", unit: "events", values: { 2024: 18, 2025: 24, 2026: 31 }, source: SAMPLE_SOURCE },
  { id: "wel-2", areaId: "wellness", label: "Green spaces activated", unit: "sites", values: { 2024: 4, 2025: 6, 2026: 9 }, source: SAMPLE_SOURCE },
  { id: "edu-1", areaId: "education", label: "Students in out-of-school programs", unit: "students", values: { 2024: 120, 2025: 150, 2026: 185 }, source: SAMPLE_SOURCE },
  { id: "edu-2", areaId: "education", label: "Family engagement sessions", unit: "sessions", values: { 2024: 10, 2025: 14, 2026: 16 }, source: SAMPLE_SOURCE },
  { id: "wrk-1", areaId: "workforce", label: "Residents connected to training", unit: "residents", values: { 2024: 60, 2025: 85, 2026: 110 }, source: SAMPLE_SOURCE },
  { id: "wrk-2", areaId: "workforce", label: "Employer partners engaged", unit: "partners", values: { 2024: 8, 2025: 12, 2026: 15 }, source: SAMPLE_SOURCE },
  { id: "hou-1", areaId: "housing", label: "Housing units in the pipeline", unit: "units", values: { 2024: 90, 2025: 140, 2026: 175 }, source: SAMPLE_SOURCE },
  { id: "hou-2", areaId: "housing", label: "Homeownership workshops", unit: "workshops", values: { 2024: 6, 2025: 9, 2026: 12 }, source: SAMPLE_SOURCE },
  { id: "led-1", areaId: "leadership", label: "Residents in leadership cohorts", unit: "residents", values: { 2024: 25, 2025: 40, 2026: 55 }, source: SAMPLE_SOURCE },
  { id: "led-2", areaId: "leadership", label: "Community meetings convened", unit: "meetings", values: { 2024: 12, 2025: 16, 2026: 20 }, source: SAMPLE_SOURCE },
  { id: "biz-1", areaId: "business", label: "Businesses receiving support", unit: "businesses", values: { 2024: 30, 2025: 45, 2026: 62 }, source: SAMPLE_SOURCE },
  { id: "biz-2", areaId: "business", label: "Corridor improvement projects", unit: "projects", values: { 2024: 3, 2025: 5, 2026: 8 }, source: SAMPLE_SOURCE },
];

export type ResourceCategory = "housing" | "education" | "employment" | "wellness";

export const RESOURCE_CATEGORIES: readonly { id: ResourceCategory; label: string; blurb: string }[] = [
  { id: "housing", label: "Housing", blurb: "Renting, buying and housing development." },
  { id: "education", label: "Education", blurb: "Students, families and out-of-school time." },
  { id: "employment", label: "Employment", blurb: "Training, careers and local business." },
  { id: "wellness", label: "Wellness", blurb: "Health, safety and green spaces." },
];

export type Resource = {
  id: string;
  category: ResourceCategory;
  title: string;
  description: string;
  kind: "verified" | "illustrative";
  href?: string;
  sourceLabel?: string;
};

export const RESOURCES: readonly Resource[] = [
  { id: "r1", category: "housing", title: "Find available rental housing", description: "Search rental listings in the 21215 ZIP code.", kind: "verified", href: LINKS.rentals, sourceLabel: "MyHousingSearch — linked from PHR’s housing page" },
  { id: "r2", category: "housing", title: "Find homes for sale", description: "Browse homes for sale in the 21215 ZIP code.", kind: "verified", href: LINKS.homesForSale, sourceLabel: "Redfin — linked from PHR’s housing page" },
  { id: "r3", category: "housing", title: "PHR housing development overview", description: "PHR’s own summary of housing projects it has initiated, supported or co-developed.", kind: "verified", href: LINKS.housing, sourceLabel: "boldnewheights.org" },
  { id: "r4", category: "education", title: "Beyond the Classroom: school closures and communities", description: "A PHR news article on how school closures and building reuse affect neighborhoods.", kind: "verified", href: "https://boldnewheights.org/beyond-the-classroom-exploring-the-impact-of-school-closures-on-communities/", sourceLabel: "PHR News, Dec 14, 2026" },
  { id: "r5", category: "education", title: "Out-of-school time program directory", description: "Example of a searchable listing of after-school and summer programs.", kind: "illustrative" },
  { id: "r6", category: "employment", title: "Workforce Development Coalition", description: "How PHR and partners connect residents to job training and career pathways.", kind: "verified", href: LINKS.collectiveImpact, sourceLabel: "PHR Collective Impact page" },
  { id: "r7", category: "employment", title: "Job training and certification listings", description: "Example of a partner-maintained list of training opportunities.", kind: "illustrative" },
  { id: "r8", category: "employment", title: "Business & Main Streets Program", description: "PHR manages the Park Heights Main Street designation to support local businesses.", kind: "verified", href: LINKS.collectiveImpact, sourceLabel: "PHR Collective Impact page" },
  { id: "r9", category: "wellness", title: "Community Wellness & Safety Collaborative", description: "How partners connect families to wellness resources and healthcare access.", kind: "verified", href: LINKS.collectiveImpact, sourceLabel: "PHR Collective Impact page" },
  { id: "r10", category: "wellness", title: "Neighborhood wellness calendar", description: "Example of a calendar for health screenings, healing circles and green-space events.", kind: "illustrative" },
];

export const SUMMIT = {
  title: "Park Heights Impact Summit",
  tagline: "Celebrating 20 years since the adoption of the Park Heights Master Plan",
  dates: "January 28–29, 2027",
  shortDates: "Jan 28–29",
  year: "2027",
  time: "Summit times: 8 AM – 6 PM",
  venue: "DoubleTree by Hilton Baltimore North, 1726 Reisterstown Road, Pikesville, MD 21208",
  href: LINKS.summit,
} as const;

// Headlines verified on the PHR homepage (Dec 2026). They link to the official site.
export const NEWS = [
  { date: "Dec 14, 2026", tag: "PHR News", title: "Beyond the Classroom: Exploring the Impact of School Closures on Communities", href: "https://boldnewheights.org/beyond-the-classroom-exploring-the-impact-of-school-closures-on-communities/" },
  { date: "Dec 11, 2026", tag: "Community News", title: "Christmas with Calais: Giving Back to Park Heights Students", href: "https://boldnewheights.org/christmas-with-calais-giving-back-to-park-heights-students/" },
  { date: "Oct 29, 2026", tag: "Community News", title: "Supporting Homes, Opportunity, and Stronger Communities at the NHP Foundation Gala", href: "https://boldnewheights.org/supporting-homes-opportunity-and-stronger-communities-at-the-nhp-foundation-gala/" },
] as const;

export function pageMeta(title: string, description: string) {
  const full = `${title} · PHR Website Concept`;
  return [
    { title: full },
    { name: "description", content: description },
    { property: "og:title", content: full },
    { property: "og:description", content: description },
    { property: "og:type", content: "website" },
    { name: "twitter:card", content: "summary_large_image" },
  ];
}
