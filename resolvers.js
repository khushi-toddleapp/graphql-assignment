import {
  statuses,
  forms,
  checklistItems,
  applicants,
  applicantChecklistEntries,
} from "./data.js";

export const resolvers = {
  Query: {
    statuses: (_, { stage }) =>
      stage ? statuses.filter((s) => s.stage === stage) : statuses,

    checklistItems: () => checklistItems,

    applicant: (_, { id }) => applicants.find((a) => a.id === id) ?? null,

    applicants: () => applicants,
  },

  Mutation: {
    completeChecklistItem: (_, { applicantId, itemId }) => {
      const applicant = getApplicant(applicantId);

      const entry = applicantChecklistEntries.find(
        (e) => e.applicantId === applicantId && e.itemId === itemId,
      );

      if (!entry) {
        throw new Error("Applicant checklist entry not found");
      }

      entry.completed = true;

      return applicant;
    },

    moveApplicantStatus: (_, { applicantId, statusId }) => {
      const applicant = getApplicant(applicantId);

      if (!statuses.find((s) => s.id === statusId)) {
        throw new Error(`Status ${statusId} not found`);
      }

      applicant.statusId = statusId;

      return applicant;
    },
  },

  ChecklistItem: {
    __resolveType(item) {
      if (item.type === "FORM") return "FormChecklistItem";
      if (item.type === "PAYMENT") return "PaymentChecklistItem";

      return "TaskChecklistItem";
    },
  },

  FormChecklistItem: {
    applicableStatuses: (item, _, { loaders }) =>
      loaders.statusById.loadMany(item.statusIds),

    form: (item) => forms.find((f) => f.id === item.formId),
  },

  PaymentChecklistItem: {
    applicableStatuses: (item, _, { loaders }) =>
      loaders.statusById.loadMany(item.statusIds),
  },

  TaskChecklistItem: {
    applicableStatuses: (item, _, { loaders }) =>
      loaders.statusById.loadMany(item.statusIds),

    kind: (item) => item.kind,
  },

  Applicant: {
    status: (applicant, _, { loaders }) =>
      loaders.statusById.load(applicant.statusId),

    checklist: (applicant) =>
      applicantChecklistEntries.filter((entry) => {
        if (entry.applicantId !== applicant.id) return false;

        const item = checklistItems.find((i) => i.id === entry.itemId);

        return item?.statusIds.includes(applicant.statusId);
      }),
  },

  ApplicantChecklistEntry: {
    item: (entry) => checklistItems.find((i) => i.id === entry.itemId),
  },
};

function getApplicant(id) {
  const applicant = applicants.find((a) => a.id === id);

  if (!applicant) {
    throw new Error(`Applicant ${id} not found`);
  }

  return applicant;
}
