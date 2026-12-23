/**
 * Fictional demo data for the interactive case-study mockups.
 * None of it comes from a production system or a real customer.
 */

export type Resident = {
  id: string;
  initials: string;
  room: string;
  status: "Active" | "Review";
  hipps: string;
  cmi: string;
  components: { key: string; value: string }[];
};

export const medicipherResidents: Resident[] = [
  {
    id: "R-1042",
    initials: "E. M.",
    room: "114-B",
    status: "Active",
    hipps: "HSPD",
    cmi: "1.2841",
    components: [
      { key: "PT", value: "TL" },
      { key: "OT", value: "TB" },
      { key: "SLP", value: "SA" },
      { key: "NURS", value: "RUC" },
      { key: "NTA", value: "NA" },
    ],
  },
  {
    id: "R-1108",
    initials: "J. K.",
    room: "207-A",
    status: "Review",
    hipps: "HSPC",
    cmi: "1.1027",
    components: [
      { key: "PT", value: "TC" },
      { key: "OT", value: "TA" },
      { key: "SLP", value: "SC" },
      { key: "NURS", value: "RUB" },
      { key: "NTA", value: "NB" },
    ],
  },
  {
    id: "R-1177",
    initials: "A. R.",
    room: "310-C",
    status: "Active",
    hipps: "HSPB",
    cmi: "0.9842",
    components: [
      { key: "PT", value: "TD" },
      { key: "OT", value: "TB" },
      { key: "SLP", value: "SB" },
      { key: "NURS", value: "RUA" },
      { key: "NTA", value: "NA" },
    ],
  },
];

export const medicipherWeights = [
  { resident: "E. M.", date: "Mar 02", rate: "612.40", days: "3", source: "MDS" },
  { resident: "J. K.", date: "Mar 02", rate: "548.10", days: "1", source: "Projected" },
  { resident: "A. R.", date: "Mar 01", rate: "470.85", days: "5", source: "MDS" },
  { resident: "D. S.", date: "Mar 01", rate: "702.30", days: "2", source: "MDS" },
];

export const medicipherReportSeries: Record<string, { label: string; signIn: number; growth: number }[]> = {
  "7d": [
    { label: "Mon", signIn: 42, growth: 4 },
    { label: "Tue", signIn: 51, growth: 6 },
    { label: "Wed", signIn: 47, growth: 3 },
    { label: "Thu", signIn: 63, growth: 8 },
    { label: "Fri", signIn: 58, growth: 5 },
    { label: "Sat", signIn: 22, growth: 1 },
    { label: "Sun", signIn: 18, growth: 2 },
  ],
  "30d": [
    { label: "W1", signIn: 268, growth: 21 },
    { label: "W2", signIn: 301, growth: 26 },
    { label: "W3", signIn: 287, growth: 19 },
    { label: "W4", signIn: 334, growth: 31 },
  ],
  "90d": [
    { label: "Jan", signIn: 1042, growth: 74 },
    { label: "Feb", signIn: 1188, growth: 83 },
    { label: "Mar", signIn: 1276, growth: 91 },
  ],
};

export const medicipherInvoices = [
  { id: "INV-2041", date: "Mar 01, 2026", amount: "$1,240.00", status: "Paid" },
  { id: "INV-1988", date: "Feb 01, 2026", amount: "$1,240.00", status: "Paid" },
  { id: "INV-1934", date: "Jan 01, 2026", amount: "$1,240.00", status: "Refunded" },
  { id: "INV-1877", date: "Dec 01, 2025", amount: "$1,180.00", status: "Paid" },
];

export const medicipherTeam = [
  { name: "Owner — A. Malik", email: "owner@northgate.example", role: "Owner", readOnly: false },
  { name: "MDS — S. Iqbal", email: "s.iqbal@northgate.example", role: "Editor", readOnly: false },
  { name: "Billing — R. Noor", email: "r.noor@northgate.example", role: "Billing", readOnly: true },
  { name: "Audit — external", email: "audit@partner.example", role: "Viewer", readOnly: true },
];

export const exportFields = [
  { id: "resident", label: "Resident identifier", required: true },
  { id: "hipps", label: "HIPPS code", required: true },
  { id: "components", label: "PDPM components", required: false },
  { id: "cmi", label: "Case-mix index (CMI)", required: false },
  { id: "medicaid", label: "Medicaid rate columns", required: false },
  { id: "projection", label: "Projection notes", required: false },
  { id: "assessor", label: "Assessor and review date", required: false },
];

/* ------------------------------- SMART System ------------------------------ */

export type SmartZone = {
  id: string;
  name: string;
  grid: string;
  ambassadors: number;
  records: number;
  tasks: { name: string; count: number }[];
  report: string;
};

export const smartZones: SmartZone[] = [
  {
    id: "z1",
    name: "Riverside District",
    grid: "R-04",
    ambassadors: 6,
    records: 128,
    tasks: [
      { name: "Cleaning", count: 54 },
      { name: "Hospitality", count: 38 },
      { name: "Safety", count: 21 },
      { name: "Outreach", count: 15 },
    ],
    report: "Weekly district summary — 412 ambassador hours",
  },
  {
    id: "z2",
    name: "Transit Plaza",
    grid: "T-11",
    ambassadors: 3,
    records: 74,
    tasks: [
      { name: "Cleaning", count: 31 },
      { name: "Safety", count: 28 },
      { name: "Hospitality", count: 15 },
    ],
    report: "Transit plaza operations — incidents and cleaning",
  },
  {
    id: "z3",
    name: "Campus Green",
    grid: "C-07",
    ambassadors: 4,
    records: 96,
    tasks: [
      { name: "Landscaping", count: 44 },
      { name: "Cleaning", count: 32 },
      { name: "Outreach", count: 20 },
    ],
    report: "Campus green care report — landscaping activity",
  },
  {
    id: "z4",
    name: "Harbor Walk",
    grid: "H-02",
    ambassadors: 5,
    records: 111,
    tasks: [
      { name: "Cleaning", count: 48 },
      { name: "Hospitality", count: 41 },
      { name: "Safety", count: 22 },
    ],
    report: "Harbor walk stakeholder summary — 388 ambassador hours",
  },
];

export const smartTasks = [
  {
    name: "Cleaning",
    subtasks: ["Bags collected", "Graffiti removed", "Litter hot spots cleared"],
  },
  {
    name: "Hospitality",
    subtasks: ["Visitor directions given", "Business check-ins", "Wayfinding issued"],
  },
  {
    name: "Safety",
    subtasks: ["Observations logged", "Incidents reported", "Escalations handed off"],
  },
  {
    name: "Outreach",
    subtasks: ["Contacts made", "Referrals provided", "Supply kits issued"],
  },
];

export const smartWorkHistory = [
  { id: "W-2104", task: "Cleaning", subtask: "Bags collected", qty: 14, status: "Synced" },
  { id: "W-2103", task: "Hospitality", subtask: "Visitor directions given", qty: 9, status: "Synced" },
  { id: "W-2099", task: "Safety", subtask: "Observations logged", qty: 3, status: "Synced" },
];

export const smartReportSeries = {
  bar: [
    { label: "Mon", value: 42 },
    { label: "Tue", value: 58 },
    { label: "Wed", value: 51 },
    { label: "Thu", value: 67 },
    { label: "Fri", value: 74 },
    { label: "Sat", value: 39 },
    { label: "Sun", value: 27 },
  ],
  line: [
    { label: "W1", value: 268 },
    { label: "W2", value: 302 },
    { label: "W3", value: 287 },
    { label: "W4", value: 341 },
  ],
};
