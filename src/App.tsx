import { useState } from "react";
import { Alert } from "./components/Alert/Alert";
import { Button, type Variant } from "./components/Button";
import Card from "./components/Card/Card";
import Modal from "./components/Modal/Modal";
import Input from "./components/Input/Input";
import Carousel from "./components/Carousel/Carousel";
import TabsDemo from "./Demos/TabsDemo";
import AccordionDemo from "./Demos/AccordionDemo";
import SwitchDemo from "./Demos/SwitchDemo";
import SelectDemo from "./Demos/SelectDemo";
import SpeedDialDemo from "./Demos/SpeedDialDemo";
import DrawerDemo from "./Demos/DrawerDemo";
import NavbarDemo from "./Demos/NavbarDemo";
import SidebarDemo from "./Demos/SidebarDemo";

export default function App() {

  const variants: string[] = [
    "primary",
    "white",
    "secondary",
    "success",
    "info",
    "warning",
    "help",
    "danger",
    "text",
  ];
  const cardVariants = ["default", "glass", "gradient", "minimal", "outlined"] as const;


  const carouselItems = [
    <img
      key="1"
      src="https://images.unsplash.com/photo-1522071820081-009f0129c71c"
      alt="Slide 1"
      className="w-full h-64 object-cover"
    />,
    <img
      key="1"
      src="https://images.unsplash.com/photo-1522071820081-009f0129c71c"
      alt="Slide 1"
      className="w-full h-64 object-cover"
    />,
    <img
      key="1"
      src="https://images.unsplash.com/photo-1522071820081-009f0129c71c"
      alt="Slide 1"
      className="w-full h-64 object-cover"
    />,
  ];

  const [isOpen, setIsOpen] = useState(false);

  const openModal = () => setIsOpen(true);
  const closeModal = () => setIsOpen(false);
  return (
    <div className="p-10">
      <h1 className="text-3xl font-bold my-5">Buttons</h1>
      <div className="flex gap-5">
        {variants.map((variant: string, index: number) => (
          <Button
            size="md"
            variant={variant as Variant}
            appearance={"filled"}
            key={variant + index}
          >
            {variant}
          </Button>
        ))}
      </div>
      <h1 className="text-3xl font-bold my-5">Alert</h1>
      <div className="flex flex-col gap-5">
        {variants.map(variant =>
          <Alert title="Hello" variant={variant as Variant}>
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Laborum tenetur quos recusandae dignissimos qui eos id reprehenderit harum mollitia animi, sit dolore asperiores minima ipsa laboriosam eligendi, labore vitae magni?
            Lorem ipsum dolor sit, amet consectetur adipisicing elit. Sed, odit ducimus provident iure magnam laudantium ipsam nihil. At blanditiis omnis voluptatibus velit voluptatum ducimus eligendi, aliquam, autem minus modi voluptates.
          </Alert>
        )}
      </div>

      <h1 className="text-3xl font-bold my-5">Card</h1>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 p-6 min-h-screen bg-gradient-to-r from-[#2dd4bf]  to-[#1f2937]">
        {cardVariants.map((variant) => (
          <Card
            key={variant}
            title={`Variant: ${variant}`}
            description={`This is the ${variant} style card.`}
            variant={variant}
            size="lg"
            buttonLabel="View"
            onButtonClick={() => alert(`Clicked ${variant}`)}
            imageUrl="https://www.thewowstyle.com/wp-content/uploads/2015/01/nature-desktop-background-1691.jpg"
          />
        ))}
      </div>

      <h1 className="text-3xl font-bold my-5">Input</h1>
      <div className="p-8 min-h-screen grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <Input
          label="Default Input"
          placeholder="Enter text..."
          variant="default"
          size="md"
        />
        <Input
          label="Outlined Input"
          placeholder="Enter email..."
          type="email"
          variant="outlined"
          size="sm"
        />
        <Input
          label="Filled Input"
          placeholder="Enter password..."
          type="password"
          variant="filled"
          size="lg"
        />
        <Input
          label="Error Input"
          placeholder="Invalid input..."
          variant="default"
          size="md"
          error
          errorMessage="This field is required"
        />
        <Input
          label="Disabled Input"
          placeholder="Cannot edit..."
          variant="outlined"
          size="md"
          disabled
        />
      </div>

      <h1 className="text-3xl font-bold my-5">Modal</h1>
      <Button
        onClick={openModal}
      >
        Open Modal
      </Button>
      <Modal
        isOpen={isOpen}
        onClose={closeModal}
        title="Modal title"
        size="lg"
        footer={
          <div className="flex justify-end gap-2">
            <Button
              onClick={closeModal}
              variant="secondary"
            >
              Cancel
            </Button>
            <Button
              onClick={closeModal}
              variant="success"
            >
              Save
            </Button>
          </div>
        }
      >
        <p className="text-sm text-gray-600 mb-4">
          Lorem ipsum dolor sit amet consectetur adipisicing elit. Excepturi dolor maiores ea corporis amet recusandae nostrum quisquam expedita repellendus, ex perspiciatis explicabo sunt veritatis ipsum commodi adipisci. Placeat, tenetur. Expedita?
          Lorem ipsum dolor, sit amet consectetur adipisicing elit. Maiores sequi necessitatibus, aliquam qui, placeat iusto ullam quia et eos odio ad fuga voluptates repellat cupiditate adipisci sapiente reprehenderit rerum ratione.
          Lorem ipsum dolor sit amet consectetur adipisicing elit. Possimus quisquam, expedita explicabo numquam fugit, aliquam vel, assumenda quae veritatis corporis alias? Laboriosam, nisi optio nam quos provident autem. Rerum, deleniti?
        </p>
      </Modal>

      <h1 className="text-3xl font-bold my-5">Carousel</h1>
      <div className="p-8 bg-white min-h-screen flex flex-col items-center gap-6">
        <Carousel items={carouselItems} autoSlide={true} autoSlideInterval={5000} />
      </div>

      <TabsDemo />
      <AccordionDemo />
      <SwitchDemo />
      <SelectDemo />
      <SpeedDialDemo /> 
      <DrawerDemo />
      <NavbarDemo />
      <SidebarDemo />
    </div>
  );
}

