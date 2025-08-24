import React, { useState } from "react";
import Input from "./Input";

const InputDemo: React.FC = () => {
  const [text, setText] = useState("");
  const [password, setPassword] = useState("");

  return (
    <div className="space-y-4 p-4">
      <Input
        label="Search"
        type="search"
        placeholder="Search..."
        value={text}
        onChange={(e) => setText(e.target.value)}
        clearable
      />
      <Input
        label="Password"
        type="password"
        placeholder="Enter password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
        error={!password}
        errorMessage="Password is required"
      />
    </div>
  );
};

export default InputDemo;
