import React from "react";
import Select from "../components/Select/Select.tsx";
import { AlertTriangle, CheckCircle, Info } from "lucide-react";

const SelectDemo: React.FC = () => {
  const selectOptions = [
    { id: "option1", label: "Overview", icon: Info },
    { id: "option2", label: "Features", icon: CheckCircle },
    { id: "option3", label: "Settings", icon: AlertTriangle },
  ];

  const handleSelect = (id: string) => {
    console.log("Selected option:", id);
  };

  return (
    <div className="p-8 bg-white min-h-screen flex flex-col items-center gap-8">
      <h2 className="text-2xl font-semibold text-gray-900 tracking-tighter">Select Demo</h2>
      <div className="grid grid-cols-1 gap-6 w-full max-w-2xl">
        <Select options={selectOptions} variant="primary" defaultOptionId="option1" onOptionSelect={handleSelect} />
        <Select options={selectOptions} variant="success" defaultOptionId="option2" onOptionSelect={handleSelect} />
        <Select options={selectOptions} variant="white" defaultOptionId="option1" onOptionSelect={handleSelect} />
      </div>
    </div>
  );
};

export default SelectDemo;
