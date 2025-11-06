export class RecipeIngredient {
  constructor(
    public readonly id: number,
    public readonly recipeId: number,
    public readonly foodId: number,
    public readonly foodName: string,
    public readonly amount: number,
    public readonly unit: string
  ) {}
}

export class Recipe {
  constructor(
    public readonly id: number,
    public readonly name: string,
    public readonly description: string | null,
    public readonly instructions: string | null,
    public readonly prepTime: number | null,
    public readonly cookTime: number | null,
    public readonly servings: number | null,
    public readonly ingredients: RecipeIngredient[],
    public readonly createdAt: Date,
    public readonly updatedAt: Date
  ) {}

  public static create(
    name: string,
    description?: string | null,
    instructions?: string | null,
    prepTime?: number | null,
    cookTime?: number | null,
    servings?: number | null
  ): Omit<Recipe, 'id' | 'ingredients' | 'createdAt' | 'updatedAt'> {
    return {
      name,
      description: description || null,
      instructions: instructions || null,
      prepTime: prepTime || null,
      cookTime: cookTime || null,
      servings: servings || null,
    };
  }
}

