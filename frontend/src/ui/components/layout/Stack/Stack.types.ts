import type { SemanticSpacings } from "@/types/spacings"
import type { BaseComponentProps } from "../../BaseComponent/BaseComponent.types"

export interface StackProps extends BaseComponentProps<"div"> {
  inline?: boolean
  dir?: "row" | "column" | "row-reverse" | "column-reverse"
  wrap?: "nowrap" | "wrap" | "wrap-reverse"
  justifyContent?:
    | "flex-start"
    | "flex-end"
    | "center"
    | "space-between"
    | "space-around"
    | "space-evenly"
  alignItems?: "flex-start" | "flex-end" | "center" | "stretch" | "baseline"
  alignContent?: "flex-start" | "flex-end" | "center" | "stretch" | "space-between" | "space-around"
  gap?: SemanticSpacings
  gapX?: SemanticSpacings
  gapY?: SemanticSpacings
}
