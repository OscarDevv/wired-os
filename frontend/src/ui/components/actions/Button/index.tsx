import { variantStyles } from "@/utils/variantStyles.ts"
import { BaseComponent } from "../../BaseComponent/index.tsx"
import type { ButtonProps } from "./Button.types.ts"

export function Button({
  variant = "solid",
  colorScheme = "primary",
  children,
  ...props
}: ButtonProps) {
  const styles = variantStyles<NonNullable<ButtonProps["variant"]>>(
    {
      background: `${colorScheme}-500`,
      color: "neutral-50",
      border: `md solid ${colorScheme}-600`,
      borderRadius: "lg",
      py: "md",
      px: "2xl"
    },
    {
      solid: {},
      outlined: {
        background: `${colorScheme}-50`,
        color: `${colorScheme}-500`,
        border: `md solid ${colorScheme}-500`
      },
    },
    variant,
  )

  return (
    <BaseComponent as="button" {...props} styles={styles}>
      {children}
    </BaseComponent>
  )
}
