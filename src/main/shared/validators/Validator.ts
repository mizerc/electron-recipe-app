import { validate, ValidationError as ClassValidationError } from 'class-validator';
import { ValidationError } from '../errors/AppError';

export class Validator {
  public static async validate<T extends object>(dto: T): Promise<void> {
    const errors = await validate(dto);
    
    if (errors.length > 0) {
      const messages = errors
        .map(error => Object.values(error.constraints || {}))
        .flat()
        .join(', ');
      
      throw new ValidationError(messages);
    }
  }
}

