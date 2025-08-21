import { Alert } from "./components/Alert/Alert";
import { Button, type Variant } from "./components/Button";
import Card from "./components/Card/Card";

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
  return (
    <div className="bg-gray-400 p-10">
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
      <br /><br /><br />
<Card
  title="Modern UI Design"
  description="Lorem ipsum dolor sit amet consectetur adipisicing elit. Laborum tenetur quos recusandae dignissimos qui eos id reprehenderit harum mollitia animi, sit dolore asperiores minima ipsa laboriosam eligendi, labore vitae magni? Lorem ipsum dolor sit, amet consectetur adipisicing elit. Sed, odit ducimus provident iure magnam laudantium ipsam nihil. At blanditiis omnis voluptatibus velit voluptatum ducimus eligendi, aliquam, autem minus modi voluptates."
  imageUrl="https://wallpapercave.com/wp/wp2476372.png"
  buttonLabel="Get Started"
  onButtonClick={() => alert("Button clicked!")}
  size="lg"
  orientation="horizontal"
/>

<Card
  title="Modern UI Design"
  description="Lorem ipsum dolor sit amet consectetur adipisicing elit. Laborum tenetur quos recusandae dignissimos qui eos id reprehenderit harum mollitia animi, sit dolore asperiores minima ipsa laboriosam eligendi, labore vitae magni? Lorem ipsum dolor sit, amet consectetur adipisicing elit. Sed, odit ducimus provident iure magnam laudantium ipsam nihil. At blanditiis omnis voluptatibus velit voluptatum ducimus eligendi, aliquam, autem minus modi voluptates."
  imageUrl="https://wallpapercave.com/wp/wp2476372.png"
  buttonLabel="Get Started"
  onButtonClick={() => alert("Button clicked!")}
  size="lg"
/>
    </div>
  );
}

