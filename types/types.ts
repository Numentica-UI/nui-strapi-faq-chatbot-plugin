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


export type CardRegistryItem = {
  id: string;
  component: React.ComponentType<any>;
};

export type ChatBotProps = {
  strapiUrl: string;
  apiKey?: string;
  cardRegistry: CardRegistryItem[];
};

