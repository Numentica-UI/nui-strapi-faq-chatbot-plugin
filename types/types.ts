export type TourRecord = {
  tourName?: string;
  origin?: string;
  destination?: string;
  fare?: string | number;
};

export type EmployeeRecord = {
  name?: string;
  doj?: string;
  mailId?: string;
};

export type Deal = Record<string, string | number>;

export type Message = {
  id: number;
  role: "user" | "assistant";
  content: string;
  record?: (TourRecord | EmployeeRecord | null);
  recordType?: "deal" | "employee" | null;
  loading?: boolean;
};

export type ApiResponse = {
  answer: string;
  deal: Deal | null;
  allowedFields: string[];
};

export const SUGGESTED_QUESTIONS = [
  "How do I get a refund?",
  "Can I Travel with my pet?",
  "Any deals for Vancouver?",
  "What is the commuter policy?",
  "Any deals from Chennai to Coimbatore?",
];
