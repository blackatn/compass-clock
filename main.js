const { app, BrowserWindow, Menu, ipcMain, screen } = require('electron');
const path = require('path');
const https = require('https');

let mainWindow;
let opacity = 0.78;
let alwaysOnTop = false;
let dragOffset = null;
const almanacCache = new Map();

const gotLock = app.requestSingleInstanceLock();

if (!gotLock) {
  app.quit();
}

app.on('second-instance', () => {
  if (!mainWindow) return;
  if (mainWindow.isMinimized()) mainWindow.restore();
  mainWindow.focus();
});

function createWindow() {
  const { workAreaSize } = screen.getPrimaryDisplay();
  const windowSize = Math.min(820, Math.max(520, Math.floor(Math.min(workAreaSize.width, workAreaSize.height) * 0.78)));

  mainWindow = new BrowserWindow({
    width: windowSize,
    height: windowSize,
    x: Math.max(0, Math.round((workAreaSize.width - windowSize) / 2)),
    y: Math.max(0, Math.round((workAreaSize.height - windowSize) / 2)),
    frame: false,
    transparent: true,
    resizable: true,
    minWidth: 260,
    minHeight: 260,
    alwaysOnTop,
    skipTaskbar: false,
    backgroundColor: '#00000000',
    hasShadow: false,
    webPreferences: {
      preload: path.join(__dirname, 'preload.js'),
      contextIsolation: true,
      nodeIntegration: false
    }
  });

  mainWindow.setOpacity(opacity);
  mainWindow.loadFile(path.join(__dirname, 'widget.html'));

  mainWindow.webContents.on('context-menu', () => {
    const menu = Menu.buildFromTemplate([
      {
        label: mainWindow.isAlwaysOnTop() ? '取消置顶' : '窗口置顶',
        click: () => setAlwaysOnTop(!mainWindow.isAlwaysOnTop())
      },
      {
        label: '透明度',
        submenu: [
          { label: '100%', type: 'radio', checked: opacity === 1, click: () => setOpacity(1) },
          { label: '82%', type: 'radio', checked: opacity === 0.82, click: () => setOpacity(0.82) },
          { label: '78%', type: 'radio', checked: opacity === 0.78, click: () => setOpacity(0.78) },
          { label: '65%', type: 'radio', checked: opacity === 0.65, click: () => setOpacity(0.65) }
        ]
      },
      { type: 'separator' },
      { label: '退出', click: () => app.quit() }
    ]);
    menu.popup({ window: mainWindow });
  });
}

function setOpacity(value) {
  opacity = value;
  if (mainWindow) {
    mainWindow.setOpacity(opacity);
  }
}

function setAlwaysOnTop(value) {
  alwaysOnTop = value;
  if (mainWindow) {
    mainWindow.setAlwaysOnTop(alwaysOnTop);
  }
}

function cleanText(value) {
  return String(value || '')
    .replace(/<[^>]+>/g, ' ')
    .replace(/&nbsp;/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

function extractAlmanacField(html, label) {
  const pattern = new RegExp(`<b>\\s*${label}\\s*<\\/b>\\s*<\\/td>\\s*<td[^>]*>(.*?)<\\/td>`, 'is');
  const match = html.match(pattern);
  return match ? cleanText(match[1]).split(/[\s,，、]+/).filter(Boolean) : [];
}

function fetchText(url) {
  return new Promise((resolve, reject) => {
    const request = https.get(url, {
      headers: {
        'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) ClockWidget/1.0'
      }
    }, (response) => {
      const chunks = [];
      response.on('data', (chunk) => chunks.push(chunk));
      response.on('end', () => {
        if (response.statusCode < 200 || response.statusCode >= 300) {
          reject(new Error(`HTTP ${response.statusCode}`));
          return;
        }
        resolve(Buffer.concat(chunks).toString('utf8'));
      });
    });

    request.setTimeout(8000, () => {
      request.destroy(new Error('请求超时'));
    });
    request.on('error', reject);
  });
}

async function getAlmanac(dateKey) {
  if (almanacCache.has(dateKey)) return almanacCache.get(dateKey);

  const url = `https://www.ci-du.com/jiri/${dateKey}.asp`;
  const html = await fetchText(url);
  const result = {
    dateKey,
    suit: extractAlmanacField(html, '宜'),
    taboo: extractAlmanacField(html, '忌'),
    source: 'ci-du.com'
  };

  almanacCache.set(dateKey, result);
  return result;
}

ipcMain.on('window:minimize', () => {
  if (mainWindow) mainWindow.minimize();
});

ipcMain.on('window:close', () => {
  app.quit();
});

ipcMain.on('window:set-opacity', (_event, value) => {
  const nextOpacity = Number(value);
  if (Number.isFinite(nextOpacity)) {
    setOpacity(Math.min(1, Math.max(0.3, nextOpacity)));
  }
});

ipcMain.handle('almanac:get', async (_event, dateKey) => {
  try {
    return { ok: true, data: await getAlmanac(dateKey) };
  } catch (error) {
    return { ok: false, error: error.message || '查询失败' };
  }
});

ipcMain.on('window:set-always-on-top', (_event, value) => {
  setAlwaysOnTop(Boolean(value));
});

ipcMain.on('window:drag-start', (event, point) => {
  const window = BrowserWindow.fromWebContents(event.sender);
  if (!window || !point) return;
  const bounds = window.getBounds();
  dragOffset = {
    x: Number(point.screenX) - bounds.x,
    y: Number(point.screenY) - bounds.y
  };
});

ipcMain.on('window:drag-move', (event, point) => {
  const window = BrowserWindow.fromWebContents(event.sender);
  if (!window || !dragOffset || !point) return;
  const x = Math.round(Number(point.screenX) - dragOffset.x);
  const y = Math.round(Number(point.screenY) - dragOffset.y);
  window.setPosition(x, y, false);
});

ipcMain.on('window:drag-end', () => {
  dragOffset = null;
});

if (gotLock) {
  app.whenReady().then(createWindow);
}

app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') app.quit();
});

app.on('activate', () => {
  if (gotLock && BrowserWindow.getAllWindows().length === 0) createWindow();
});
