import React from "react";
import { AlertTriangle, CheckCircle, Info } from "lucide-react";
import SpeedDial from "../components/SpeedDial/SpeedDial";

const SpeedDialDemo: React.FC = () => {
  const actions = [
    {
      id: "action1",
      label: "Info",
      icon: Info,
      onClick: () => console.log("Info clicked"),
    },
    {
      id: "action2",
      label: "Success",
      icon: CheckCircle,
      onClick: () => console.log("Success clicked"),
    },
    {
      id: "action3",
      label: "Warning",
      icon: AlertTriangle,
      onClick: () => console.log("Warning clicked"),
    },
  ];

  return (
    <div className="p-8 bg-white min-h-screen flex flex-col items-center gap-8">
      <h2 className="text-2xl font-semibold text-gray-900 tracking-tighter">Speed Dial Demo</h2>
      <div className="relative flex gap-[300px]">
        <SpeedDial actions={actions} variant="primary" direction="up" />
        <SpeedDial actions={actions} variant="success" direction="down" />
        <SpeedDial actions={actions} variant="warning" direction="left" />
        <SpeedDial actions={actions} variant="danger" direction="right" />
      </div>
    </div>
  );
};

export default SpeedDialDemo;
