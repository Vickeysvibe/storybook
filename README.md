# React UI Component Library

A collection of flexible, modern, and reusable UI components built with React, TypeScript, and Tailwind CSS, and documented with Storybook.

---

## ✨ Features

This library currently includes two main components:

### InputField

- **Multiple Variants**: `outlined`, `filled`, and `ghost` styles.
- **State Management**: Supports `disabled`, `invalid`, and `loading` states.
- **Customizable Sizes**: Comes in `small`, `medium`, and `large` sizes.
- **Enhanced Functionality**: Includes an optional **clear button** and **password visibility toggle**.
- **Helper & Error Text**: Provides slots for helper text and validation error messages.
- **Dark Mode Support**: Styled to be fully compatible with light and dark themes.

### DataTable

- **Dynamic Data Display**: Renders data in a clean, tabular format.
- **Column Sorting**: Supports ascending and descending sorting on specified columns.
- **Row Selection**: Allows for both single and multiple row selection with checkboxes.
- **Loading & Empty States**: Provides clear visual feedback when data is loading or unavailable.
- **Custom Rendering**: Allows for custom cell rendering to display complex data or components.

---

## 🛠️ Tech Stack

- **[React](https://react.dev/)**: A JavaScript library for building user interfaces.
- **[TypeScript](https://www.typescriptlang.org/)**: A typed superset of JavaScript that enhances code quality and maintainability.
- **[Tailwind CSS](https://tailwindcss.com/)**: A utility-first CSS framework for rapid UI development.
- **[Storybook](https://storybook.js.org/)**: A tool for building and documenting UI components in isolation.
- **[Lucide React](https://lucide.dev/)**: A library of beautiful and consistent icons.

---

## 🚀 Getting Started

Follow these instructions to get a copy of the project up and running on your local machine for development and testing purposes.

### Prerequisites

- **Node.js**: Make sure you have Node.js (version 18.x or higher) installed. You can download it from [nodejs.org](https://nodejs.org/).
- **npm** or **yarn**: A package manager for JavaScript.

### Installation

1.  **Clone the repository:**

    ```sh
    git clone [https://github.com/your-username/react-ui-component-library.git](https://github.com/your-username/react-ui-component-library.git)
    ```

2.  **Navigate to the project directory:**

    ```sh
    cd react-ui-component-library
    ```

3.  **Install the dependencies:**
    ```sh
    npm install
    ```
    or if you use yarn:
    ```sh
    yarn install
    ```

---

## 📜 Available Scripts

In the project directory, you can run the following commands:

- **`npm run dev`**: Runs the app in development mode. Open [http://localhost:5173](http://localhost:5173) to view it in your browser.
- **`npm run build`**: Builds the app for production to the `dist` folder.
- **`npm run storybook`**: Starts the Storybook server and opens it in your browser at [http://localhost:6006](http://localhost:6006). This is the recommended way to view and develop components in isolation.
- **`npm run build-storybook`**: Builds a static version of your Storybook documentation, which can be deployed to a web server.

---

## 🧠 Approach

The components in this library were designed with the following principles in mind:

- **Flexibility and Reusability**: Components are built with a flexible API using props, allowing them to be adapted to various use cases without modification.
- **Developer Experience**: TypeScript is used for all components to ensure type safety and provide excellent autocompletion and documentation in modern code editors.
- **Modern Styling**: Tailwind CSS is used for styling to enable rapid, consistent, and maintainable UI development. The components are fully responsive and support dark mode out of the box.
- **Isolation**: Each component is developed and documented in isolation using Storybook, which encourages modular design and simplifies testing and debugging.

---

## 📂 Folder Structure

The project follows a component-based folder structure to keep the code organized and easy to navigate.

```

/
├── .storybook/ \# Storybook configuration files
├── public/ \# Public assets
└── src/
├── components/ \# Reusable UI components
│ ├── DataTable/
│ │ ├── DataTable.tsx
│ │ └── DataTable.stories.tsx
│ └── InputField/
│ ├── InputField.tsx
│ └── InputField.stories.tsx
├── App.tsx \# Main application component for demo purposes
├── index.css \# Global styles and Tailwind directives
└── main.tsx \# Application entry point
├── tailwind.config.js \# Tailwind CSS configuration
└── package.json \# Project dependencies and scripts

```

---

## 📖 Storybook

Storybook is the primary tool for viewing, testing, and interacting with the components in this library.

To explore the components, run the Storybook server:

```sh
npm run storybook
```

This will open the Storybook interface, where you can:

- View all available components and their different stories (states).
- Interact with components in real-time using the "Controls" addon.
- View auto-generated documentation for each component's props.

<!-- end list -->
