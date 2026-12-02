import { app, BrowserWindow, ipcMain, shell } from 'electron';
import * as fs from 'node:fs';
import * as path from 'node:path';

const isDev = !app.isPackaged;

function getDataPath(filename: string): string {
  const dir = path.join(app.getPath('userData'), 'gungnir-data');
  if (!fs.existsSync(dir)) {
    fs.mkdirSync(dir, { recursive: true });
  }
  return path.join(dir, filename);
}

function createWindow(): void {
  const win = new BrowserWindow({
    width: 1440,
    height: 900,
    minWidth: 1100,
    minHeight: 700,
    backgroundColor: '#07080b',
    title: 'Gungnir — The Arcane Observatory & Mystery School Library',
    autoHideMenuBar: true,
    webPreferences: {
      preload: path.join(__dirname, 'preload.js'),
      contextIsolation: true,
      nodeIntegration: false,
      sandbox: true
    }
  });

  if (isDev) {
    win.loadURL('http://localhost:5173');
  } else {
    win.loadFile(path.join(__dirname, '../dist/index.html'));
  }

  win.webContents.setWindowOpenHandler(({ url }) => {
    if (url.startsWith('https://') || url.startsWith('http://')) {
      shell.openExternal(url);
    }
    return { action: 'deny' };
  });
}

ipcMain.handle('gungnir:load-state', async (_event, key: string) => {
  try {
    const safeKey = key.replace(/[^a-zA-Z0-9_-]/g, '_');
    const file = getDataPath(`${safeKey}.json`);
    if (!fs.existsSync(file)) return null;
    return JSON.parse(fs.readFileSync(file, 'utf-8'));
  } catch {
    return null;
  }
});

ipcMain.handle('gungnir:save-state', async (_event, key: string, value: unknown) => {
  try {
    const safeKey = key.replace(/[^a-zA-Z0-9_-]/g, '_');
    const file = getDataPath(`${safeKey}.json`);
    fs.writeFileSync(file, JSON.stringify(value, null, 2), 'utf-8');
    return true;
  } catch {
    return false;
  }
});

ipcMain.handle('gungnir:open-external', async (_event, url: string) => {
  if (typeof url === 'string' && (url.startsWith('https://') || url.startsWith('http://'))) {
    await shell.openExternal(url);
    return true;
  }
  return false;
});

app.whenReady().then(() => {
  createWindow();
  app.on('activate', () => {
    if (BrowserWindow.getAllWindows().length === 0) createWindow();
  });
});

app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') app.quit();
});
