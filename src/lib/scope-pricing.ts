export type SoftwareType =
  | "focused-tool"
  | "customer-app"
  | "mobile-app"
  | "marketplace";
export type LoginAccess = "none" | "user-accounts" | "multi-role";
export type PaymentType = "none" | "one-time" | "subscriptions";
export type ProjectStage = "idea" | "designs" | "rescue";

export interface EstimatorInput {
  softwareType: SoftwareType;
  loginAccess: LoginAccess;
  payments: PaymentType;
  stage: ProjectStage;
}

export interface EstimatorResult {
  summary: string;
  complexityLabel: string;
  v1Included: string[];
  v1Skipped: string[];
  stageNote?: string;
}

export function calculateScopeEstimate(input: EstimatorInput): EstimatorResult {
  const access = {
    none: "No login",
    "user-accounts": "Customer accounts",
    "multi-role": "Admin, team and customer access",
  }[input.loginAccess];
  const payments = {
    none: "No payments",
    "one-time": "One-time checkout",
    subscriptions: "Subscriptions",
  }[input.payments];
  const stage = {
    idea: "Idea stage",
    designs: "Designs ready",
    rescue: "Existing build",
  }[input.stage];
  const stageNote = {
    idea: "Start by mapping the main task your first users need to complete.",
    designs: "We’ll review your designs to confirm which screens are ready to build.",
    rescue: "We’ll review the existing code before recommending changes.",
  }[input.stage];

  const v1Included: string[] = [
    input.softwareType === "mobile-app"
      ? "iOS and Android mobile app ready for App Store & Play Store"
      : "Custom web app live on your own domain",
    "100% of code and hosting accounts in your name from Day 1",
    "Weekly working preview link to test real progress",
  ];

  if (input.loginAccess === "user-accounts") {
    v1Included.push("Secure user sign-in and private customer accounts");
  } else if (input.loginAccess === "multi-role") {
    v1Included.push("Separate views for you, your team, and your customers");
  }

  if (input.payments === "one-time") {
    v1Included.push("Direct UPI and card checkout into your bank account");
  } else if (input.payments === "subscriptions") {
    v1Included.push("Automated recurring billing and invoice receipts");
  }

  const v1Skipped: string[] =
    input.softwareType === "mobile-app"
      ? [
          "Complex offline-sync features unless your users have no internet",
          "Secondary analytics dashboards you can track in a spreadsheet first",
          "Complicated admin settings that slow down launch",
        ]
      : [
          "Separate iOS and Android app store builds until web demand is proven",
          "Secondary analytics dashboards you can track in a spreadsheet first",
          "Complicated admin settings that slow down launch",
        ];

  const complexityLabelMap: Record<SoftwareType, string> = {
    "focused-tool": "Focused Business Tool",
    "customer-app": "Customer Web App / Subscription Software",
    "mobile-app": "Mobile App (iOS & Android)",
    marketplace: "Multi-Role Platform / Marketplace",
  };

  return {
    summary: [complexityLabelMap[input.softwareType], access, payments, stage].join(" · "),
    complexityLabel: complexityLabelMap[input.softwareType],
    v1Included,
    v1Skipped,
    stageNote,
  };
}
