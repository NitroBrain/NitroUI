import type { Variant } from "../theme";

type AccordionItem = { id: string; header: string; content: React.ReactNode };

export interface AccordionProps {
  items: AccordionItem[];
  variant?: Variant;
  allowMultiple?: boolean;
  defaultOpenIds?: string[];
  className?: string;
}
