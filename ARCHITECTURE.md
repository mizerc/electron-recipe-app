# Architecture Overview

## Enterprise-Level Design

This application follows **Clean Architecture** and **Domain-Driven Design (DDD)** principles, ensuring maintainability, testability, and scalability.

## Architecture Layers

### 1. Domain Layer
**Location**: `src/main/*/domain/`

Contains pure business entities without any external dependencies.

**Examples**:
- `Food.ts` - Food entity with factory methods
- `Recipe.ts` - Recipe and RecipeIngredient entities

**Responsibilities**:
- Define core business objects
- Encapsulate business rules
- No dependencies on frameworks or libraries

### 2. Data Transfer Objects (DTOs)
**Location**: `src/main/*/dto/`

Defines data structures for input validation and type safety.

**Examples**:
- `CreateFoodDto.ts` - Validation rules for creating foods
- `UpdateRecipeDto.ts` - Validation rules for updating recipes

**Features**:
- Uses `class-validator` decorators
- Ensures type safety
- Automatic validation

### 3. Repository Layer
**Location**: `src/main/*/repositories/`

Handles all database operations with SQLite.

**Pattern**: Repository Pattern
- Interface-based design (`IFoodRepository`, `IRecipeRepository`)
- Concrete implementations with better-sqlite3
- Extends `BaseRepository` for common functionality

**Responsibilities**:
- CRUD operations
- Data mapping (database ↔ domain entities)
- Query optimization

### 4. Use Cases Layer
**Location**: `src/main/*/use-cases/`

Encapsulates specific business operations.

**Examples**:
- `CreateFoodUseCase` - Business logic for creating a food
- `UpdateRecipeUseCase` - Business logic for updating a recipe

**Benefits**:
- Single Responsibility Principle
- Testable business logic
- Reusable operations

### 5. Service Layer
**Location**: `src/main/*/services/`

Orchestrates use cases and provides a unified API.

**Responsibilities**:
- Coordinate multiple use cases
- Transaction management
- Business workflow orchestration

### 6. Controller Layer
**Location**: `src/main/*/controllers/`

Handles request/response transformation.

**Responsibilities**:
- Convert raw input to DTOs
- Execute services
- Format responses as Results
- Error handling

### 7. IPC Handlers
**Location**: `src/main/*/ipc-handlers/`

Bridges Electron IPC with controllers.

**Responsibilities**:
- Register IPC channels
- Route messages to controllers
- Type-safe communication

### 8. Shared Infrastructure
**Location**: `src/main/shared/`

Contains cross-cutting concerns:

#### Dependency Injection (`di/`)
- InversifyJS container configuration
- Symbol definitions for DI
- Lifecycle management (singleton, transient)

#### Error Handling (`errors/`)
- Custom error classes
- Centralized error handler
- Type-safe error responses

#### Validators (`validators/`)
- DTO validation wrapper
- Error message formatting

#### Base Classes (`base/`)
- `BaseRepository` - Common repository functionality
- Reduces code duplication

#### Type Definitions (`types/`)
- `Result<T>` - Type-safe response wrapper
- Success/failure discrimination

## Frontend Architecture

### Component Structure

```
renderer/
├── components/        # Reusable UI components
│   ├── Button/       # Button variants
│   ├── Card/         # Card layouts
│   ├── Form/         # Form elements
│   ├── Layout/       # App layout
│   ├── PageContainer/# Page wrapper
│   ├── Table/        # Data table
│   └── TopBar/       # Navigation bar
├── pages/            # Page components
│   ├── Dashboard/    # Dashboard view
│   ├── Foods/        # Foods CRUD pages
│   └── Recipes/      # Recipes CRUD pages
├── services/         # API abstraction
└── types/            # TypeScript definitions
```

### Design Patterns Used

#### 1. Repository Pattern
Abstracts data access behind interfaces.

#### 2. Dependency Injection
All dependencies injected through constructors, managed by InversifyJS.

#### 3. Use Case Pattern
Each business operation is a separate, testable use case.

#### 4. Result Pattern
Type-safe error handling without exceptions in the UI.

```typescript
type Result<T> = 
  | { success: true; data: T }
  | { success: false; error: string; statusCode: number };
```

#### 5. Factory Pattern
Domain entities created through factory methods.

#### 6. Singleton Pattern
Database connection and DI container are singletons.

## Data Flow

### Creating a Food Item

```
User Input (UI)
    ↓
React Form Component
    ↓
API Service (IPC)
    ↓
IPC Handler
    ↓
Food Controller
    ↓
Food Service
    ↓
Create Food Use Case
    ↓
Food Repository
    ↓
SQLite Database
    ↓
(Response flows back up)
```

### Detailed Flow

1. **User submits form** in `FoodForm.tsx`
2. **API service** calls `api.createFood(data)`
3. **IPC invoked** via `window.electronAPI.food.create(data)`
4. **Preload script** forwards to main process
5. **IPC Handler** catches `food:create` event
6. **Controller** validates and transforms data to DTO
7. **Service** coordinates the operation
8. **Use Case** executes business logic
9. **Repository** persists to database
10. **Response** bubbles back up as `Result<Food>`
11. **UI updates** with success/error state

## Dependency Injection Setup

### Container Configuration

```typescript
// DI Container binds:
Database → SQLite instance
Repository → Concrete implementation
Use Cases → Business logic
Service → Use case orchestrator
Controller → Request handler
```

### Benefits

- **Loose Coupling**: Components depend on abstractions
- **Testability**: Easy to mock dependencies
- **Flexibility**: Swap implementations without code changes
- **Lifecycle Management**: Singleton, transient, scoped

## Error Handling Strategy

### Error Types

1. **ValidationError** (400) - Invalid input
2. **NotFoundError** (404) - Resource not found
3. **DatabaseError** (500) - Database failures
4. **AppError** (custom) - Application-specific errors

### Error Flow

```
Error thrown
    ↓
Try-catch in Controller
    ↓
ErrorHandler.handle()
    ↓
Result<T> with error
    ↓
UI displays error message
```

## Database Design

### Schema

```sql
-- Foods: Base ingredients
CREATE TABLE foods (
  id INTEGER PRIMARY KEY,
  name TEXT NOT NULL,
  description TEXT,
  calories REAL,
  protein REAL,
  carbs REAL,
  fat REAL,
  unit TEXT NOT NULL,
  created_at TEXT NOT NULL,
  updated_at TEXT NOT NULL
);

-- Recipes: Collections of foods
CREATE TABLE recipes (
  id INTEGER PRIMARY KEY,
  name TEXT NOT NULL,
  description TEXT,
  instructions TEXT,
  prep_time INTEGER,
  cook_time INTEGER,
  servings INTEGER,
  created_at TEXT NOT NULL,
  updated_at TEXT NOT NULL
);

-- Many-to-Many relationship
CREATE TABLE recipe_ingredients (
  id INTEGER PRIMARY KEY,
  recipe_id INTEGER NOT NULL,
  food_id INTEGER NOT NULL,
  amount REAL NOT NULL,
  unit TEXT NOT NULL,
  FOREIGN KEY (recipe_id) REFERENCES recipes(id) ON DELETE CASCADE,
  FOREIGN KEY (food_id) REFERENCES foods(id) ON DELETE CASCADE
);
```

### Indexes

- `recipe_ingredients.recipe_id` - Fast recipe lookups
- `recipe_ingredients.food_id` - Fast food usage queries

### WAL Mode

Write-Ahead Logging enabled for:
- Better concurrency
- Improved performance
- Crash recovery

## Testing Strategy (Recommended)

### Unit Tests
- Use Cases (pure business logic)
- Domain entities
- Validators

### Integration Tests
- Repositories (with test database)
- Services (with mocked repositories)

### E2E Tests
- Full user workflows
- IPC communication
- UI interactions

## Scalability Considerations

### Current Design Supports

1. **Add new modules** - Copy foods/ or recipes/ structure
2. **Add new use cases** - Single file, inject dependencies
3. **Add new UI pages** - Follow existing page structure
4. **Add new validations** - Extend DTOs with decorators
5. **Change database** - Implement repository interfaces

### Performance Optimizations

- Database indexes on foreign keys
- WAL mode for concurrent access
- Singleton services reduce overhead
- Styled-components for efficient styling

## SOLID Principles Applied

**Single Responsibility**
- Each use case does one thing
- Controllers only handle requests
- Repositories only access data

**Open/Closed**
- Extend through interfaces
- New features don't modify existing code

**Liskov Substitution**
- Repository interfaces are interchangeable
- Base classes can be replaced by subclasses

**Interface Segregation**
- Small, focused interfaces
- Clients depend on what they use

**Dependency Inversion**
- Depend on abstractions (interfaces)
- High-level modules don't depend on low-level

## Security Considerations

1. **Context Isolation** - Renderer process isolated from Node.js
2. **Preload Script** - Controlled IPC exposure
3. **Input Validation** - All inputs validated before processing
4. **SQL Injection Prevention** - Parameterized queries
5. **No eval()** - No dynamic code execution

## Future Enhancements

Possible additions:
- [ ] User authentication
- [ ] Import/export recipes
- [ ] Recipe search and filtering
- [ ] Meal planning
- [ ] Shopping list generation
- [ ] Recipe sharing
- [ ] Dark mode
- [ ] Multi-language support
- [ ] Recipe photos
- [ ] Nutritional analysis per recipe

The architecture is designed to accommodate these features without major refactoring.

