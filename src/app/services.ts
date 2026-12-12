export const services = [
  { slug: "custom-software-development", label: "Custom Software Development", platform: "Internal Business Tool" },
  { slug: "mobile-app-development", label: "Mobile App Development", platform: "Mobile App" },
  { slug: "web-app-development", label: "Web Application Development", platform: "Web App" },
  { slug: "crm-development", label: "CRM Development", platform: "Internal Business Tool" },
  { slug: "erp-development", label: "ERP Development", platform: "Internal Business Tool" },
  { slug: "saas-development", label: "SaaS Development", platform: "Web App" },
  { slug: "mvp-development", label: "MVP Development", platform: "Web App" },
  { slug: "ai-integration", label: "AI Integration", platform: "Internal Business Tool" },
  { slug: "business-automation", label: "Business Automation", platform: "Internal Business Tool" },
] as const;

export type ServiceSlug = (typeof services)[number]["slug"];
