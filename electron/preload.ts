import { contextBridge, ipcRenderer } from 'electron';

contextBridge.exposeInMainWorld('gungnirAPI', {
  loadState: (key: string) => ipcRenderer.invoke('gungnir:load-state', key),
  saveState: (key: string, value: unknown) => ipcRenderer.invoke('gungnir:save-state', key, value),
  openExternal: (url: string) => ipcRenderer.invoke('gungnir:open-external', url),
  platform: process.platform
});
