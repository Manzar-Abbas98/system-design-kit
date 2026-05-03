import type { Preview } from "@storybook/react-vite";

const preview: Preview = {
  parameters: {
    layout: "centered", // ← center all stories

    backgrounds: {
      // ← add background switcher
      default: "light",
      values: [
        { name: "light", value: "#FAFAFA" },
        { name: "dark", value: "#161616" },
        { name: "white", value: "#FFFFFF" },
      ],
    },

    controls: {
      matchers: {
        color: /(background|color)$/i,
        date: /Date$/i,
      },
    },

    a11y: {
      test: "todo", // ← kept your existing config
    },
  },
};

export default preview;
