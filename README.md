# AITI Guru - Product Management System

A modern React application for managing products with authentication, built with Vite, TypeScript, Ant Design, and MobX-state-tree.

## Installation

```bash
npm install
```

## Setup
```bash
touch .env
```
add line VITE_DUMMY_API_BASE_URL=https://dummyjson.com/

## Development

```bash
npm run dev
```

## Сredentials for testing
username: emilys
password: emilyspass

## Features

- ✅ **Authentication**: Login/registration with persistent session tokens
- ✅ **Product Management**: View, search, sort, and add products
- ✅ **Advanced Filtering**: Search with debounce
- ✅ **Sorting**: Sort by any column with localStorage persistence
- ✅ **Pagination**: 20 items per page with navigation
- ✅ **New Products**: Add products via modal dialog
- ✅ **Visual Feedback**: Progress bar during data fetching
- ✅ **Responsive Design**: Works on desktop and mobile devices
- ✅ **Comprehensive Tests**: Unit and integration tests with Jest

## Tech Stack

- **Framework**: React 18 + TypeScript
- **Build Tool**: Vite
- **UI Library**: Ant Design 6
- **Styling**: Tailwind CSS
- **Routing**: React Router v6
- **State Management**: MobX-state-tree
- **Testing**: Jest + React Testing Library
- **HTTP Client**: Axios

## Project Structure

```
src/
├── pages/           # Page components (Auth, Products)
├── layouts/         # Layout components (Centered, Common)
├── stores/          # MobX-state-tree stores
├── contexts/        # React contexts
├── utils/           # Utility functions
├── __tests__/       # Test files
├── App.tsx          # Root component
├── main.tsx         # Entry point
└── index.css        # Global styles
```

The application will be available at `http://localhost:5173`

### Demo Credentials

- **Username**: `emilys`
- **Password**: `emilyspass`

## Building

```bash
npm run build
```

## Testing

```bash
# Run tests once
npm run test

# Run tests in watch mode
npm run test:watch

# Generate coverage report
npm run test:coverage
```

## Key Features Explained

### 1. Authentication
- Uses DummyJSON API for user authentication
- Sessions can be persisted in localStorage with "Запомнить меня" checkbox
- Token is automatically restored on page reload

### 2. Product Table
- Displays products in a paginated table (20 items per page)
- Columns include: Title, Brand, SKU, Rating, and Price
- Ratings below 3 are displayed in red
- Full row selection with checkboxes
- Select all functionality

### 3. Sorting
- Click any column header to sort
- Sorting preference is saved to localStorage
- Sorting is sent to API with each request

### 4. Search
- Search input with debounce (500ms)
- Searches product title and description
- Results update in real-time

### 5. Add Product
- Click "Добавить" button to open modal
- Modal allows entering product details
- Shows success notification after adding
- New products appear at the top of the list

### 6. Loading States
- Progress bar shows during data fetching
- Buttons are disabled while loading
- Clear loading/error feedback

## API Endpoints

- **Authentication**: `https://dummyjson.com/auth/login`
- **Products**: `https://dummyjson.com/products`
- **Search**: `https://dummyjson.com/products/search`

## Environment Setup

The application uses Node.js 24 (as specified in the instructions).

## License

MIT
