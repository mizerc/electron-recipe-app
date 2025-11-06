# Quick Start Guide

## Installation and Setup

1. **Install dependencies** (this might take a few minutes):
   ```bash
   npm install
   ```

2. **Build the application**:
   ```bash
   npm run build
   ```

3. **Start the application**:
   ```bash
   npm start
   ```

## First Steps

### 1. Add Your First Food
- Navigate to **Foods** from the top menu
- Click **"+ Add New Food"**
- Fill in the form:
  - Name: e.g., "Chicken Breast"
  - Unit: e.g., "g" or "oz"
  - Optionally add nutritional info (calories, protein, carbs, fat)
- Click **"Create Food"**

### 2. Create Your First Recipe
- Navigate to **Recipes** from the top menu
- Click **"+ Add New Recipe"**
- Fill in the recipe details:
  - Name: e.g., "Grilled Chicken Salad"
  - Description, Instructions (optional)
  - Prep Time, Cook Time, Servings (optional)
- Add ingredients:
  - Click **"+ Add Ingredient"**
  - Select a food from the dropdown
  - Enter amount and unit
  - Add more ingredients as needed
- Click **"Create Recipe"**

### 3. Explore the Dashboard
- Navigate to **Dashboard** to see:
  - Statistics (total foods, recipes, ingredients)
  - Recent foods and recipes
  - Quick access buttons

## Tips

- **Edit items**: Click the ✏️ Edit icon on any item in the table
- **Delete items**: Click the 🗑️ Delete icon (will ask for confirmation)
- **View details**: Click the 👁️ View icon or click anywhere on the row
- **Navigation**: Use the top bar to switch between Dashboard, Foods, and Recipes

## Data Storage

Your data is stored locally in:
- **macOS**: `~/Library/Application Support/electron-sqlite-recipes/recipes.db`
- **Windows**: `%APPDATA%/electron-sqlite-recipes/recipes.db`
- **Linux**: `~/.config/electron-sqlite-recipes/recipes.db`

The database is created automatically on first run.

## Development Mode

For development with hot reload:
```bash
npm run dev
```

This will watch for changes and automatically rebuild and restart the application.

## Troubleshooting

### "Module not found" errors
Run `npm install` again to ensure all dependencies are installed.

### "Cannot find module 'better-sqlite3'" or NODE_MODULE_VERSION mismatch
This native module needs to be rebuilt for Electron. This should happen automatically via the postinstall script, but if needed, run:
```bash
npm run rebuild
```

Or manually:
```bash
npx electron-rebuild -f -w better-sqlite3
```

### Database errors
Delete the database file and restart the application to recreate it:
```bash
# macOS
rm ~/Library/Application\ Support/electron-sqlite-recipes/recipes.db
```

### Port already in use (development)
Make sure no other instance is running. Kill any webpack or electron processes and try again.

## Features Overview

### Foods Management
- ✅ Add, edit, delete food items
- ✅ Track nutritional information
- ✅ Define measurement units
- ✅ Sortable table view

### Recipes Management
- ✅ Create complex recipes
- ✅ Add multiple ingredients
- ✅ Track cooking times and servings
- ✅ Full CRUD operations

### Dashboard
- ✅ Real-time statistics
- ✅ Recent items overview
- ✅ Quick actions

Enjoy using Recipe Manager! 🎉

