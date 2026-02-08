# Kanban Board

A fully functional Kanban board built with React and TypeScript, featuring drag-and-drop functionality, inline editing, and responsive design.

## Features

- **Three Default Columns**: Todo, In Progress, Done
- **Add/Delete Cards**: Add new cards to any column or delete existing ones
- **Drag & Drop**: Move cards between columns with smooth animations
- **Inline Editing**: Double-click any card to edit its title
- **Responsive Design**: Works seamlessly on desktop and mobile devices
- **Card Count**: Shows the number of cards in each column
- **Clean UI**: Modern, minimal design with smooth transitions

## Tech Stack

- **React 18** with TypeScript
- **@dnd-kit** for drag-and-drop functionality
- **CSS3** for responsive styling
- **React Hooks** for state management

## Getting Started

1. Install dependencies:
```bash
npm install
```

2. Start the development server:
```bash
npm start
```

3. Open [http://localhost:3000](http://localhost:3000) to view it in the browser.

## Usage

### Adding Cards
- Click the "+ Add Card" button in any column
- Type the card title and press Enter or click outside to save

### Editing Cards
- Double-click on any card to edit its title
- Press Enter to save or Escape to cancel

### Moving Cards
- Drag and drop cards between columns
- Cards maintain their order within each column

### Deleting Cards
- Click the trash can icon on any card to delete it

## Project Structure

```
src/
├── components/
│   ├── Board/
│   │   ├── Board.tsx
│   │   └── Board.css
│   ├── Column/
│   │   ├── Column.tsx
│   │   └── Column.css
│   └── Card/
│       ├── Card.tsx
│       └── Card.css
├── types/
│   └── index.ts
├── App.tsx
├── App.css
└── index.tsx
```

## Component Architecture

- **Board**: Main container managing state and drag-and-drop context
- **Column**: Individual column with add/delete functionality
- **Card**: Individual card with inline editing and delete capability

## Responsive Design

- Desktop: Horizontal scrolling columns
- Tablet/Mobile: Vertically stacked columns
- Optimized touch interactions for mobile devices

## Available Scripts

- `npm start` - Runs the app in development mode
- `npm build` - Builds the app for production
- `npm test` - Launches the test runner
- `npm run eject` - Ejects from Create React App (one-way operation)
