import { createContext, useContext } from "react";

export type FormVariant = "default" | "filled";
export type FormSize = "sm" | "md" | "lg";

export interface FormContextValue {
  variant: FormVariant;
  size: FormSize;
  disabled: boolean;
}

export const FormContext = createContext<FormContextValue>({
  variant: "default",
  size: "md",
  disabled: false,
});

export const useFormContext = () => useContext(FormContext);
