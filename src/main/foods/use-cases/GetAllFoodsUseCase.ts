import { inject, injectable } from 'inversify';
import { TYPES } from '../../shared/di/Container';
import { IFoodRepository } from '../repositories/FoodRepository';
import { Food } from '../domain/Food';

@injectable()
export class GetAllFoodsUseCase {
  constructor(
    @inject(TYPES.FoodRepository) private foodRepository: IFoodRepository
  ) {}

  execute(): Food[] {
    return this.foodRepository.findAll();
  }
}

