import { cleanup, render, screen } from "@testing-library/react"
import { describe, expect, it, afterEach } from "vitest"
import { Button } from "."
import type { ButtonProps } from "./Button.types"
import styles from "./Button.module.scss"

describe("Button", () => {
  afterEach(() => {
    cleanup()
  })

  const variants: ButtonProps["variant"][] = ["solid", "outlined", "subtle", "text"]
  const sizes: ButtonProps["size"][] = ["sm", "md", "lg"]
  const radius: ButtonProps["rounded"][] = ["default", "pill", "square"]

  it("should be a button for default", () => {
    render(<Button>Element</Button>)
    const element = screen.getByText("Element")

    expect(element.tagName).toBe("BUTTON")
  })

  it.each(variants)("should be variant %s", (variant) => {
    render(<Button variant={variant}>Element</Button>)
    const element = screen.getByText("Element")

    // expect(element).toHaveClass(`button-variant-${variant}`)
    expect(element).toHaveClass(styles[`button-variant-${variant}`])
  })

  it.each(sizes)("should be sized %s", (size) => {
    render(<Button size={size}>Element</Button>)
    const element = screen.getByText("Element")

    //expect(element).toHaveClass(`button-size-${size}`)
    expect(element).toHaveClass(styles[`button-size-${size}`])
  })

  it.each(radius)("should have radius %s", (radius) => {
    render(<Button rounded={radius}>Element</Button>)
    const element = screen.getByText("Element")

    //expect(element).toHaveClass(`button-rounded-${radius}`)
    expect(element).toHaveClass(styles[`button-rounded-${radius}`])
  })
})
