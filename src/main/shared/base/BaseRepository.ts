import Database from 'better-sqlite3';
import { DatabaseError } from '../errors/AppError';

export abstract class BaseRepository<T> {
  constructor(protected readonly db: Database.Database) {}

  protected handleError(error: any, operation: string): never {
    console.error(`Error in ${operation}:`, error);
    throw new DatabaseError(`Failed to ${operation}: ${error.message}`);
  }
}

