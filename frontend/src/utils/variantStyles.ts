import type { BaseComponentStyles } from "@/ui/components/BaseComponent/BaseComponent.types"

export function variantStyles<T extends string>(
  base: BaseComponentStyles,
  variants: Record<T, BaseComponentStyles>,
  variant: T,
): BaseComponentStyles {
  for (const v in variants) {
    if (!Object.hasOwn(variants, v)) continue

    if (variant === v) {
      return {
        ...base,
        ...variants[v]
      }
    }
  }

  console.error(
    `Property ${variant.toString()} doesn't exists in all variants defined: ${variants}.`,
  )
  return {}
}
