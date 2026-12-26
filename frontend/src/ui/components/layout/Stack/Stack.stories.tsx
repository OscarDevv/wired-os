import type { Meta, StoryObj } from "@storybook/react-vite"
import { Stack, HStack as H, VStack as V } from "."
import M from "../../BaseComponent/BaseComponent.stories"

const meta = {
  title: "Components/Layout/Stack",
  component: Stack,

  args: {
    children: (
      <>
        {Array.from({ length: 12 }).map((_, i) => (
          <div
            style={{
              width: Math.floor(Math.random() * (100 - 50) + 50),
              height: Math.floor(Math.random() * (100 - 50) + 50),
              background: "red",
              display: "flex",
              justifyContent: "center",
              alignItems: "center",
            }}
            key={i}
          >
            {i}
          </div>
        ))}
      </>
    ),
  },

  argTypes: {
    ...M.argTypes,
  },
} satisfies Meta<typeof Stack>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}

export const HStack: Story = {
  render: (args) => <H {...args} />,
}

export const VStack: Story = {
  render: (args) => <V {...args} />,
}
