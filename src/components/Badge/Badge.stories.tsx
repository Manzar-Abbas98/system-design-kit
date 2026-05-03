import { useState } from "react";
import type { Meta, StoryObj } from "@storybook/react";
import { Badge } from "./Badge";

// ── Meta ─────────────────────────────────────────────

const meta: Meta<typeof Badge> = {
  title: "Components/Badge",
  component: Badge,
  tags: ["autodocs"],
  parameters: {
    layout: "centered",
    docs: {
      description: {
        component:
          "Compact label for status, category, or count. Supports 7 variants × 3 appearances × 3 sizes, dot indicators, dismissible mode, and icons.",
      },
    },
  },
  argTypes: {
    variant: {
      control: "select",
      options: [
        "primary",
        "secondary",
        "success",
        "warning",
        "danger",
        "neutral",
        "info",
      ],
      description: "Color variant",
      table: { defaultValue: { summary: "primary" } },
    },
    appearance: {
      control: "select",
      options: ["filled", "subtle", "outline"],
      description: "Visual style",
      table: { defaultValue: { summary: "subtle" } },
    },
    size: {
      control: "select",
      options: ["sm", "md", "lg"],
      description: "Badge size",
      table: { defaultValue: { summary: "md" } },
    },
    dot: { control: "boolean", description: "Dot indicator only" },
    pulse: { control: "boolean", description: "Animated pulse on dot" },
    pill: { control: "boolean", description: "Fully rounded shape" },
    uppercase: { control: "boolean", description: "Uppercase label" },
    children: { control: "text", description: "Label text" },
  },
  args: {
    children: "Badge",
    variant: "primary",
    appearance: "subtle",
    size: "md",
    pill: true,
  },
};

export default meta;
type Story = StoryObj<typeof Badge>;

// ── Single stories ────────────────────────────────────

export const Primary: Story = {
  args: { variant: "primary", children: "Primary" },
};

export const Success: Story = {
  args: { variant: "success", children: "Published" },
};

export const Warning: Story = {
  args: { variant: "warning", children: "Pending" },
};

export const Danger: Story = {
  args: { variant: "danger", children: "Failed" },
};

export const Neutral: Story = {
  args: { variant: "neutral", children: "Draft" },
};

export const Info: Story = {
  args: { variant: "info", children: "Info" },
};

// ── Appearances ───────────────────────────────────────

export const Filled: Story = {
  args: { variant: "primary", appearance: "filled", children: "Filled" },
};

export const Subtle: Story = {
  args: { variant: "primary", appearance: "subtle", children: "Subtle" },
};

export const Outline: Story = {
  args: { variant: "primary", appearance: "outline", children: "Outline" },
};

// ── Sizes ─────────────────────────────────────────────

export const Small: Story = {
  args: { size: "sm", children: "Small" },
};

export const Medium: Story = {
  args: { size: "md", children: "Medium" },
};

export const Large: Story = {
  args: { size: "lg", children: "Large" },
};

// ── With Icons ────────────────────────────────────────

export const WithIcon: Story = {
  args: {
    variant: "success",
    children: "Live",
    leftIcon: "●",
  },
};

export const WithEmoji: Story = {
  args: {
    variant: "warning",
    children: "Beta",
    leftIcon: "⚡",
  },
};

// ── Dot badges ────────────────────────────────────────

export const DotOnly: Story = {
  args: { variant: "success", dot: true },
};

export const DotWithPulse: Story = {
  args: { variant: "success", dot: true, pulse: true },
};

export const DotDanger: Story = {
  args: { variant: "danger", dot: true, pulse: true },
};

// ── Dismissible ───────────────────────────────────────

export const Dismissible: Story = {
  render: () => {
    const [visible, setVisible] = useState(true);
    return visible ? (
      <Badge variant="primary" onDismiss={() => setVisible(false)}>
        React
      </Badge>
    ) : (
      <span style={{ fontSize: 12, color: "#888" }}>Badge dismissed</span>
    );
  },
};

// ── Uppercase ─────────────────────────────────────────

export const Uppercase: Story = {
  args: {
    variant: "neutral",
    appearance: "outline",
    uppercase: true,
    children: "New",
  },
};

// ── Clickable ─────────────────────────────────────────

export const Clickable: Story = {
  args: {
    variant: "primary",
    children: "Click Me",
    onClick: () => alert("Badge clicked!"),
  },
};

// ── Showcases ─────────────────────────────────────────

export const AllVariants: Story = {
  render: () => (
    <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
      <Badge variant="primary">Primary</Badge>
      <Badge variant="secondary">Secondary</Badge>
      <Badge variant="success">Success</Badge>
      <Badge variant="warning">Warning</Badge>
      <Badge variant="danger">Danger</Badge>
      <Badge variant="neutral">Neutral</Badge>
      <Badge variant="info">Info</Badge>
    </div>
  ),
};

export const AllAppearances: Story = {
  render: () => (
    <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
      {(["primary", "success", "danger"] as const).map((variant) => (
        <div
          key={variant}
          style={{ display: "flex", gap: 8, alignItems: "center" }}
        >
          <Badge variant={variant} appearance="filled">
            {variant}
          </Badge>
          <Badge variant={variant} appearance="subtle">
            {variant}
          </Badge>
          <Badge variant={variant} appearance="outline">
            {variant}
          </Badge>
        </div>
      ))}
    </div>
  ),
};

export const AllSizes: Story = {
  render: () => (
    <div style={{ display: "flex", gap: 8, alignItems: "center" }}>
      <Badge variant="primary" size="sm">
        Small
      </Badge>
      <Badge variant="primary" size="md">
        Medium
      </Badge>
      <Badge variant="primary" size="lg">
        Large
      </Badge>
    </div>
  ),
};

export const StatusRow: Story = {
  render: () => (
    <div
      style={{
        display: "flex",
        gap: 8,
        flexWrap: "wrap",
        alignItems: "center",
      }}
    >
      <Badge variant="success" leftIcon="●">
        Live
      </Badge>
      <Badge variant="warning" leftIcon="◐">
        Pending
      </Badge>
      <Badge variant="danger" leftIcon="✕">
        Failed
      </Badge>
      <Badge variant="neutral" leftIcon="○">
        Draft
      </Badge>
      <Badge variant="info" leftIcon="ℹ">
        Review
      </Badge>
    </div>
  ),
};

export const DismissibleTags: Story = {
  render: () => {
    const [tags, setTags] = useState([
      "React",
      "TypeScript",
      "Vite",
      "Storybook",
    ]);
    const remove = (tag: string) => setTags((t) => t.filter((x) => x !== tag));
    return (
      <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
        {tags.map((tag) => (
          <Badge
            key={tag}
            variant="primary"
            appearance="subtle"
            onDismiss={() => remove(tag)}
          >
            {tag}
          </Badge>
        ))}
        {tags.length === 0 && (
          <span style={{ fontSize: 12, color: "#888" }}>All tags removed</span>
        )}
      </div>
    );
  },
};

export const DotsShowcase: Story = {
  render: () => (
    <div style={{ display: "flex", gap: 16, alignItems: "center" }}>
      <div
        style={{ display: "flex", alignItems: "center", gap: 6, fontSize: 13 }}
      >
        <Badge variant="success" dot pulse /> Online
      </div>
      <div
        style={{ display: "flex", alignItems: "center", gap: 6, fontSize: 13 }}
      >
        <Badge variant="warning" dot pulse /> Away
      </div>
      <div
        style={{ display: "flex", alignItems: "center", gap: 6, fontSize: 13 }}
      >
        <Badge variant="danger" dot /> Offline
      </div>
      <div
        style={{ display: "flex", alignItems: "center", gap: 6, fontSize: 13 }}
      >
        <Badge variant="neutral" dot /> Unknown
      </div>
    </div>
  ),
};

export const RealWorldUsage: Story = {
  render: () => (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        gap: 16,
        minWidth: 320,
      }}
    >
      {/* Task row */}
      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          padding: "12px 16px",
          background: "#FAFAFA",
          borderRadius: 8,
          border: "1px solid #E8E8E8",
        }}
      >
        <span style={{ fontSize: 13, fontWeight: 500 }}>
          Deploy to production
        </span>
        <Badge variant="warning" appearance="subtle">
          Pending
        </Badge>
      </div>

      {/* User row */}
      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: 10,
          padding: "12px 16px",
          background: "#FAFAFA",
          borderRadius: 8,
          border: "1px solid #E8E8E8",
        }}
      >
        <div
          style={{
            width: 32,
            height: 32,
            borderRadius: "50%",
            background: "#0F62FE",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            color: "#fff",
            fontSize: 12,
            fontWeight: 700,
          }}
        >
          YN
        </div>
        <div style={{ flex: 1 }}>
          <div style={{ fontSize: 13, fontWeight: 600 }}>Your Name</div>
          <div style={{ fontSize: 11, color: "#888" }}>yourname@email.com</div>
        </div>
        <Badge variant="success" appearance="filled" size="sm">
          Senior
        </Badge>
      </div>

      {/* Tags row */}
      <div style={{ display: "flex", gap: 6, flexWrap: "wrap" }}>
        {["React", "TypeScript", "Node.js", "Design Systems"].map((t) => (
          <Badge key={t} variant="neutral" appearance="outline" size="sm">
            {t}
          </Badge>
        ))}
      </div>
    </div>
  ),
};
