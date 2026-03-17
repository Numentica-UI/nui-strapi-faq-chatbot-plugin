import * as react_jsx_runtime from 'react/jsx-runtime';

type TourRecord = {
    tourName?: string;
    origin?: string;
    destination?: string;
    fare?: string | number;
};
type EmployeeRecord = {
    name?: string;
    doj?: string;
    mailId?: string;
};
type CollectionRecord = {
    [key: string]: any;
};
type Deal = Record<string, string | number>;
type Message = {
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
        cardStyle?: string;
    } | null;
};
type ApiResponse = {
    answer: string;
    deal: Deal | null;
    allowedFields: string[];
};
type CardRegistryItem = {
    id: string;
    component: React.ComponentType<any>;
};
type ChatBotProps = {
    strapiUrl: string;
    theme?: ChatTheme;
    cardRegistry: CardRegistryItem[];
    title?: string;
    streamSpeed?: number;
};
type ChatTheme = {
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
type ChatTheming = {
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
type ChatInputProps = {
    input: string;
    onInputChange: (value: string) => void;
    onSendMessage: () => void;
    isLoading: boolean;
    theming?: ChatTheming;
};
type MessageBubbleProps = {
    message: Message;
    cardRegistry: CardRegistryItem[];
    themeStyles?: React.CSSProperties;
    theming?: ChatTheming;
    title?: string;
};
type CustomRecord = {
    __collectionUid?: string;
    [key: string]: any;
};
type SuggestionsProps = {
    strapiUrl: string;
    onSelectQuestion: (question: string) => void;
    variant: "floating" | "pills";
    theming?: ChatTheming;
};

declare const ChatBot: ({ strapiUrl, cardRegistry, theme, title, streamSpeed, }: ChatBotProps) => react_jsx_runtime.JSX.Element;

declare const ChatHeader: ({ onClose, title, theming, strapiUrl, }: {
    onClose: () => void;
    title?: string;
    theming?: ChatTheming;
    strapiUrl?: string;
}) => react_jsx_runtime.JSX.Element;

declare const ChatInput: ({ input, onInputChange, onSendMessage, isLoading, theming, }: ChatInputProps) => react_jsx_runtime.JSX.Element;

declare const MessageBubble: ({ message, cardRegistry, themeStyles, theming, title, }: MessageBubbleProps) => react_jsx_runtime.JSX.Element;

declare const Suggestions: ({ strapiUrl, onSelectQuestion, variant, theming, }: SuggestionsProps) => react_jsx_runtime.JSX.Element;

declare const ICONS: {
    MessageCircle: ({ size, className }: {
        size?: number | undefined;
        className?: string | undefined;
    }) => react_jsx_runtime.JSX.Element;
    Bot: ({ size, className }: {
        size?: number | undefined;
        className?: string | undefined;
    }) => react_jsx_runtime.JSX.Element;
    X: ({ size, className }: {
        size?: number | undefined;
        className?: string | undefined;
    }) => react_jsx_runtime.JSX.Element;
    Send: ({ size, className }: {
        size?: number | undefined;
        className?: string | undefined;
    }) => react_jsx_runtime.JSX.Element;
    Sparkles: ({ size, className }: {
        size?: number | undefined;
        className?: string | undefined;
    }) => react_jsx_runtime.JSX.Element;
};

export { type ApiResponse, type CardRegistryItem, ChatBot, type ChatBotProps, ChatHeader, ChatInput, type ChatInputProps, type ChatTheme, type ChatTheming, ChatBot as Chatbot, type CollectionRecord, type CustomRecord, type Deal, type EmployeeRecord, ICONS, type Message, MessageBubble, type MessageBubbleProps, Suggestions, type SuggestionsProps, type TourRecord };
