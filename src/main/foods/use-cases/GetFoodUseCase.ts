import { inject, injectable } from 'inversify';
import { TYPES } from '../../shared/di/Container';
import { IFoodRepository } from '../repositories/FoodRepository';
import { Food } from '../domain/Food';
import { NotFoundError } from '../../shared/errors/AppError';

@injectable()
export class GetFoodUseCase {
  constructor(
    @inject(TYPES.FoodRepository) private foodRepository: IFoodRepository
  ) {}

  execute(id: number): Food {
    const food = this.foodRepository.findById(id);
    if (!food) {
      throw new NotFoundError('Food', id);
    }
    return food;
  }
}

