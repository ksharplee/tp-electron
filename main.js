const { app, BrowserWindow } = require('electron/main');
const path = require('path');

// 处理 Squirrel.Windows 事件
if (require('electron-squirrel-startup')) {
  app.quit(); // 安装/卸载时退出
  return;
}

// 自动更新
require('update-electron-app')({
  repo: 'ksharplee/tp-electron',
  updateInterval: '1 hour',
  logger: require('electron-log')
});


const createWindow = () => {
  const win = new BrowserWindow({
    width: 800,
    height: 600,
    webPreferences: {
      nodeIntegration: false, // Disable Node.js integration for security
      // 保持默认安全设置；如需要在渲染进程使用 Node API，可改为 true（开发时）
      contextIsolation: true,
      enableRemoteModule: false, // Disable remote module
      // preload: path.join(__dirname, 'preload.js'), // Optional: Use a preload script for controlled API exposure
      devTools: true,
    },
  })

  const indexPath = path.join(__dirname, 'dist', 'index.html')
  win.loadFile(indexPath).catch((err) => {
    console.error('loadFile failed:', err);
  });

  if (!app.isPackaged) {
    win.webContents.openDevTools({ mode: 'detach' });
  }

  win.webContents.on(
    'console-message',
    (event, level, message, line, sourceId) => {
      console.log(
        `Renderer console [${level}] ${sourceId}:${line} - ${message}`
      );
    }
  );

  // 加载失败 / 崩溃监听
  win.webContents.on(
    'did-fail-load',
    (event, errorCode, errorDescription, validatedURL) => {
      console.error('did-fail-load', {
        errorCode,
        errorDescription,
        validatedURL,
      });
    }
  );
  win.webContents.on('crashed', () => {
    console.error('Renderer process crashed');
  });
  win.webContents.on('render-process-gone', (event, details) => {
    console.error('Render process gone:', details);
  });
};

app.whenReady().then(() => {
  createWindow();

  // Open a window if none are open (macOS)
  app.on('activate', () => {
    if (BrowserWindow.getAllWindows().length === 0) createWindow();
  });
});

// Quit the app when all windows are closed (Windows & Linux)
app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') app.quit();
});

// 捕获主进程未处理错误，打印到终端
process.on('uncaughtException', (err) => {
  console.error('Uncaught Exception in main process:', err)
})
process.on('unhandledRejection', (reason) => {
  console.error('Unhandled Rejection in main process:', reason)
})
