import type { Meta, StoryObj } from "@storybook/react-vite";
import { Button } from ".";

const meta = {
  title: "Components/Actions/Button",
  component: Button,

  args: {
    children: "Click me!"
  }
} satisfies Meta<typeof Button>

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {}

export const Outlined: Story = {
  args: {
    variant: "outlined"
  }
}
