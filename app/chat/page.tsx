"use client";

import ChatBot from "../../components/Chatbot/Chatbot";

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

  return (
    <ChatBot strapiUrl="http://localhost:1337" cardRegistry={cardRegistry} />
  );
};

export default Chat;
