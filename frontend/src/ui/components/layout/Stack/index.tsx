import clsx from "clsx"
import { BaseComponent } from "../../BaseComponent/index.tsx"
import styles from "./Stack.module.scss"
import type { StackProps } from "./Stack.types.ts"

export function Stack({
  as = "div",
  inline = false,
  dir = "row",
  wrap = "wrap",
  justifyContent = "flex-start",
  alignItems = "flex-start",
  alignContent = "flex-start",
  gap = "md",
  gapX,
  gapY,
  className,
  children,
  ...props
}: StackProps) {
  return (
    <BaseComponent
      as={as}
      className={clsx(
        inline ? styles["stack-inline"] : styles["stack"],
        styles[`stack-dir-${dir}`],
        styles[`stack-wrap-${wrap}`],
        styles[`stack-jc-${justifyContent}`],
        styles[`stack-ai-${alignItems}`],
        styles[`stack-ac-${alignContent}`],
        `gap-${gap}`,
        `gapx-${gapX}`,
        `gapy-${gapY}`,
        className,
      )}
      {...props}
    >
      {children}
    </BaseComponent>
  )
}

export function HStack({ children, ...props }: StackProps) {
  return (
    <Stack alignItems="center" justifyContent="center" dir="row" {...props}>
      {children}
    </Stack>
  )
}

export function VStack({ children, ...props }: StackProps) {
  return (
    <Stack alignItems="center" justifyContent="center" dir="column" {...props}>
      {children}
    </Stack>
  )
}
