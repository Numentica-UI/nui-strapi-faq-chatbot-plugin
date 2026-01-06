export type Message = {
  id: string;
  role: "user" | "assistant";
  content: string;
};

export type Deal = Record<string, string | number>;

export type ApiResponse = {
  answer: string;
  deal: Deal | null;
  allowedFields: string[];
};
