import { injectable } from 'inversify';
import Database from 'better-sqlite3';
import { Recipe, RecipeIngredient } from '../domain/Recipe';
import { BaseRepository } from '../../shared/base/BaseRepository';
import { NotFoundError } from '../../shared/errors/AppError';

export interface IRecipeRepository {
  create(recipe: Omit<Recipe, 'id' | 'ingredients' | 'createdAt' | 'updatedAt'>, ingredients: Array<{foodId: number, amount: number, unit: string}>): Recipe;
  findById(id: number): Recipe | null;
  findAll(): Recipe[];
  update(id: number, recipe: Partial<Omit<Recipe, 'id' | 'ingredients' | 'createdAt' | 'updatedAt'>>, ingredients?: Array<{foodId: number, amount: number, unit: string}>): Recipe;
  delete(id: number): void;
}

@injectable()
export class RecipeRepository extends BaseRepository<Recipe> implements IRecipeRepository {
  constructor(db: Database.Database) {
    super(db);
  }

  create(recipe: Omit<Recipe, 'id' | 'ingredients' | 'createdAt' | 'updatedAt'>, ingredients: Array<{foodId: number, amount: number, unit: string}>): Recipe {
    try {
      const now = new Date().toISOString();
      const stmt = this.db.prepare(`
        INSERT INTO recipes (name, description, instructions, prep_time, cook_time, servings, created_at, updated_at)
        VALUES (?, ?, ?, ?, ?, ?, ?, ?)
      `);

      const result = stmt.run(
        recipe.name,
        recipe.description,
        recipe.instructions,
        recipe.prepTime,
        recipe.cookTime,
        recipe.servings,
        now,
        now
      );

      const recipeId = result.lastInsertRowid as number;

      // Insert ingredients
      this.insertIngredients(recipeId, ingredients);

      return this.findById(recipeId)!;
    } catch (error) {
      this.handleError(error, 'create recipe');
    }
  }

  findById(id: number): Recipe | null {
    try {
      const stmt = this.db.prepare('SELECT * FROM recipes WHERE id = ?');
      const row = stmt.get(id) as any;
      
      if (!row) return null;

      const ingredients = this.getIngredients(id);
      return this.mapToRecipe(row, ingredients);
    } catch (error) {
      this.handleError(error, 'find recipe by id');
    }
  }

  findAll(): Recipe[] {
    try {
      const stmt = this.db.prepare('SELECT * FROM recipes ORDER BY created_at DESC');
      const rows = stmt.all() as any[];
      
      return rows.map(row => {
        const ingredients = this.getIngredients(row.id);
        return this.mapToRecipe(row, ingredients);
      });
    } catch (error) {
      this.handleError(error, 'find all recipes');
    }
  }

  update(id: number, recipe: Partial<Omit<Recipe, 'id' | 'ingredients' | 'createdAt' | 'updatedAt'>>, ingredients?: Array<{foodId: number, amount: number, unit: string}>): Recipe {
    try {
      const existing = this.findById(id);
      if (!existing) {
        throw new NotFoundError('Recipe', id);
      }

      const updates: string[] = [];
      const values: any[] = [];

      if (recipe.name !== undefined) {
        updates.push('name = ?');
        values.push(recipe.name);
      }
      if (recipe.description !== undefined) {
        updates.push('description = ?');
        values.push(recipe.description);
      }
      if (recipe.instructions !== undefined) {
        updates.push('instructions = ?');
        values.push(recipe.instructions);
      }
      if (recipe.prepTime !== undefined) {
        updates.push('prep_time = ?');
        values.push(recipe.prepTime);
      }
      if (recipe.cookTime !== undefined) {
        updates.push('cook_time = ?');
        values.push(recipe.cookTime);
      }
      if (recipe.servings !== undefined) {
        updates.push('servings = ?');
        values.push(recipe.servings);
      }

      updates.push('updated_at = ?');
      values.push(new Date().toISOString());

      values.push(id);

      const stmt = this.db.prepare(`
        UPDATE recipes SET ${updates.join(', ')} WHERE id = ?
      `);
      stmt.run(...values);

      // Update ingredients if provided
      if (ingredients !== undefined) {
        // Delete existing ingredients
        const deleteStmt = this.db.prepare('DELETE FROM recipe_ingredients WHERE recipe_id = ?');
        deleteStmt.run(id);
        
        // Insert new ingredients
        this.insertIngredients(id, ingredients);
      }

      return this.findById(id)!;
    } catch (error) {
      this.handleError(error, 'update recipe');
    }
  }

  delete(id: number): void {
    try {
      const stmt = this.db.prepare('DELETE FROM recipes WHERE id = ?');
      const result = stmt.run(id);
      
      if (result.changes === 0) {
        throw new NotFoundError('Recipe', id);
      }
    } catch (error) {
      this.handleError(error, 'delete recipe');
    }
  }

  private insertIngredients(recipeId: number, ingredients: Array<{foodId: number, amount: number, unit: string}>): void {
    const stmt = this.db.prepare(`
      INSERT INTO recipe_ingredients (recipe_id, food_id, amount, unit)
      VALUES (?, ?, ?, ?)
    `);

    for (const ingredient of ingredients) {
      stmt.run(recipeId, ingredient.foodId, ingredient.amount, ingredient.unit);
    }
  }

  private getIngredients(recipeId: number): RecipeIngredient[] {
    const stmt = this.db.prepare(`
      SELECT ri.id, ri.recipe_id, ri.food_id, ri.amount, ri.unit, f.name as food_name
      FROM recipe_ingredients ri
      JOIN foods f ON ri.food_id = f.id
      WHERE ri.recipe_id = ?
    `);
    
    const rows = stmt.all(recipeId) as any[];
    
    return rows.map(row => new RecipeIngredient(
      row.id,
      row.recipe_id,
      row.food_id,
      row.food_name,
      row.amount,
      row.unit
    ));
  }

  private mapToRecipe(row: any, ingredients: RecipeIngredient[]): Recipe {
    return new Recipe(
      row.id,
      row.name,
      row.description,
      row.instructions,
      row.prep_time,
      row.cook_time,
      row.servings,
      ingredients,
      new Date(row.created_at),
      new Date(row.updated_at)
    );
  }
}

