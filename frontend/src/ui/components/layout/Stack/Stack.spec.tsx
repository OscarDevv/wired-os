import { cleanup, render, screen } from "@testing-library/react"
import { afterEach, describe, expect, it } from "vitest"
import styles from "./Stack.module.scss"
import { Stack } from "."

describe("Stack", () => {
  afterEach(() => {
    cleanup()
  })

  it.each([
    ["inline", true, styles["stack-inline"]],
    ["dir", "column", styles["stack-dir-column"]],
    ["wrap", "nowrap", styles["stack-wrap-nowrap"]],
    ["justifyContent", "center", styles["stack-jc-center"]],
    ["alignItems", "center", styles["stack-ai-center"]],
    ["alignContent", "center", styles["stack-ac-center"]],
    ["gap", "1xl", "gap-1xl"],
    ["gapX", "2xl", "gapx-2xl"],
    ["gapY", "2xl", "gapy-2xl"],
  ])("should modify itself to have class %2 when %0 is %1", (name, value, expectedClass) => {
    render(<Stack {...{ [name]: value }}>Element</Stack>)
    const element = screen.getByText("Element")

    expect(element).toHaveClass(expectedClass)
  })

  it("should preserve custom classname", () => {
    render(<Stack className="custom-class">Element</Stack>)
    const element = screen.getByText("Element")

    expect(element).toHaveClass("custom-class")
  })
})
