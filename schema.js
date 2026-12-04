import { gql } from "graphql-tag";

export const typeDefs = gql`
  enum Stage {
    PROSPECT
    APPLICANT
    FUTURE_STUDENT
    CLOSED
  }

  enum AssignedTo {
    PARENT
    APPLICANT_ASSIGNEE
  }

  enum TaskKind {
    PARENT_TASK
    STAFF_TASK
    DOCUMENT
    APPOINTMENT
  }

  type Status {
    id: ID!
    name: String!
    stage: Stage!
    parentLabel: String
    description: String
  }

  type Form {
    id: ID!
    name: String!
  }

  # Shared fields in checklist items
  interface ChecklistItem {
    id: ID!
    name: String!
    instructions: String
    assignedTo: AssignedTo!
    applicableStatuses: [Status!]!
  }

  type FormChecklistItem implements ChecklistItem {
    id: ID!
    name: String!
    instructions: String
    assignedTo: AssignedTo!
    applicableStatuses: [Status!]!
    form: Form!
  }

  type PaymentChecklistItem implements ChecklistItem {
    id: ID!
    name: String!
    instructions: String
    assignedTo: AssignedTo!
    applicableStatuses: [Status!]!
    amount: Float!
    currency: String!
  }

  type TaskChecklistItem implements ChecklistItem {
    id: ID!
    name: String!
    instructions: String
    assignedTo: AssignedTo!
    applicableStatuses: [Status!]!
    kind: TaskKind!
  }

  # Applicant completion status for a checklist item
  type ApplicantChecklistEntry {
    id: ID!
    item: ChecklistItem!
    completed: Boolean!
  }

  type Applicant {
    id: ID!
    childName: String!
    status: Status!
    checklist: [ApplicantChecklistEntry!]!
  }

  type Query {
    statuses(stage: Stage): [Status!]!
    checklistItems: [ChecklistItem!]!
    applicant(id: ID!): Applicant
    applicants: [Applicant!]!
  }

  type Mutation {
    completeChecklistItem(applicantId: ID!, itemId: ID!): Applicant!
    moveApplicantStatus(applicantId: ID!, statusId: ID!): Applicant!
  }
`;
