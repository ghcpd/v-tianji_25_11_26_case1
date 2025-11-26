# Todo Application - UI Improvements Project

A React-based todo application with various UI issues and areas for improvement. This project is designed for feature improvements and bug fixes focused on the user interface.

## Features

- Add, edit, and delete todos
- Mark todos as completed
- Filter todos (All, Active, Completed)
- Statistics panel showing todo counts
- Local storage persistence

## UI Issues to Address

This application contains several UI/UX issues that need improvement:

1. **Responsive Design**: The layout may not work well on mobile devices
2. **Accessibility**: Missing ARIA labels and keyboard navigation improvements
3. **Visual Feedback**: Limited loading states, transitions, and animations
4. **Error Handling**: No visual error messages or validation feedback
5. **Color Contrast**: Some text may not meet WCAG accessibility standards
6. **Button States**: Missing disabled states and better hover effects
7. **Empty States**: Could be more engaging
8. **Form Validation**: No visual feedback for invalid inputs
9. **Animations**: Missing smooth transitions and micro-interactions
10. **Typography**: Font sizes and spacing could be improved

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
- `npm test` - Launches the test runner

## Changes, Fixes, and Improvements

This project includes the following UI improvements and bug fixes:

- Confirm deletion of individual todo items to prevent accidental deletion
- Confirm clearing all completed todos
- Replace onBlur edit save with explicit Save/Cancel buttons to avoid accidental commits
- Disable Add button when input is empty and add aria-disabled attribute
- Add ARIA attributes for filter buttons and role on filter bar for keyboard users
- Add accessible progress indicator to `StatsPanel` showing completed percentage
- Styling improvements for edit buttons and disabled states
- Added comprehensive unit and integration tests using React Testing Library

## Test & Run Commands

Install dependencies:
```powershell
npm install
```

Run tests:
```powershell
npm test -- --watchAll=false
```

Start the app:
```powershell
npm start
```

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



