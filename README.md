# Todo Application - UI Improvements Project

A React-based todo application with various UI issues and areas for improvement. This project is designed for feature improvements and bug fixes focused on the user interface.

## Features

- Add, edit, and delete todos
- Mark todos as completed
- Filter todos (All, Active, Completed)
- **Search + sort** todos (by created date or priority)
- **Priority tags** (High/Medium/Low) with badges
- Statistics panel with **completion progress bar**
- Local storage persistence
- Inline editing with validation and duplicate detection
- Responsive, accessible UI with improved focus states

## UI Improvements Implemented

- **Responsive layout** across header, filters, and forms
- **Accessibility**: sr-only labels, aria-live regions, aria-pressed, progressbar, focus rings
- **Validation feedback**: Empty/duplicate todo messages, disabled states
- **Visual polish**: Priority badges, hover states, subtle animations (with reduced-motion support)
- **Empty state** copy remains clear and centered
- **Keyboard support**: Enter/Escape in edit mode; explicit Save/Cancel controls

## Getting Started

### Prerequisites

- Node.js (v14 or higher)
- npm or yarn

### Installation

1. Install dependencies:
```bash
npm install
```

2. Start the development server:
```bash
npm start
```

3. Open [http://localhost:3000](http://localhost:3000) to view it in the browser.

## Project Structure

```
src/
  components/
    AddTodoForm.js       - Form for adding new todos
    FilterBar.js         - Filter buttons for todos
    StatsPanel.js        - Statistics display
    TodoItem.js          - Individual todo item component
    TodoList.js          - List container for todos
  App.js                 - Main application component
  App.css                - Main application styles
  index.js               - Application entry point
  index.css              - Global styles
```

## Available Scripts

- `npm start` - Runs the app in development mode
- `npm build` - Builds the app for production
- `npm test` / `npm run test:unit` - Launches Jest/RTL test runner (CI-friendly)
- `npm run test:e2e` - Runs Playwright end-to-end tests (requires browsers: `npx playwright install chromium`)
- `npm run test:all` - Runs unit then e2e tests

### E2E Notes
Playwright expects the app on `http://localhost:3000`. The config will auto-start a dev server (`npm start`). If the port is busy, stop other processes or adjust `playwright.config.js`.

## Technologies Used

- React 18.2.0
- CSS3
- Local Storage API

## Contributing

This project is designed for UI improvements. Focus on:
- Enhancing user experience
- Improving accessibility
- Adding visual polish
- Fixing layout issues
- Implementing better feedback mechanisms



