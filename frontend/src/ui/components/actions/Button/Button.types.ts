import type { ColorsNames } from "@/types/colors";
import type { BaseComponentProps } from "../../BaseComponent/BaseComponent.types";

export interface ButtonProps extends BaseComponentProps<"button"> {
  variant?: "solid" | "outlined" | "subtle" | "text";
  colorScheme?: ColorsNames;
  size?: "sm" | "md" | "lg";
  rounded?: "default" | "pill" | "square";
}
