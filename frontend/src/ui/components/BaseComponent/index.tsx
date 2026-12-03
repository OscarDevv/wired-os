import type { ElementType } from "react"
import type { BaseComponentProps } from "./BaseComponent.types.ts"

export function BaseComponent<T extends ElementType = "div">({
  as,
  unstyled = false,
  children,
  ref,
  className,
  style,
  ...props
}: BaseComponentProps<T>) {
  const Component = as ?? "div"

  return (
    <Component
      ref={ref}
      className={unstyled ? undefined : className}
      style={unstyled ? {} : style}
      {...props}
    >
      {children}
    </Component>
  )
}
