export class Food {
  constructor(
    public readonly id: number,
    public readonly name: string,
    public readonly description: string | null,
    public readonly calories: number | null,
    public readonly protein: number | null,
    public readonly carbs: number | null,
    public readonly fat: number | null,
    public readonly unit: string,
    public readonly createdAt: Date,
    public readonly updatedAt: Date
  ) {}

  public static create(
    name: string,
    unit: string,
    description?: string | null,
    calories?: number | null,
    protein?: number | null,
    carbs?: number | null,
    fat?: number | null
  ): Omit<Food, 'id' | 'createdAt' | 'updatedAt'> {
    return {
      name,
      description: description || null,
      calories: calories || null,
      protein: protein || null,
      carbs: carbs || null,
      fat: fat || null,
      unit,
    };
  }
}

