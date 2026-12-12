import type { ServiceSlug } from "../../services";

export const content = {
  "custom-software-development": {
    description: "Replace manual handoffs with custom software for approvals, inventory and reporting. Nexfound builds around your team's workflow and existing systems.",
    intro: "When a single order takes three spreadsheets and a dozen messages, it’s time to bring the work together. We build software around the way your team actually operates.",
    example: "Purchase approvals",
    reference: "PO–1048 · 24 office chairs",
    steps: [
      ["Draft", "A team lead checks the quantity and sends the purchase request to finance.", "Send for review"],
      ["In review", "Finance can see the request and the remaining budget in one place.", "Approve purchase"],
      ["Approved", "The buyer can issue the order. The decision stays on the record for the next audit.", "Try again"],
    ],
    heading: "Where is work getting stuck?",
    cases: [
      ["Sales follow-up", "Build a custom CRM that assigns each enquiry to a rep, tracks the last conversation and flags overdue follow-ups."],
      ["Inventory control", "Connect orders to stock levels in your ERP so the warehouse sees what is reserved, available or due for reorder."],
      ["Document processing", "Extract fields from incoming invoices with AI and send uncertain matches to a person for review before posting."],
    ],
    faq: [
      ["Can we keep our current accounting or ERP system?", "Yes, if it supports the data exchange you need. We check API access, permissions and export formats before quoting. A scheduled import can work when a live connection isn’t available."],
      ["What happens to our existing spreadsheets?", "We agree on which records to keep, map the columns and test a sample import. Your team can compare totals and flag duplicates before switching over."],
      ["Can we start with a single department?", "Yes. Pick one recurring task, its owner and the result you want to improve. We can build that workflow first and use feedback from the team to plan the next release."],
    ],
  },
  "mobile-app-development": {
    description: "Build an iOS or Android app with Nexfound. Plan your first release, test core flows on real devices and publish through your own store accounts.",
    intro: "Give customers and field teams a quicker way to get things done on the move. We design and build iOS and Android apps around the tasks people repeat most.",
    example: "Field service app",
    reference: "Visit 08 · Equipment check",
    steps: [
      ["Scheduled", "A technician opens the day’s work order before entering a basement with no signal.", "Start visit"],
      ["Offline", "The checklist is complete. The app can save it on the phone until the connection returns.", "Save on device"],
      ["Sync pending", "The technician is back online. The saved report is ready to send to the office.", "Sync report"],
      ["Synced", "The dispatcher sees the completed visit. The technician can move on to the next job.", "Try again"],
    ],
    heading: "What makes an app worth installing?",
    cases: [
      ["Bookings on the go", "Let customers reserve a slot, add it to their calendar and reschedule from a reminder without calling your team."],
      ["Work in the field", "Give crews access to job details, camera uploads and offline checklists even when coverage drops."],
      ["Repeat purchases", "Help returning customers reorder a favourite item, confirm delivery details and track the order from their phone."],
    ],
    faq: [
      ["Should we launch on Android or iOS first?", "Start with the devices your customers use. If you need both platforms, we compare a shared codebase with native development based on performance, hardware access and budget."],
      ["Can the app work offline?", "We can store selected records and actions on the device. Before building, we agree on what stays available offline and what happens if two people edit the same record."],
      ["Who handles app store submission?", "You own the developer accounts. We can include test builds, store listings and submission assistance in your scope. Apple and Google control approval and review times."],
    ],
  },
  "web-app-development": {
    description: "Nexfound develops browser-based SaaS products, customer portals and marketplaces with secure sign-in, payments and role-based access.",
    intro: "Turn a browser into a workspace for your customers. We build web apps where people can manage an account, book a service or collaborate with a team from any device.",
    example: "Client review portal",
    reference: "Design proof · Version 03",
    steps: [
      ["Private draft", "A designer uploads a new proof. Only the internal team can see it until they invite the client.", "Share with client"],
      ["Awaiting feedback", "The client opens the link, checks the latest version and signs off in the portal.", "Approve proof"],
      ["Ready for delivery", "The team sees the approved version and can release the final files to the client.", "Try again"],
    ],
    heading: "What should people be able to do online?",
    cases: [
      ["Customer portals", "Give each client a private space to upload files, track progress and approve work without searching through email."],
      ["SaaS products", "Let teams create workspaces, invite colleagues and manage subscriptions while keeping each organisation’s data separate."],
      ["Marketplaces", "Connect buyers and providers with searchable listings, booking requests and a dashboard for handling cancellations."],
    ],
    faq: [
      ["Can the app sit alongside our current website?", "Yes. You can keep your marketing site and run the app on a subdomain such as app.example.com. We can also assess whether your current sign-in system can be reused."],
      ["How do you handle different user permissions?", "We map what each role can see and change, then enforce those rules on the server. For example, a client can approve their own proof while a team lead can manage multiple accounts."],
      ["Can we add subscriptions later?", "Yes. If payments are planned, we can account for plan limits and account ownership early, then add checkout and billing once the core product is ready."],
    ],
  },
} as const satisfies Record<ServiceSlug, unknown>;
