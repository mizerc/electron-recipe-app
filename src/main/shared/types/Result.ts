export type Result<T> = 
  | { success: true; data: T }
  | { success: false; error: string; statusCode: number };

export class ResultFactory {
  static success<T>(data: T): Result<T> {
    return { success: true, data };
  }

  static failure<T>(error: string, statusCode: number = 500): Result<T> {
    return { success: false, error, statusCode };
  }
}

