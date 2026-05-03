import type { Meta, StoryObj } from "@storybook/react";
import { Button } from "./Button";

// ── Meta ─────────────────────────────────────────────

const meta: Meta<typeof Button> = {
  title: "Components/Button",
  component: Button,
  tags: ["autodocs"],
  parameters: {
    layout: "centered",
    docs: {
      description: {
        component:
          "Core interactive element. Supports 6 variants, 5 sizes, loading state, icons, pill shape, and full-width mode.",
      },
    },
  },
  argTypes: {
    variant: {
      control: "select",
      options: [
        "primary",
        "secondary",
        "ghost",
        "danger",
        "success",
        "warning",
      ],
      description: "Visual style of the button",
      table: { defaultValue: { summary: "primary" } },
    },
    size: {
      control: "select",
      options: ["xs", "sm", "md", "lg", "xl"],
      description: "Button size",
      table: { defaultValue: { summary: "md" } },
    },
    loading: {
      control: "boolean",
      description: "Shows spinner, disables click",
    },
    disabled: { control: "boolean", description: "Disables the button" },
    fullWidth: {
      control: "boolean",
      description: "Stretches to container width",
    },
    pill: { control: "boolean", description: "Rounded pill shape" },
    children: { control: "text", description: "Button label text" },
  },
  args: {
    children: "Button",
    variant: "primary",
    size: "md",
  },
};

export default meta;
type Story = StoryObj<typeof Button>;

// ── Variants ──────────────────────────────────────────

export const Primary: Story = {
  args: { variant: "primary", children: "Primary" },
};

export const Secondary: Story = {
  args: { variant: "secondary", children: "Secondary" },
};

export const Ghost: Story = {
  args: { variant: "ghost", children: "Ghost" },
};

export const Danger: Story = {
  args: { variant: "danger", children: "Delete" },
};

export const Success: Story = {
  args: { variant: "success", children: "Confirm" },
};

export const Warning: Story = {
  args: { variant: "warning", children: "Warning" },
};

// ── Sizes ─────────────────────────────────────────────

export const ExtraSmall: Story = {
  args: { size: "xs", children: "Extra Small" },
};

export const Small: Story = {
  args: { size: "sm", children: "Small" },
};

export const Medium: Story = {
  args: { size: "md", children: "Medium" },
};

export const Large: Story = {
  args: { size: "lg", children: "Large" },
};

export const ExtraLarge: Story = {
  args: { size: "xl", children: "Extra Large" },
};

// ── States ────────────────────────────────────────────

export const Loading: Story = {
  args: { variant: "primary", children: "Saving...", loading: true },
};

export const Disabled: Story = {
  args: { variant: "primary", children: "Disabled", disabled: true },
};

export const DisabledGhost: Story = {
  args: { variant: "ghost", children: "Disabled Ghost", disabled: true },
};

// ── Modifiers ─────────────────────────────────────────

export const Pill: Story = {
  args: { variant: "primary", children: "Pill Shape", pill: true },
};

export const FullWidth: Story = {
  args: { variant: "primary", children: "Full Width Button", fullWidth: true },
  decorators: [
    (Story) => (
      <div style={{ width: "400px" }}>
        <Story />
      </div>
    ),
  ],
};

// ── With Icons ────────────────────────────────────────

export const WithLeftIcon: Story = {
  args: {
    variant: "primary",
    children: "Upload File",
    leftIcon: "⬆",
  },
};

export const WithRightIcon: Story = {
  args: {
    variant: "ghost",
    children: "Share",
    rightIcon: "↗",
  },
};

export const IconBothSides: Story = {
  args: {
    variant: "success",
    children: "Confirmed",
    leftIcon: "✓",
    rightIcon: "→",
  },
};

// ── Showcase — all variants at once ───────────────────

export const AllVariants: Story = {
  render: () => (
    <div
      style={{
        display: "flex",
        gap: "12px",
        flexWrap: "wrap",
        alignItems: "center",
      }}
    >
      <Button variant="primary">Primary</Button>
      <Button variant="secondary">Secondary</Button>
      <Button variant="ghost">Ghost</Button>
      <Button variant="danger">Danger</Button>
      <Button variant="success">Success</Button>
      <Button variant="warning">Warning</Button>
    </div>
  ),
};

export const AllSizes: Story = {
  render: () => (
    <div
      style={{
        display: "flex",
        gap: "12px",
        alignItems: "center",
        flexWrap: "wrap",
      }}
    >
      <Button size="xs">XSmall</Button>
      <Button size="sm">Small</Button>
      <Button size="md">Medium</Button>
      <Button size="lg">Large</Button>
      <Button size="xl">XLarge</Button>
    </div>
  ),
};

export const AllStates: Story = {
  render: () => (
    <div
      style={{
        display: "flex",
        gap: "12px",
        flexWrap: "wrap",
        alignItems: "center",
      }}
    >
      <Button variant="primary">Normal</Button>
      <Button variant="primary" loading>
        Loading
      </Button>
      <Button variant="primary" disabled>
        Disabled
      </Button>
      <Button variant="primary" pill>
        Pill
      </Button>
    </div>
  ),
};

export const DangerSizes: Story = {
  render: () => (
    <div
      style={{
        display: "flex",
        gap: "12px",
        alignItems: "center",
        flexWrap: "wrap",
      }}
    >
      <Button variant="danger" size="sm">
        Delete
      </Button>
      <Button variant="danger" size="md">
        Delete Item
      </Button>
      <Button variant="danger" size="lg">
        Delete Account
      </Button>
    </div>
  ),
};
