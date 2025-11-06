import { app, BrowserWindow } from 'electron';
import * as path from 'path';
import { configureDI } from './shared/di/configureDI';
import { TYPES } from './shared/di/Container';
import { FoodController } from './foods/controllers/FoodController';
import { RecipeController } from './recipes/controllers/RecipeController';
import { FoodIPCHandlers } from './foods/ipc-handlers/FoodIPCHandlers';
import { RecipeIPCHandlers } from './recipes/ipc-handlers/RecipeIPCHandlers';
import { DatabaseConnection } from './database/connection';

let mainWindow: BrowserWindow | null = null;

function createWindow() {
  mainWindow = new BrowserWindow({
    width: 1400,
    height: 900,
    webPreferences: {
      nodeIntegration: false,
      contextIsolation: true,
      preload: path.join(__dirname, 'preload.js'),
    },
  });

  mainWindow.loadFile(path.join(__dirname, '../renderer/index.html'));

  // Open DevTools in development
  if (process.env.NODE_ENV !== 'production') {
    mainWindow.webContents.openDevTools();
  }

  mainWindow.on('closed', () => {
    mainWindow = null;
  });
}

function setupIPC() {
  // Configure dependency injection
  const container = configureDI();

  // Get controllers
  const foodController = container.get<FoodController>(TYPES.FoodController);
  const recipeController = container.get<RecipeController>(TYPES.RecipeController);

  // Register IPC handlers
  const foodIPCHandlers = new FoodIPCHandlers(foodController);
  const recipeIPCHandlers = new RecipeIPCHandlers(recipeController);

  foodIPCHandlers.register();
  recipeIPCHandlers.register();
}

app.whenReady().then(() => {
  setupIPC();
  createWindow();

  app.on('activate', () => {
    if (BrowserWindow.getAllWindows().length === 0) {
      createWindow();
    }
  });
});

app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') {
    DatabaseConnection.close();
    app.quit();
  }
});

app.on('before-quit', () => {
  DatabaseConnection.close();
});

