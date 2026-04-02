// index.js - Application entry point
// This file is the entry point for the React application.
// It renders the App component into the DOM and wraps it with Redux Provider and Dark Theme.
// The Provider makes the Redux store available to all components in the app.

import React from "react"; // React library for building UI
import ReactDOM from "react-dom/client"; // ReactDOM for rendering to DOM
import { Provider } from "react-redux"; // Redux Provider component
import { store } from "./app/store"; // Redux store configuration
import { ThemeProvider, createTheme } from "@mui/material/styles"; // Material-UI theme
import CssBaseline from "@mui/material/CssBaseline"; // Resets browser default styles
import App from "./App"; // Main App component

// Create a dark theme configuration
// WHAT: Defines a customized Material-UI theme with dark colors
// WHY: Provides consistent dark styling across all Material-UI components
// HOW: createTheme accepts a palette object with mode and color definitions
const darkTheme = createTheme({
  palette: {
    mode: "dark", // Enable dark mode
    background: {
      default: "#121212", // Very dark background
      paper: "#1e1e1e", // Dark paper/card background
    },
    primary: {
      main: "#90caf9", // Light blue for primary elements
    },
    secondary: {
      main: "#f48fb1", // Pink for secondary elements
    },
    text: {
      primary: "#ffffff", // White text
      secondary: "#b0b0b0", // Muted gray text
    },
  },
  typography: {
    fontFamily: '"Roboto", "Helvetica", "Arial", sans-serif',
  },
});

// Create a root container for React 18's concurrent features
// WHAT: Gets the DOM element with id 'root' and creates a React root
// WHY: React 18 uses createRoot for concurrent rendering capabilities
// HOW: document.getElementById finds the div in public/index.html
const root = ReactDOM.createRoot(document.getElementById("root"));

// Render the application
// WHAT: Renders the App component wrapped in Redux Provider and Theme
// WHY: Provider gives all components access to the Redux store; Theme applies dark styling
// HOW: JSX syntax renders the component tree to the DOM
root.render(
    // Provider component from react-redux
    // WHAT: Makes Redux store available to all child components
    // WHY: Components need access to dispatch actions and select state
    // HOW: Takes store as prop and provides context to children
    <Provider store={store}>
        <ThemeProvider theme={darkTheme}>
            <CssBaseline /> {/* Reset browser defaults for consistent dark theme */}
            <App />
        </ThemeProvider>
    </Provider>
);