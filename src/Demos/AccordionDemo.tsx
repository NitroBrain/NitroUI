import React from "react";
import Accordion from "../components/Accordion/Accordion";

const AccordionDemo: React.FC = () => {
  const accordionItems = [
    {
      id: "item1",
      header: "What is this accordion?",
      content: "A sleek, ultra-modern accordion with a futuristic design, smooth animations, and customizable variants.",
    },
    {
      id: "item2",
      header: "How does it work?",
      content: "Click the header to expand or collapse content with a slide-in effect. Supports single or multiple open items.",
    },
    {
      id: "item3",
      header: "Can I customize it?",
      content: "Yes, customize variants, toggle multiple items, and set default open states for a tailored experience.",
    },
  ];

  return (
    <div className="p-8 bg-white min-h-screen flex flex-col items-center gap-8">
      <h2 className="text-2xl font-semibold text-gray-900 tracking-tighter">Ultra-Modern Accordion Demo</h2>
      <div className="grid grid-cols-1 gap-6 w-full max-w-2xl">
        <Accordion
          items={accordionItems}
          variant="primary"
          defaultOpenIds={["item1"]}
        />
        <Accordion
          items={accordionItems}
          variant="success"
          allowMultiple
        />
        <Accordion
          items={accordionItems}
          variant="white"
        />
      </div>
    </div>
  );
};

export default AccordionDemo;
