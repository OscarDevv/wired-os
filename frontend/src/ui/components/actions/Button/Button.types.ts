import type { BaseComponentColorsNames, BaseComponentProps } from "../../BaseComponent/BaseComponent.types";

export interface ButtonProps extends BaseComponentProps<"button"> {
  variant?: "solid" | "outlined";
  colorScheme?: BaseComponentColorsNames;
}
