export interface ProjectData {
  slug: string;
  title: string;
  client: string;
  location: string;
  venue: string;
  areaSize: string;
  year: string;
  heroImage: string;
  galleryImages: string[];
  challenge: string;
  executionDetails: string;
  results: string;
  category: "Custom Stalls" | "Double Decker" | "Turnkey Solutions" | "3D Renders";
  tag: string;
}

// Legacy case studies removed — portfolio is now served from lib/portfolioData.ts
export const projectsData: ProjectData[] = [];
