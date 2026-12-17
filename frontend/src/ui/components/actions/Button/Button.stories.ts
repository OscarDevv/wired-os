import type { Meta, StoryObj } from "@storybook/react-vite"
import { Button } from "."
import M from "../../BaseComponent/BaseComponent.stories"

const meta = {
  title: "Components/Actions/Button",
  component: Button,

  args: {
    children: "Click me!",
    variant: "solid",
    colorScheme: "primary",
    size: "md",
    disabled: false,
  },

  argTypes: {
    ...M.argTypes,
  },
} satisfies Meta<typeof Button>

export default meta
type Story = StoryObj<typeof meta>

export const Solid: Story = {}

export const Outlined: Story = {
  args: {
    variant: "outlined",
  },
}

export const Subtle: Story = {
  args: {
    variant: "subtle",
  },
}

export const Text: Story = {
  args: {
    variant: "text",
  },
}
