import type { Meta, StoryObj } from "@storybook/react-vite"
import { BaseComponent } from "."

const meta = {
  title: "Development/BaseComponent",
  component: BaseComponent,

  args: {
    as: "div",
    children: "Hello World!",
    styles: {
      color: "neutral-950",
      background: "secondary-200",
      p: "md",
      m: "md",
      border: "sm solid secondary-300",
      borderRadius: "sm"
    }
  },

  argTypes: {
    as: {
      control: "text",
      description: "Defines the HTML element renderef by the component.",
      table: {
        category: "General",
      }
    },

    children: {
      control: "text",
      description: "Content rendered inside the component.",
      table: {
        category: "General"
      }
    },

    className: {
      control: "text",
      description: "Additional CSS classes.",
      table: {
        category: "Appearance"
      }
    },

    styles: {
      control: "object",
      description: "Defines the component's visual styles.",
      table: {
        category: "Appearance"
      }
    }
  }
} satisfies Meta<typeof BaseComponent>

export default meta;
type Story = StoryObj<typeof meta>

export const Default: Story = {}
