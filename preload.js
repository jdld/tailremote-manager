const { contextBridge, ipcRenderer } = require('electron');
contextBridge.exposeInMainWorld('tailremote', {
  list: () => ipcRenderer.invoke('connections:list'),
  save: items => ipcRenderer.invoke('connections:save', items),
  openExternal: url => ipcRenderer.invoke('open:external', url),
  openInternal: url => ipcRenderer.invoke('open:internal', url)
});
