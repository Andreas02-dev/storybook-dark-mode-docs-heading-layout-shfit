import type { Preview } from "@storybook/react-vite";
import { themes } from "storybook/theming";

// Uncomment this import to verify the proposed addon-side CSS fix locally.
// import "./docs-anchor-layout-fix.css";

const preview: Preview = {
  parameters: {
    darkMode: {
      current: "dark",
      dark: {
        ...themes.dark,
      },
      light: {
        ...themes.light,
      },
    },
  },
};

export default preview;
