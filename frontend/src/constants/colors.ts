import type { ColorsNames, ColorsSteps, FullColor, SemanticColorsNames } from "@/types/colors"

export const colorsNames: ColorsNames[] = [
  "red",
  "orange",
  "yellow",
  "green",
  "cyan",
  "blue",
  "violet",
  "pink",
  "gray",
]
export const semanticColorsNames: SemanticColorsNames[] = [
  "primary",
  "secondary",
  "neutral",
  "warning",
  "success",
  "error",
  "info",
]
export const colorsSteps: ColorsSteps[] = [50, 100, 200, 300, 400, 500, 600, 700, 800, 900, 950]

function setColors() {
  const colors: FullColor[] = []

  colorsNames.forEach((name) => {
    colorsSteps.forEach((step) => {
      colors.push(`${name}-${step}`)
    })
  })

  return colors
}

export const colors = setColors()
