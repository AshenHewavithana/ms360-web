/** Canonical address of the live site, used in metadata, robots.txt and sitemap.xml. */
export const siteUrl = "https://ms360.asia";

/** Hero module chips; title + caption appear in each chip's hover card. */
export const modules = [
  {
    id: "sales",
    label: "Sales & CRM",
    title: "Pipeline at a glance",
    caption: "Leads move from new to won, with quotes and follow-ups in one place.",
  },
  {
    id: "inventory",
    label: "Inventory",
    title: "Live stock levels",
    caption: "Stock across warehouses, flagged before you run out.",
  },
  {
    id: "manufacturing",
    label: "Manufacturing",
    title: "Work orders on track",
    caption: "Bills of materials and work orders, step by step.",
  },
  {
    id: "accounting",
    label: "Accounting",
    title: "From invoice to report",
    caption: "Invoicing, payments and reconciliation that close the books.",
  },
  {
    id: "hr",
    label: "HR & Payroll",
    title: "People and payroll",
    caption: "Employees, leave and payslips in one system.",
  },
  {
    id: "custom",
    label: "Custom modules",
    title: "Built around you",
    caption: "Custom modules that slot in where standard Odoo stops.",
  },
] as const;

export type Module = (typeof modules)[number];
export type ModuleId = Module["id"];

export const services = [
  {
    icon: "grid",
    title: "Odoo ERP Implementation",
    text: "End-to-end rollout of Odoo — configuration, data migration, user training and go-live support across sales, inventory, manufacturing, accounting and HR.",
    tone: "plum",
  },
  {
    icon: "code",
    title: "Custom Software Development",
    text: "Custom Odoo modules, integrations, portals and standalone applications built for the processes off-the-shelf software doesn't cover.",
    tone: "plain",
  },
  {
    icon: "clock",
    title: "ERP Consultancy & Planning",
    text: "Business process review, gap analysis, solution design and a phased roadmap — so you know what to implement, in what order, before you commit.",
    tone: "teal",
  },
] as const;

export const steps = [
  { num: "01", title: "Discover", text: "We map your current processes, pain points and goals with your team." },
  { num: "02", title: "Plan", text: "Gap analysis, solution design and a phased roadmap you can budget for." },
  {
    num: "03",
    title: "Build & configure",
    text: "Odoo configuration, custom development and data migration, tested with your users.",
  },
  {
    num: "04",
    title: "Go live & support",
    text: "Training, go-live support and ongoing improvements as your business grows.",
  },
];

export const reasons = [
  {
    title: "Odoo specialists",
    text: "Focused on Odoo implementation and extension, from standard setup to custom modules.",
  },
  {
    title: "Consult first, build second",
    text: "We plan before we configure, so you avoid costly rework later.",
  },
  {
    title: "Custom when it counts",
    text: "Standard features where they fit; custom development only where it adds value.",
  },
  {
    title: "Long-term partner",
    text: "Support, training and enhancements after go-live, not just a one-off project.",
  },
];

export const interests = [
  "Odoo ERP implementation",
  "Custom software development",
  "ERP consultancy & planning",
] as const;

export const contact = {
  /** Main address: used for search-engine business info (layout.tsx). */
  email: "info@ms360.asia",
  /** Shown in the contact panel, in this order. */
  emails: [
    { label: "General enquiries", address: "info@ms360.asia", icon: "chat" },
    { label: "Sales", address: "sales@ms360.asia", icon: "briefcase" },
  ],
  phone: "+94 77 153 0400",
} as const;
