export interface Food {
  id: number;
  name: string;
  description: string | null;
  calories: number | null;
  protein: number | null;
  carbs: number | null;
  fat: number | null;
  unit: string;
  createdAt: string;
  updatedAt: string;
}

export interface RecipeIngredient {
  id: number;
  recipeId: number;
  foodId: number;
  foodName: string;
  amount: number;
  unit: string;
}

export interface Recipe {
  id: number;
  name: string;
  description: string | null;
  instructions: string | null;
  prepTime: number | null;
  cookTime: number | null;
  servings: number | null;
  ingredients: RecipeIngredient[];
  createdAt: string;
  updatedAt: string;
}

export type Result<T> =
  | { success: true; data: T }
  | { success: false; error: string; statusCode: number };

export interface ElectronAPI {
  food: {
    create: (data: any) => Promise<Result<Food>>;
    getById: (id: number) => Promise<Result<Food>>;
    getAll: () => Promise<Result<Food[]>>;
    update: (id: number, data: any) => Promise<Result<Food>>;
    delete: (id: number) => Promise<Result<void>>;
  };
  recipe: {
    create: (data: any) => Promise<Result<Recipe>>;
    getById: (id: number) => Promise<Result<Recipe>>;
    getAll: () => Promise<Result<Recipe[]>>;
    update: (id: number, data: any) => Promise<Result<Recipe>>;
    delete: (id: number) => Promise<Result<void>>;
  };
}

declare global {
  interface Window {
    electronAPI: ElectronAPI;
  }
}

