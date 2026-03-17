import { ChatTheming } from "../types/types";
import "./chatFloatingButton.css";
import { ICONS } from "../utils/Icons/Icon";

interface Props {
  isExpanded: boolean;
  onOpen: () => void;
  theming?: ChatTheming;
}

const ChatFloatingButton = ({ isExpanded, onOpen, theming }: Props) => {
  return (
    <div
      onClick={onOpen}
      className={`chat-floating-btn ${
        isExpanded ? "chat-btn-hidden" : "chat-btn-visible"
      }`}
    >
      <div className="chat-btn-border seamless-border">
        <div className="chat-btn-inner">
          <div
            className="chat-btn-gradient"
            style={{
              background:
                theming?.showGradient === false
                  ? `var(--cb-primary)`
                  : `linear-gradient(135deg, var(--cb-primary)0%, var(--cb-secondary)100%)`,
            }}
          />
          <ICONS.Sparkles size={30} className="chat-btn-icon" />
        </div>
      </div>
    </div>
  );
};

export default ChatFloatingButton;
