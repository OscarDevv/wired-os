import type { BaseComponentProps } from "../../BaseComponent/BaseComponent.types.ts"
import { BaseComponent } from "../../BaseComponent/index.tsx"

export function Box({ as = "div", children, ...props }: BaseComponentProps<"div">) {
  return (
    <BaseComponent as={as} {...props}>
      {children}
    </BaseComponent>
  )
}
