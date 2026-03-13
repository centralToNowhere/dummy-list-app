## 🚀 Getting Started

### Install Dependencies
```bash
npm install
```

### Development
```bash
npm run dev
```
Open `http://localhost:5173/` in your browser.

### Build for Production
```bash
npm run build
```

### Run Tests
```bash
npm run test              # Run tests once
npm run test:watch       # Run in watch mode
npm run test:coverage    # Generate coverage report
```

## 📦 Dependencies

### Main Libraries
- **React 18** - UI framework
- **Vite** - Build tool
- **TypeScript** - Type safety
- **Ant Design 6** - UI component library
- **Tailwind CSS** - Styling
- **React Router v6** - Client-side routing
- **MobX & MobX-state-tree** - State management
- **Axios** - HTTP client

### Development & Testing
- **Jest** - Testing framework
- **React Testing Library** - Component testing
- **Babel** - JavaScript transpiler

## 📝 Notes

### API Endpoints Used
- Authentication: `https://dummyjson.com/auth/login`
- Products List: `https://dummyjson.com/products`
- Products Search: `https://dummyjson.com/products/search?q=query`

### Data Persistence
- **Auth Token**: Stored in localStorage (when "Запомнить меня" is checked)
- **Sorting Preferences**: Stored in localStorage
- **Session State**: Auto-restored on page reload

### Styling Approach
- Ant Design ConfigProvider for UI theming
- Tailwind CSS for layout and utility classes
- CSS Modules support for component-specific styles

## 🔍 Key Implementation Details

### Store Initialization
The app initializes on startup by:
1. Creating MobX-state-tree stores
2. Restoring auth token from localStorage if available
3. Restoring sorting preferences from localStorage
4. Setting store status to "Ready"

### Debouncing
- Search queries debounced by 500ms
- Reduces API calls during typing
- Products fetched immediately on focus

### Error Handling
- Try-catch blocks in all async operations
- User-friendly error messages in UI
- Console logging for debugging

### Type Safety
- Full TypeScript implementation
- Strict mode enabled
- Type-safe store operations with MST

## 🎉 Ready to Use!

The application is fully functional and ready for development. All features work with the DummyJSON API endpoints.

Start the dev server with `npm run dev` and login with:
- **Username**: emilys
- **Password**: emilyspass

Enjoy building! 🚀
