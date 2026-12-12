export const services = [
  { slug: "custom-software-development", label: "Custom Software Development", platform: "Internal Business Tool" },
  { slug: "mobile-app-development", label: "Mobile App Development", platform: "Mobile App" },
  { slug: "web-app-development", label: "Web Application Development", platform: "Web App" },
] as const;

export type ServiceSlug = (typeof services)[number]["slug"];
