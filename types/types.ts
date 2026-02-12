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
   theme?: ChatTheme;
  cardRegistry: CardRegistryItem[];
   title?: string;
};

export type ChatTheme = {
  primary?: string;
  secondary?: string;
  accent?: string;
};
export type ChatInputProps = {
  input: string;
  onInputChange: (value: string) => void;
  onSendMessage: () => void;
  isLoading: boolean;
};

export type MessageBubbleProps = {

  message: Message;
  cardRegistry: CardRegistryItem[];
  themeStyles?: React.CSSProperties;
}

export type CustomRecord = {
  __collectionUid?: string;
  [key: string]: any;
}

export type SuggestionsProps = {
  strapiUrl: string;
  onSelectQuestion: (question: string) => void;
  variant: "floating" | "pills";
};


