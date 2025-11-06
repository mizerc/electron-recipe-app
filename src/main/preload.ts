import { contextBridge, ipcRenderer } from 'electron';

// Expose protected methods that allow the renderer process to use IPC
contextBridge.exposeInMainWorld('electronAPI', {
  // Food APIs
  food: {
    create: (data: any) => ipcRenderer.invoke('food:create', data),
    getById: (id: number) => ipcRenderer.invoke('food:getById', id),
    getAll: () => ipcRenderer.invoke('food:getAll'),
    update: (id: number, data: any) => ipcRenderer.invoke('food:update', id, data),
    delete: (id: number) => ipcRenderer.invoke('food:delete', id),
  },
  // Recipe APIs
  recipe: {
    create: (data: any) => ipcRenderer.invoke('recipe:create', data),
    getById: (id: number) => ipcRenderer.invoke('recipe:getById', id),
    getAll: () => ipcRenderer.invoke('recipe:getAll'),
    update: (id: number, data: any) => ipcRenderer.invoke('recipe:update', id, data),
    delete: (id: number) => ipcRenderer.invoke('recipe:delete', id),
  },
});

