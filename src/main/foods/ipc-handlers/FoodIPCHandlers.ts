import { ipcMain, IpcMainInvokeEvent } from 'electron';
import { FoodController } from '../controllers/FoodController';

export class FoodIPCHandlers {
  constructor(private foodController: FoodController) {}

  register(): void {
    ipcMain.handle('food:create', async (_event: IpcMainInvokeEvent, data: any) => {
      return this.foodController.create(data);
    });

    ipcMain.handle('food:getById', async (_event: IpcMainInvokeEvent, id: number) => {
      return this.foodController.getById(id);
    });

    ipcMain.handle('food:getAll', async (_event: IpcMainInvokeEvent) => {
      return this.foodController.getAll();
    });

    ipcMain.handle('food:update', async (_event: IpcMainInvokeEvent, id: number, data: any) => {
      return this.foodController.update(id, data);
    });

    ipcMain.handle('food:delete', async (_event: IpcMainInvokeEvent, id: number) => {
      return this.foodController.delete(id);
    });
  }
}

