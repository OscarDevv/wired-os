import type { ComponentPropsWithRef, ElementType } from "react"

export type BaseComponentProps<T extends ElementType> = {
  as?: T;
  unstyled?: boolean;
} & ComponentPropsWithRef<T>
