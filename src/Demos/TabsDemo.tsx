import React from "react";
import { AlertTriangle, CheckCircle, Info } from "lucide-react";
import Tabs from "../components/Tabs/Tabs";

const TabsDemo: React.FC = () => {
  const tabItems = [
    {
      id: "tab1",
      label: "Overview",
      content: "A tab system with configurable vertical or horizontal orientation.",
      icon: Info,
    },
    {
      id: "tab2",
      label: "Features",
      content: "Explore tab navigation with smooth transitions and variant support.",
      icon: CheckCircle,
    },
    {
      id: "tab3",
      label: "Settings",
      content: "Adjust settings with this versatile tab interface.",
      icon: AlertTriangle,
    },
  ];

  return (
    <div className="p-8 bg-white min-h-screen flex flex-col items-center gap-8">
      <h2 className="text-2xl font-semibold text-gray-900 tracking-tighter">Tabs Orientation Demo</h2>
      <div className="grid grid-cols-1 gap-6 w-full max-w-2xl">
        <Tabs items={tabItems} variant="primary" defaultTabId="tab1" />
        <Tabs items={tabItems} variant="success" defaultTabId="tab2" />
        <Tabs items={tabItems} variant="white" defaultTabId="tab1" />
      </div>
    </div>
  );
};

export default TabsDemo;
