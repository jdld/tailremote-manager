const { app, BrowserWindow, ipcMain, shell, Tray, Menu } = require('electron');
const path = require('path');
const fs = require('fs');
const dataFile = () => path.join(app.getPath('userData'), 'connections.json');
function readConnections() { try { return JSON.parse(fs.readFileSync(dataFile(), 'utf8')); } catch { return []; } }
function writeConnections(items) { fs.mkdirSync(path.dirname(dataFile()), { recursive: true }); fs.writeFileSync(dataFile(), JSON.stringify(items, null, 2), 'utf8'); }
let mainWindow, tray, quitting = false;
function createWindow() {
  mainWindow = new BrowserWindow({ width: 1120, height: 760, minWidth: 760, minHeight: 560, backgroundColor: '#f7f8fb', webPreferences: { preload: path.join(__dirname, 'preload.js'), contextIsolation: true, nodeIntegration: false } });
  mainWindow.loadFile(path.join(__dirname, 'index.html'));
  mainWindow.on('close', event => { if (!quitting) { event.preventDefault(); mainWindow.hide(); } });
  mainWindow.on('minimize', event => { event.preventDefault(); mainWindow.hide(); });
}
app.whenReady().then(() => {
  ipcMain.handle('connections:list', () => readConnections());
  ipcMain.handle('connections:save', (_, items) => { writeConnections(items); return true; });
  ipcMain.handle('open:external', (_, url) => shell.openExternal(url));
  ipcMain.handle('open:internal', (_, url) => { const child = new BrowserWindow({ width: 1280, height: 820, title: 'TailRemote', webPreferences: { contextIsolation: true, sandbox: true } }); child.loadURL(url); return true; });
  createWindow();
  tray = new Tray(path.join(__dirname, 'tray.png'));
  tray.setToolTip('TailRemote Manager');
  const showWindow = () => { mainWindow.show(); mainWindow.focus(); };
  tray.setContextMenu(Menu.buildFromTemplate([{ label: '显示 TailRemote Manager', click: showWindow }, { type: 'separator' }, { label: '退出软件', click: () => { quitting = true; app.quit(); } }]));
  tray.on('double-click', showWindow);
  app.on('activate', () => { if (!mainWindow || mainWindow.isDestroyed()) createWindow(); else showWindow(); });
});
app.on('before-quit', () => { quitting = true; });
app.on('window-all-closed', () => {});




