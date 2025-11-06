import Database from 'better-sqlite3';
import { app } from 'electron';
import * as path from 'path';

export class DatabaseConnection {
  private static instance: Database.Database;

  public static getInstance(): Database.Database {
    if (!DatabaseConnection.instance) {
      const dbPath = path.join(app.getPath('userData'), 'recipes.db');
      DatabaseConnection.instance = new Database(dbPath);
      DatabaseConnection.instance.pragma('journal_mode = WAL');
      DatabaseConnection.initialize();
    }
    return DatabaseConnection.instance;
  }

  private static initialize(): void {
    const db = DatabaseConnection.instance;

    // Foods table
    db.exec(`
      CREATE TABLE IF NOT EXISTS foods (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        name TEXT NOT NULL,
        description TEXT,
        calories REAL,
        protein REAL,
        carbs REAL,
        fat REAL,
        unit TEXT NOT NULL,
        created_at TEXT NOT NULL,
        updated_at TEXT NOT NULL
      )
    `);

    // Recipes table
    db.exec(`
      CREATE TABLE IF NOT EXISTS recipes (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        name TEXT NOT NULL,
        description TEXT,
        instructions TEXT,
        prep_time INTEGER,
        cook_time INTEGER,
        servings INTEGER,
        created_at TEXT NOT NULL,
        updated_at TEXT NOT NULL
      )
    `);

    // Recipe ingredients table (junction table)
    db.exec(`
      CREATE TABLE IF NOT EXISTS recipe_ingredients (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        recipe_id INTEGER NOT NULL,
        food_id INTEGER NOT NULL,
        amount REAL NOT NULL,
        unit TEXT NOT NULL,
        FOREIGN KEY (recipe_id) REFERENCES recipes(id) ON DELETE CASCADE,
        FOREIGN KEY (food_id) REFERENCES foods(id) ON DELETE CASCADE
      )
    `);

    // Create indexes for better performance
    db.exec(`
      CREATE INDEX IF NOT EXISTS idx_recipe_ingredients_recipe_id 
      ON recipe_ingredients(recipe_id)
    `);
    
    db.exec(`
      CREATE INDEX IF NOT EXISTS idx_recipe_ingredients_food_id 
      ON recipe_ingredients(food_id)
    `);
  }

  public static close(): void {
    if (DatabaseConnection.instance) {
      DatabaseConnection.instance.close();
    }
  }
}

