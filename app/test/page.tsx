"use client";
import { ChatBot } from "nui-chatbot-pkg";
import DealCard from "../../components/Cards/DealCard/DealCard";
import EmployeeCard from "../../components/Cards/EmployeeCard/EmployeeCard";
import TourCard from "../../components/Cards/TourCard/TourCard";
import GenericCard from "../../components/Cards/GenericCard/GenericCard";

const Chat = () => {
  const cardRegistry = [
    { id: "deal", component: DealCard },
    { id: "employee", component: EmployeeCard },
    { id: "tour", component: TourCard },
    { id: "default", component: GenericCard },
  ];

  const customTheme = {
    primary: "#257de0",
    secondary: "#257de0",
    accent: "#257de0",
  };

  return (
    <div className="bg-[#000000] min-h-screen flex items-center justify-center p-4">
      <ChatBot
        strapiUrl="http://localhost:1337"
        cardRegistry={cardRegistry}
        theme={customTheme}
        title="NUI AI Assistant"
      />
    </div>
  );
};

export default Chat;
