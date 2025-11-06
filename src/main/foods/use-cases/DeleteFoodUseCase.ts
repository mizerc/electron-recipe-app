import { inject, injectable } from 'inversify';
import { TYPES } from '../../shared/di/Container';
import { IFoodRepository } from '../repositories/FoodRepository';

@injectable()
export class DeleteFoodUseCase {
  constructor(
    @inject(TYPES.FoodRepository) private foodRepository: IFoodRepository
  ) {}

  execute(id: number): void {
    this.foodRepository.delete(id);
  }
}

