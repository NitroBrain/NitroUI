import { Button, type Variant } from "./components/Button";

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
  ];
  return (
    <div className="bg-gray-400 p-10">
      <h1 className="text-3xl font-bold my-5">Buttons</h1>
      <div className="flex gap-10">
        {variants.map((variant: string, index: number) => (
          <Button
            size="md"
            variant={variant as Variant}
            appearance={"filled"}
            key={variant + index}
            loading
          >
            {variant}
          </Button>
        ))}
      </div>
      <h1 className="text-3xl font-bold my-5">Inputs</h1>
    </div>
  );
}
