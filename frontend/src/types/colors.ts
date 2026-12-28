export type PrimitiveColorsNames =
  | "red"
  | "orange"
  | "yellow"
  | "green"
  | "cyan"
  | "blue"
  | "violet"
  | "pink"
  | "gray"
export type SemanticColorsNames =
  | "primary"
  | "secondary"
  | "neutral"
  | "warning"
  | "success"
  | "error"
  | "info"
export type ColorsNames = PrimitiveColorsNames | SemanticColorsNames
export type ColorsSteps = 50 | 100 | 200 | 300 | 400 | 500 | 600 | 700 | 800 | 900 | 950
export type FullColor = `${ColorsNames}-${ColorsSteps}`
