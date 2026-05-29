const { contextBridge, ipcRenderer } = require('electron');

contextBridge.exposeInMainWorld('clockWidget', {
  minimize: () => ipcRenderer.send('window:minimize'),
  close: () => ipcRenderer.send('window:close'),
  setOpacity: (value) => ipcRenderer.send('window:set-opacity', value),
  setAlwaysOnTop: (value) => ipcRenderer.send('window:set-always-on-top', value),
  dragStart: (point) => ipcRenderer.send('window:drag-start', point),
  dragMove: (point) => ipcRenderer.send('window:drag-move', point),
  dragEnd: () => ipcRenderer.send('window:drag-end'),
  getAlmanac: (dateKey) => ipcRenderer.invoke('almanac:get', dateKey)
});
