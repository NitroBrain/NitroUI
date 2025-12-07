import React, { useState } from "react";
import Switch from "../components/Switch/Switch";

const SwitchDemo: React.FC = () => {
  const [isChecked1, setIsChecked1] = useState(false);
  const [isChecked2, setIsChecked2] = useState(true);
  const [isChecked3, setIsChecked3] = useState(false);
  const [isChecked4, setIsChecked4] = useState(false);
  const [isChecked5, setIsChecked5] = useState(true);

  return (
    <div className="p-8 bg-white min-h-screen flex flex-col items-center gap-8">
      <h2 className="text-2xl font-semibold text-gray-900 tracking-tight">Ultra-Modern Switch Demo</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        <Switch
          checked={isChecked1}
          onChange={setIsChecked1}
          label="Primary Switch"
          size="md"
          variant="primary"
          id="switch1"
        />
        <Switch
          checked={isChecked2}
          onChange={setIsChecked2}
          label="Success Small"
          size="sm"
          variant="success"
          id="switch2"
        />
        <Switch
          checked={isChecked3}
          onChange={setIsChecked3}
          label="Warning Large"
          size="lg"
          variant="warning"
          id="switch3"
        />
        <Switch
          checked={isChecked4}
          onChange={setIsChecked4}
          label="Disabled White"
          size="md"
          variant="white"
          disabled
          id="switch4"
        />
        <Switch
          checked={isChecked5}
          onChange={setIsChecked5}
          label="Danger Switch"
          size="md"
          variant="danger"
          id="switch5"
        />
      </div>
    </div>
  );
};

export default SwitchDemo;
