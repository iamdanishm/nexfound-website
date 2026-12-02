export type CurrencyCode = "INR" | "USD";

export const CURRENCY_CONFIG: Record<
  CurrencyCode,
  { symbol: string; startingFloor: string; multiRoleFloor: string }
> = {
  INR: {
    symbol: "₹",
    startingFloor: "₹45,000",
    multiRoleFloor: "₹1,25,000",
  },
  USD: {
    symbol: "$",
    startingFloor: "$750",
    multiRoleFloor: "$2,000",
  },
};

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
  minInr: number;
  maxInr: number;
  budgetLabel: string;
  timelineLabel: string;
  complexityLabel: string;
  v1Included: string[];
  v1Skipped: string[];
  stageNote?: string;
}

function formatInr(amount: number): string {
  return `₹${amount.toLocaleString("en-IN")}`;
}

export function calculateScopeEstimate(input: EstimatorInput): EstimatorResult {
  let minInr = 45000;
  let maxInr = 65000;
  let minWeeks = 2;
  let maxWeeks = 3;

  // 1. Software Type
  if (input.softwareType === "customer-app") {
    minInr += 30000; // ₹75,000 base
    maxInr += 55000;
    minWeeks += 1;
    maxWeeks += 1;
  } else if (input.softwareType === "mobile-app") {
    minInr += 50000; // ₹95,000 base for iOS & Android
    maxInr += 90000;
    minWeeks += 2;
    maxWeeks += 3;
  } else if (input.softwareType === "marketplace") {
    minInr += 80000; // ₹1,25,000 base (matches multiRoleFloor)
    maxInr += 135000;
    minWeeks += 2;
    maxWeeks += 3;
  }

  // 2. Login & Access
  if (input.loginAccess === "user-accounts") {
    minInr += 10000;
    maxInr += 15000;
  } else if (input.loginAccess === "multi-role") {
    minInr += 25000;
    maxInr += 45000;
    maxWeeks += 1;
  }

  // 3. Payments
  if (input.payments === "one-time") {
    minInr += 10000;
    maxInr += 15000;
  } else if (input.payments === "subscriptions") {
    minInr += 20000;
    maxInr += 35000;
    maxWeeks += 1;
  }

  // 4. Current Stage
  let stageNote: string | undefined;
  if (input.stage === "designs") {
    minInr = Math.max(45000, minInr - 10000);
    maxInr = Math.max(55000, maxInr - 15000);
    minWeeks = Math.max(1, minWeeks - 1);
    maxWeeks = Math.max(2, maxWeeks - 1);
    stageNote = "Final screen designs save roughly 1 week of design work.";
  } else if (input.stage === "rescue") {
    minInr += 10000;
    maxInr += 25000;
    stageNote = "Includes an initial code audit and cleanup before adding new features.";
  }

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
    minInr,
    maxInr,
    budgetLabel: `${formatInr(minInr)} – ${formatInr(maxInr)}`,
    timelineLabel: `${minWeeks}–${maxWeeks} Weeks`,
    complexityLabel: complexityLabelMap[input.softwareType],
    v1Included,
    v1Skipped,
    stageNote,
  };
}
