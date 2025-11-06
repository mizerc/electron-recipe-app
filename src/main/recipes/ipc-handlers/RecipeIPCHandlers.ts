import { ipcMain, IpcMainInvokeEvent } from 'electron';
import { RecipeController } from '../controllers/RecipeController';

export class RecipeIPCHandlers {
  constructor(private recipeController: RecipeController) {}

  register(): void {
    ipcMain.handle('recipe:create', async (_event: IpcMainInvokeEvent, data: any) => {
      return this.recipeController.create(data);
    });

    ipcMain.handle('recipe:getById', async (_event: IpcMainInvokeEvent, id: number) => {
      return this.recipeController.getById(id);
    });

    ipcMain.handle('recipe:getAll', async (_event: IpcMainInvokeEvent) => {
      return this.recipeController.getAll();
    });

    ipcMain.handle('recipe:update', async (_event: IpcMainInvokeEvent, id: number, data: any) => {
      return this.recipeController.update(id, data);
    });

    ipcMain.handle('recipe:delete', async (_event: IpcMainInvokeEvent, id: number) => {
      return this.recipeController.delete(id);
    });
  }
}

