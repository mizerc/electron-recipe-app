# Recipe Manager - Enterprise Electron Application

A professional, enterprise-level Electron application for managing foods and recipes, built with a clean architecture and modern technologies.

## 📸 Screenshots

### Dashboard

![Dashboard](./screenshots/ss1.png)
*Overview with statistics and quick access to foods and recipes*

### Foods Management
![Foods List](./screenshots/ss2.png)
*Manage your food database with nutritional information*

### Recipe Management
![Recipe List](./screenshots/ss3.png)
*Create and organize your recipes*

## 🏗️ Architecture

This application follows enterprise architecture principles with clear separation of concerns:

### Backend (Main Process)
- **Domain Layer**: Business entities and domain models
- **Repository Layer**: Data access with SQLite
- **Use Cases**: Business logic encapsulation
- **Services**: Orchestration of use cases
- **Controllers**: Request handling and response formatting
- **DTOs**: Data transfer objects with validation
- **IPC Handlers**: Electron IPC communication
- **Dependency Injection**: InversifyJS for IoC container
- **Error Handling**: Centralized error management

### Frontend (Renderer Process)
- **React**: UI component library
- **TypeScript**: Type-safe development
- **Styled Components**: CSS-in-JS styling
- **React Router**: Client-side routing
- **API Service Layer**: Abstracted IPC communication

## 🛠️ Technologies

- **Electron**: Desktop application framework
- **React**: Frontend UI library
- **TypeScript**: Type-safe JavaScript
- **SQLite (better-sqlite3)**: Local database
- **InversifyJS**: Dependency injection
- **Class Validator**: DTO validation
- **Styled Components**: Styling solution
- **React Router**: Navigation
- **Webpack**: Module bundler

## 📁 Project Structure

```
electron-sqlite-2/
├── src/
│   ├── main/                    # Electron main process
│   │   ├── database/            # Database connection
│   │   ├── shared/              # Shared infrastructure
│   │   │   ├── di/              # Dependency injection
│   │   │   ├── errors/          # Error handling
│   │   │   ├── validators/      # Validators
│   │   │   └── base/            # Base classes
│   │   ├── foods/               # Foods module
│   │   │   ├── domain/          # Domain models
│   │   │   ├── repositories/    # Data access
│   │   │   ├── use-cases/       # Business logic
│   │   │   ├── services/        # Service layer
│   │   │   ├── controllers/     # Controllers
│   │   │   ├── dto/             # Data transfer objects
│   │   │   └── ipc-handlers/    # IPC handlers
│   │   └── recipes/             # Recipes module
│   │       └── [same structure as foods]
│   └── renderer/                # React application
│       ├── components/          # Reusable UI components
│       ├── pages/               # Page components
│       ├── services/            # API service layer
│       └── types/               # TypeScript definitions
├── package.json
├── tsconfig.json
└── webpack configs
```

## 🚀 Getting Started

### Prerequisites
- Node.js (v18 or higher)
- npm or yarn

### Installation

1. Install dependencies:
```bash
npm install
```

   **Note**: The postinstall script will automatically rebuild native modules for Electron.

2. Build the application:
```bash
npm run build
```

3. Start the application:
```bash
npm start
```

### Development Mode

For development with hot reload:

```bash
npm run dev
```

This will:
- Watch and rebuild the main process
- Watch and rebuild the renderer process
- Automatically restart Electron on changes

## 📋 Features

### Foods Management
- ✅ Add, edit, and delete food items
- ✅ Track nutritional information (calories, protein, carbs, fat)
- ✅ Define measurement units
- ✅ View foods in a sortable table
- ✅ Quick actions (view, edit, delete)

### Recipes Management
- ✅ Create and manage recipes
- ✅ Add multiple ingredients from foods database
- ✅ Set preparation and cooking times
- ✅ Define serving sizes
- ✅ Write cooking instructions
- ✅ View all recipe details

### Dashboard
- ✅ Overview statistics
- ✅ Recent foods and recipes
- ✅ Quick access to common actions
- ✅ Visual metrics and insights

### UI/UX
- ✅ Professional, modern design
- ✅ Full-width navigation bar
- ✅ Responsive layout
- ✅ Smooth transitions and animations
- ✅ Intuitive navigation
- ✅ Form validation

## 🗄️ Database Schema

### Foods Table
- id (INTEGER PRIMARY KEY)
- name (TEXT)
- description (TEXT)
- calories (REAL)
- protein (REAL)
- carbs (REAL)
- fat (REAL)
- unit (TEXT)
- created_at (TEXT)
- updated_at (TEXT)

### Recipes Table
- id (INTEGER PRIMARY KEY)
- name (TEXT)
- description (TEXT)
- instructions (TEXT)
- prep_time (INTEGER)
- cook_time (INTEGER)
- servings (INTEGER)
- created_at (TEXT)
- updated_at (TEXT)

### Recipe Ingredients Table
- id (INTEGER PRIMARY KEY)
- recipe_id (INTEGER)
- food_id (INTEGER)
- amount (REAL)
- unit (TEXT)

## 🎨 Design System

### Colors
- Primary: Linear gradient (#8ba888 → #92b4a7) - Natural sage to mint
- Background: #fafaf8 - Warm light
- Cards: White with subtle shadows
- Text: Gray scale (#111827 → #9ca3af)
- Error: #e07856 - Soft terracotta

### Typography
- System fonts for optimal performance
- Clear hierarchy with font sizes
- Font weights for emphasis

## 🔒 Data Validation

All inputs are validated using class-validator with:
- Required field validation
- Type checking
- Range validation (min/max values)
- Custom business rules

## 🐛 Error Handling

Comprehensive error handling with:
- Custom error classes (AppError, ValidationError, NotFoundError, DatabaseError)
- Centralized error handler
- User-friendly error messages
- Graceful fallbacks

## 📝 Scripts

- `npm start` - Build and start the application
- `npm run dev` - Development mode with hot reload
- `npm run build` - Build both main and renderer processes
- `npm run build:main` - Build main process only
- `npm run build:renderer` - Build renderer process only
- `npm run watch:main` - Watch main process
- `npm run watch:renderer` - Watch renderer process

## 🤝 Contributing

This is an enterprise-level architecture that demonstrates best practices:
- Separation of concerns
- Dependency injection
- Domain-driven design
- Clean architecture
- SOLID principles

## 📄 License

MIT

