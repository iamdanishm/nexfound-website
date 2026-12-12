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
  "crm-development": {
    description: "Build a custom CRM for lead routing, sales follow-ups and account history. Connect your inbox and existing tools to the way your team sells.",
    intro: "Give every enquiry an owner and a next step. We build customer relationship management software around how your team qualifies leads, sends quotes and wins repeat business.",
    example: "Sales follow-up",
    reference: "Enquiry 024 · Product demo",
    steps: [
      ["New enquiry", "A buyer has requested a demo. Their email matches an existing account, so the account owner can pick it up.", "Assign to owner"],
      ["Assigned", "The rep sees the last conversation and the buyer’s preferred time. They can schedule the demo without asking for those details again.", "Schedule demo"],
      ["Demo booked", "The meeting appears on the account timeline. A follow-up task is due the next working day.", "Try again"],
    ],
    heading: "Where do leads fall through the cracks?",
    cases: [
      ["Lead routing", "Bring website enquiries and campaign leads into one queue. Route them by product or account and flag any that remain unassigned."],
      ["Quote follow-ups", "Track each proposal from the first draft to the signed version. Surface open quotes that need a call before they expire."],
      ["Account handovers", "Give a new account manager the customer’s purchase history, open issues and renewal dates in one view."],
    ],
    faq: [
      ["Can we move from spreadsheets or another CRM?", "We map contacts, companies and deals separately, agree on how to merge duplicates and check a test import against your original records."],
      ["Can sales reps keep their pipelines private?", "Yes. We can limit reps to their assigned accounts while giving team leads a view of the whole pipeline. We also set permissions for exports and reassignment."],
      ["Should we customise our current CRM first?", "If its existing rules and integrations cover most of your process, configuration may be enough. A custom build is worth considering when key steps still happen outside the system."],
    ],
  },
  "erp-development": {
    description: "Connect purchasing, stock and fulfilment with custom ERP development. Plan a phased rollout around your existing accounting system and operations.",
    intro: "When sales promises a delivery, the warehouse needs to know what to reserve. We build enterprise resource planning systems that connect orders, inventory and purchasing across teams.",
    example: "Stock reservation",
    reference: "Order 152 · 80 units",
    steps: [
      ["Order received", "The warehouse has 65 units available. Reserving them now keeps the same units from being promised twice.", "Reserve 65 units"],
      ["15 units short", "Purchasing can see the exact shortfall and the supplier linked to this item.", "Raise purchase order"],
      ["Awaiting delivery", "A purchase order for 15 units is open. Sales sees the order is waiting on stock before confirming dispatch.", "Try again"],
    ],
    heading: "Which records need to stay in sync?",
    cases: [
      ["Purchasing", "Apply approval limits to purchase requests and compare the goods received with the supplier’s invoice."],
      ["Warehouse transfers", "Track batches moving between sites. Keep stock in transit separate from what each location can actually sell."],
      ["Production planning", "Use confirmed orders and bills of materials to identify parts that need ordering before the next production run."],
    ],
    faq: [
      ["Do we need to replace every system at once?", "No. We can start with one module or warehouse and agree on which system owns each record during the transition."],
      ["Can we keep our accounting package?", "Where the package supports an API or file import, we can send approved transactions to it and reconcile the results with your operations records."],
      ["How do we check opening balances?", "We agree on a cutover date, run a trial migration and compare stock by item and location. Your team reviews discrepancies before switching over."],
    ],
  },
  "saas-development": {
    description: "Launch a subscription software product with SaaS development for customer onboarding, tenant isolation, recurring billing and team permissions.",
    intro: "Build a product that a second customer can start using without a second installation. We design SaaS platforms with separate workspaces, clear permissions and billing that fits your plans.",
    example: "Subscription upgrade",
    reference: "Team workspace · 5 of 5 seats",
    steps: [
      ["Seat limit reached", "An administrator wants to invite a sixth teammate. The current plan includes five seats.", "Review upgrade"],
      ["Change plan", "The administrator reviews the new billing terms and confirms that the extra seats should apply to this workspace only.", "Confirm upgrade"],
      ["5 seats now free", "Billing has confirmed the change. The original five members keep their access and the pending invitation can go out.", "Try again"],
    ],
    heading: "What happens after a customer signs up?",
    cases: [
      ["Workspace setup", "Let customers invite teammates, choose roles and import their first records without waiting for a manual setup call."],
      ["Subscription billing", "Connect trials, paid plans and cancellations to actual product access. Give customers a way to update payment details."],
      ["Customer support", "Show your support team account status and billing events with controlled access to sensitive customer data."],
    ],
    faq: [
      ["How do you separate customer data?", "We scope access to each organisation on the server and test attempts to read another customer’s records. Storage design depends on your isolation and compliance requirements."],
      ["Can we start with manual invoicing?", "Yes. Early customers can have manually managed access with agreed renewal dates. We can add self-service billing once your plans settle."],
      ["What if a recurring payment fails?", "We agree on a retry and grace period policy. The app can notify the account owner, limit access when the period ends and restore it after payment."],
    ],
  },
  "mvp-development": {
    description: "Test a product idea with a focused minimum viable product. Nexfound helps founders choose a first workflow, launch a pilot and measure real usage.",
    intro: "What would someone have to do to prove your idea is useful? We help founders turn that question into a minimum viable product that real customers can try.",
    example: "Booking pilot",
    reference: "First release · Tutor bookings",
    steps: [
      ["Assumption", "Parents will book an introductory lesson if they can see available times. The pilot needs a tutor profile and a calendar.", "Choose a time"],
      ["Slot selected", "A parent can confirm a lesson without creating a full student profile. The tutor manages reminders manually for now.", "Book lesson"],
      ["Booking recorded", "The pilot can compare calendar views with confirmed bookings. That gives the founder a starting point for the next round of interviews.", "Try again"],
    ],
    heading: "What belongs in the first release?",
    cases: [
      ["A marketplace pilot", "Let buyers request a match and handle fulfilment manually while you learn which criteria actually influence their choice."],
      ["A paid product test", "Offer one useful feature and one checkout flow. Measure whether trial users become paying customers before adding more plans."],
      ["An internal pilot", "Give one team a working replacement for a repetitive spreadsheet task and compare completion time with the old process."],
    ],
    faq: [
      ["Would a prototype be enough?", "A clickable prototype can answer questions about navigation. If you need to observe real bookings, payments or repeat use, a working MVP is usually more useful."],
      ["How do we decide what to leave out?", "We choose one audience and one action to measure. Features that don’t help someone complete that action or meet essential safety and privacy needs can wait."],
      ["Can another team continue development?", "Yes. You own the code from day one. We work in your accounts and can plan the handover around the people who will maintain the product."],
    ],
  },
  "ai-integration": {
    description: "Add AI to existing software for document extraction, knowledge search and support drafts with human review and controls over what data is shared.",
    intro: "Start with a task your team repeats every day. We connect AI to your existing software so people can review a draft, check its source and decide what happens next.",
    example: "Invoice review",
    reference: "Invoice 603 · Accounts payable",
    steps: [
      ["Document received", "An invoice has arrived as a scanned attachment. The system can suggest values for the supplier, date and total.", "Extract fields"],
      ["Review required", "The scan reads 880, but the line items add up to 830. A reviewer checks the original and corrects the total.", "Confirm 830"],
      ["Draft saved", "The corrected value is ready for the usual finance approval. No payment has been issued.", "Try again"],
    ],
    heading: "Where could a first draft save time?",
    cases: [
      ["Document intake", "Turn forms and invoices into proposed records. Route missing fields and inconsistent totals to a reviewer."],
      ["Internal search", "Help staff find answers in approved policies and manuals. Show the source passage and respect document permissions."],
      ["Support replies", "Draft an answer from the ticket history and product documentation. Let the agent edit the wording before sending."],
    ],
    faq: [
      ["Will our data leave our systems?", "That depends on the model and hosting choice. We map which fields a provider would receive, review retention settings and consider redaction or private hosting before connecting live data."],
      ["How do we measure accuracy?", "We build a test set from representative examples you approve and compare results with expected answers. We track errors that matter to your workflow, such as an incorrect invoice total."],
      ["How do we control ongoing costs?", "We estimate usage per task and test different model sizes. Request limits, usage alerts and a manual fallback can keep spending predictable."],
    ],
  },
  "business-automation": {
    description: "Automate repetitive business workflows across your CRM, inbox, spreadsheets and accounting tools with clear approvals, retry rules and exception handling.",
    intro: "Stop copying the same details between tools. We connect the systems your team already uses and make it clear who needs to act when something goes wrong.",
    example: "Client onboarding",
    reference: "Contract 218 · Signed",
    steps: [
      ["Contract signed", "A signed agreement triggers a check for an existing customer account before a project is created.", "Check account"],
      ["Missing billing email", "The workflow pauses and assigns the missing detail to the account owner. Other onboarding steps can wait.", "Confirm contact"],
      ["Project created", "The project folder and kickoff tasks are linked to the customer record. Replaying the event won’t create a second project.", "Try again"],
    ],
    heading: "Which handoffs can run automatically?",
    cases: [
      ["Order updates", "Send shipment events from your fulfilment tool to your customer portal and flag orders with no tracking number."],
      ["Approval reminders", "Route expenses to the right manager, follow up on overdue requests and record who approved each decision."],
      ["Daily reconciliation", "Compare deposits with invoices each morning. Give finance a short list of unmatched payments to investigate."],
    ],
    faq: [
      ["Which tools can you connect?", "We check each tool’s API, webhook support and account permissions. A scheduled file exchange can work for older tools that only support exports."],
      ["What if an integration goes offline?", "We can queue failed events, retry temporary errors and alert an owner when manual intervention is needed. Duplicate checks help prevent repeated actions."],
      ["How do we pick the first workflow?", "Look for a frequent task with clear rules and a measurable cost. We compare the time spent today with the effort to build, monitor and maintain the automation."],
    ],
  },
} as const satisfies Record<ServiceSlug, unknown>;
