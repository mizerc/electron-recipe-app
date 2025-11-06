import { injectable } from 'inversify';
import Database from 'better-sqlite3';
import { Food } from '../domain/Food';
import { BaseRepository } from '../../shared/base/BaseRepository';
import { NotFoundError } from '../../shared/errors/AppError';

export interface IFoodRepository {
  create(food: Omit<Food, 'id' | 'createdAt' | 'updatedAt'>): Food;
  findById(id: number): Food | null;
  findAll(): Food[];
  update(id: number, food: Partial<Omit<Food, 'id' | 'createdAt' | 'updatedAt'>>): Food;
  delete(id: number): void;
}

@injectable()
export class FoodRepository extends BaseRepository<Food> implements IFoodRepository {
  constructor(db: Database.Database) {
    super(db);
  }

  create(food: Omit<Food, 'id' | 'createdAt' | 'updatedAt'>): Food {
    try {
      const now = new Date().toISOString();
      const stmt = this.db.prepare(`
        INSERT INTO foods (name, description, calories, protein, carbs, fat, unit, created_at, updated_at)
        VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)
      `);

      const result = stmt.run(
        food.name,
        food.description,
        food.calories,
        food.protein,
        food.carbs,
        food.fat,
        food.unit,
        now,
        now
      );

      return this.findById(result.lastInsertRowid as number)!;
    } catch (error) {
      this.handleError(error, 'create food');
    }
  }

  findById(id: number): Food | null {
    try {
      const stmt = this.db.prepare('SELECT * FROM foods WHERE id = ?');
      const row = stmt.get(id) as any;
      return row ? this.mapToFood(row) : null;
    } catch (error) {
      this.handleError(error, 'find food by id');
    }
  }

  findAll(): Food[] {
    try {
      const stmt = this.db.prepare('SELECT * FROM foods ORDER BY created_at DESC');
      const rows = stmt.all() as any[];
      return rows.map(row => this.mapToFood(row));
    } catch (error) {
      this.handleError(error, 'find all foods');
    }
  }

  update(id: number, food: Partial<Omit<Food, 'id' | 'createdAt' | 'updatedAt'>>): Food {
    try {
      const existing = this.findById(id);
      if (!existing) {
        throw new NotFoundError('Food', id);
      }

      const updates: string[] = [];
      const values: any[] = [];

      if (food.name !== undefined) {
        updates.push('name = ?');
        values.push(food.name);
      }
      if (food.description !== undefined) {
        updates.push('description = ?');
        values.push(food.description);
      }
      if (food.calories !== undefined) {
        updates.push('calories = ?');
        values.push(food.calories);
      }
      if (food.protein !== undefined) {
        updates.push('protein = ?');
        values.push(food.protein);
      }
      if (food.carbs !== undefined) {
        updates.push('carbs = ?');
        values.push(food.carbs);
      }
      if (food.fat !== undefined) {
        updates.push('fat = ?');
        values.push(food.fat);
      }
      if (food.unit !== undefined) {
        updates.push('unit = ?');
        values.push(food.unit);
      }

      updates.push('updated_at = ?');
      values.push(new Date().toISOString());

      values.push(id);

      const stmt = this.db.prepare(`
        UPDATE foods SET ${updates.join(', ')} WHERE id = ?
      `);
      stmt.run(...values);

      return this.findById(id)!;
    } catch (error) {
      this.handleError(error, 'update food');
    }
  }

  delete(id: number): void {
    try {
      const stmt = this.db.prepare('DELETE FROM foods WHERE id = ?');
      const result = stmt.run(id);
      
      if (result.changes === 0) {
        throw new NotFoundError('Food', id);
      }
    } catch (error) {
      this.handleError(error, 'delete food');
    }
  }

  private mapToFood(row: any): Food {
    return new Food(
      row.id,
      row.name,
      row.description,
      row.calories,
      row.protein,
      row.carbs,
      row.fat,
      row.unit,
      new Date(row.created_at),
      new Date(row.updated_at)
    );
  }
}

