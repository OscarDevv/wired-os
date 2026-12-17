import clsx from "clsx"
import { BaseComponent } from "../../BaseComponent/index.tsx"
import type { ButtonProps } from "./Button.types.ts"
import styles from "./Button.module.scss"

export function Button({
  as = "button",
  variant = "solid",
  colorScheme = "primary",
  size = "md",
  rounded = "default",
  children,
  className,
  ...props
}: ButtonProps) {
  return (
    <BaseComponent
      as={as}
      className={clsx(
        styles[`button-color-${colorScheme}`],
        styles[`button-variant-${variant}`],
        styles[`button-size-${size}`],
        styles[`button-rounded-${rounded}`],
        className,
      )}
      {...props}
    >
      {children}
    </BaseComponent>
  )
}
