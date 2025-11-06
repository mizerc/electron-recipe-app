import { AppError } from './AppError';

export class ErrorHandler {
  public static handle(error: Error): { success: false; error: string; statusCode: number } {
    if (error instanceof AppError) {
      return {
        success: false,
        error: error.message,
        statusCode: error.statusCode,
      };
    }

    // Log unexpected errors
    console.error('Unexpected error:', error);

    return {
      success: false,
      error: 'An unexpected error occurred',
      statusCode: 500,
    };
  }
}

