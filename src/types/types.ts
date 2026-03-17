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

export type CollectionRecord = {
  [key: string]: any;
};

export type Deal = Record<string, string | number>;

export type Message = {
  id: number;
  role: "user" | "assistant";
  content: string;

  record?: TourRecord | EmployeeRecord | CollectionRecord | null;
  recordType?: "deal" | "employee" | "collection" | null;
  loading?: boolean;

  items?: {
    items: CollectionRecord[];
    schema?: string[];
    collection?: string;
    title?: string;
    cardStyle?: string; // style sent along with streaming cards
  } | null;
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
  streamSpeed?: number;
};
export type ChatTheme = {
  primaryColor?: string;
  secondaryColor?: string;
  accentColor?: string;
  container?: string;
  header?: string;
  input?: string;
  userBubbleStyle?: React.CSSProperties;
  showGradient?: boolean;
  welcomeMessage?: string;
  welcomeDescription?: string;
};

export type ChatTheming = {
  container?: string;
  header?: string;
  input?: string;
  containerStyle?: React.CSSProperties;
  headerStyle?: React.CSSProperties;
  inputStyle?: React.CSSProperties;
  userBubbleStyle?: React.CSSProperties;
  showGradient?: boolean;
  welcomeMessage?: string;
  welcomeDescription?: string;
  primaryColor?: string;
  secondaryColor?: string;
  accentColor?: string;
};

export type ChatInputProps = {
  input: string;
  onInputChange: (value: string) => void;
  onSendMessage: () => void;
  isLoading: boolean;
  theming?: ChatTheming;
};

export type MessageBubbleProps = {

  message: Message;
  cardRegistry: CardRegistryItem[];
  themeStyles?: React.CSSProperties;
  theming?: ChatTheming;
  title?: string;

}

export type CustomRecord = {
  __collectionUid?: string;
  [key: string]: any;
}

export type SuggestionsProps = {
  strapiUrl: string;
  onSelectQuestion: (question: string) => void;
  variant: "floating" | "pills";
  theming?: ChatTheming;
};

