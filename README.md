# Daily Expense Tracker

A modern React TypeScript application for tracking daily, monthly, and yearly expenses with a beautiful user interface and comprehensive authentication system.

## Features

- **Authentication System**: Complete login and signup functionality with form validation
- **Landing Dashboard**: Main navigation hub with access to all features
- **Expense Input**: Add new expenses with categories, descriptions, and dates
- **Expense Summary**: View expense summaries for today, this month, and this year
- **Currency Support**: Multi-currency expense tracking with currency selector
- **Responsive Design**: Works perfectly on desktop, tablet, and mobile devices
- **Local Storage**: Data persists in browser localStorage
- **Error Handling**: Comprehensive error boundaries and toast notifications
- **TypeScript**: Full TypeScript support for better development experience

## Modules

1. **Login Page**: User authentication with modern UI and form validation
2. **Signup Page**: User registration with password confirmation and validation
3. **Landing Page**: Dashboard with navigation to other modules and currency selection
4. **Expense Input**: Form to add new expenses with categories and currency support
5. **Summary**: Comprehensive expense overview with daily, monthly, and yearly totals
6. **Error Boundary**: Graceful error handling throughout the application

## Getting Started

### Prerequisites

- Node.js (version 14 or higher)
- npm or yarn

### Installation

1. Clone the repository or navigate to the project directory
2. Install dependencies:
   ```bash
   npm install
   ```

3. Start the development server:
   ```bash
   npm start
   ```

4. Open [http://localhost:3001](http://localhost:3001) to view it in the browser

### Demo Authentication

For demonstration purposes, you can use any valid credentials:
- **Login**: Any email and password combination
- **Signup**: Fill in all required fields (first name, last name, email, password, confirm password)

## Project Structure

```
src/
├── components/
│   ├── Login.tsx              # Login page component with modern UI
│   ├── Signup.tsx             # Signup page component with validation
│   ├── Landing.tsx            # Dashboard landing page with navigation
│   ├── ExpenseInput.tsx       # Expense input form with categories
│   ├── Summary.tsx            # Expense summary and reports
│   ├── CurrencySelector.tsx   # Currency selection component
│   ├── ErrorBoundary.tsx      # Error boundary for graceful error handling
│   ├── Loading.tsx            # Loading component
│   └── Toast.tsx              # Toast notification component
├── contexts/
│   └── ToastContext.tsx       # Toast notification context
├── types/
│   └── index.ts               # TypeScript type definitions
├── utils/
│   └── currencyUtils.ts       # Currency utility functions
├── App.tsx                    # Main app component with routing
├── App.css                    # App-specific styles
├── index.tsx                  # Application entry point
├── index.css                  # Global styles
└── theme.css                  # Theme-specific styles
```

## Technologies Used

- **React 18** with TypeScript
- **React Router DOM** for navigation
- **CSS3** with modern design patterns and glassmorphism effects
- **Local Storage** for data persistence
- **TypeScript** for type safety and better development experience

## Features in Detail

### Authentication System
- **Login**: Beautiful gradient background with form validation
- **Signup**: Complete registration form with password confirmation
- **Form Validation**: Real-time validation with error messages
- **Loading States**: Smooth loading animations during authentication
- **Error Handling**: Comprehensive error messages and user feedback

### Expense Management
- **Multiple Categories**: Predefined expense categories with icons
- **Currency Support**: Multi-currency expense tracking
- **Date Picker**: Easy date selection for expenses
- **Amount Validation**: Proper number formatting and validation
- **Description Field**: Detailed expense descriptions

### Summary Dashboard
- **Real-time Calculations**: Live expense calculations
- **Daily, Monthly, Yearly Totals**: Comprehensive expense overview
- **Recent Expenses Table**: Latest expense entries
- **Currency Formatting**: Proper currency display with symbols

### UI/UX Features
- **Glassmorphism Design**: Modern glass-like UI elements
- **Responsive Layout**: Perfect on all device sizes
- **Smooth Animations**: Hover effects and transitions
- **Toast Notifications**: User feedback for actions
- **Error Boundaries**: Graceful error handling
- **Loading States**: Loading indicators for better UX

## TypeScript Support

The application is fully written in TypeScript, providing:
- **Type Safety**: Compile-time error checking
- **Better IDE Support**: Enhanced autocomplete and refactoring
- **Interface Definitions**: Clear type definitions for all data structures
- **Component Props**: Typed component props for better development experience

## Currency Support

- **Multi-currency**: Support for multiple currencies (USD, EUR, GBP, etc.)
- **Currency Selector**: Easy currency switching
- **Local Storage**: Currency preference persists across sessions
- **Formatting**: Proper currency formatting with symbols

## Future Enhancements

- Backend integration with database
- User profile management
- Expense categories customization
- Export functionality (PDF, CSV)
- Charts and graphs for expense visualization
- Budget setting and tracking
- Receipt image upload
- Expense sharing between users
- Advanced analytics and insights

## Development

### Available Scripts

- `npm start` - Runs the app in development mode
- `npm run build` - Builds the app for production
- `npm test` - Launches the test runner
- `npm run eject` - Ejects from Create React App (not recommended)

### Code Quality

- TypeScript for type safety
- ESLint for code linting
- Prettier for code formatting
- Error boundaries for graceful error handling

## Contributing

Feel free to contribute to this project by submitting issues or pull requests. Please ensure all code follows the existing TypeScript patterns and includes proper type definitions.
