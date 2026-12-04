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
      if (!applicant.statusHistoryIds.includes(statusId)) {
        applicant.statusHistoryIds.push(statusId);
      }

      // Add any checklist items that apply to the new status
      checklistItems
        .filter((item) => item.statusIds.includes(statusId))
        .forEach((item) => {
          const exists = applicantChecklistEntries.some(
            (e) => e.applicantId === applicantId && e.itemId === item.id,
          );

          if (!exists) {
            applicantChecklistEntries.push({
              id: `ace${applicantChecklistEntries.length + 1}`,
              applicantId,
              itemId: item.id,
              completed: false,
            });
          }
        });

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

        // show the item if it applies to ANY status the applicant has been in
        return item?.statusIds.some((id) =>
          applicant.statusHistoryIds.includes(id),
        );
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
