export const statuses = [
  { id: "s1", name: "New Inquiry", stage: "PROSPECT" },
  { id: "s2", name: "Application Pending", stage: "PROSPECT" },
  { id: "s3", name: "Applied", stage: "APPLICANT" },
  {
    id: "s4",
    name: "Discovery call",
    stage: "APPLICANT",
    parentLabel: "Application in progress",
  },
  { id: "s5", name: "In Review", stage: "APPLICANT" },
  { id: "s6", name: "Waitlisted", stage: "APPLICANT" },
  { id: "s7", name: "Offered", stage: "FUTURE_STUDENT" },
  { id: "s8", name: "Enrolled", stage: "FUTURE_STUDENT" },
  { id: "s9", name: "Lost", stage: "CLOSED" },
  { id: "s10", name: "Withdrawn Application", stage: "CLOSED" },
  { id: "s11", name: "Denied", stage: "CLOSED" },
  { id: "s12", name: "Offer Declined", stage: "CLOSED" },
];

export const forms = [
  { id: "f1", name: "Application form" },
  { id: "f2", name: "Enrollment form" },
];

export const checklistItems = [
  {
    id: "i1",
    type: "TASK",
    kind: "STAFF_TASK",
    name: "Schedule a call with the parent",
    assignedTo: "APPLICANT_ASSIGNEE",
    statusIds: ["s1"],
  },
  {
    id: "i2",
    type: "FORM",
    name: "Fill application form",
    assignedTo: "PARENT",
    statusIds: ["s1"],
    formId: "f1",
  },
  {
    id: "i3",
    type: "TASK",
    kind: "PARENT_TASK",
    name: "Attend the school tour",
    assignedTo: "PARENT",
    statusIds: ["s3"],
  },
  {
    id: "i4",
    type: "TASK",
    kind: "DOCUMENT",
    name: "Upload documents for academic verification",
    assignedTo: "PARENT",
    statusIds: ["s3"],
  },
  {
    id: "i5",
    type: "TASK",
    kind: "APPOINTMENT",
    name: "Schedule an appointment",
    assignedTo: "PARENT",
    statusIds: ["s5"],
  },
  {
    id: "i6",
    type: "FORM",
    name: "Fill enrollment form",
    assignedTo: "PARENT",
    statusIds: ["s7"],
    formId: "f2",
  },
  {
    id: "i7",
    type: "PAYMENT",
    name: "Pay enrollment fee",
    assignedTo: "PARENT",
    statusIds: ["s7"],
    amount: 500,
    currency: "INR",
  },
  {
    id: "i8",
    type: "TASK",
    kind: "DOCUMENT",
    name: "Upload documents for identity verification",
    assignedTo: "PARENT",
    statusIds: ["s7", "s8"],
  },
];

export const applicants = [
  { id: "a1", childName: "Aarav", statusId: "s1", statusHistoryIds: ["s1"] },
  { id: "a2", childName: "Meera", statusId: "s7", statusHistoryIds: ["s7"] },
];

export const applicantChecklistEntries = [
  {
    id: "ace1",
    applicantId: "a1",
    itemId: "i2",
    completed: true,
  },
  {
    id: "ace2",
    applicantId: "a2",
    itemId: "i6",
    completed: false,
  },
];
