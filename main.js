// ...existing code...
const { app, BrowserWindow } = require('electron/main');
const path = require('path');

// 新增：用于启动本地静态服务器
const express = require('express');
const serveStatic = require('serve-static');
const compression = require('compression');

let staticServer = null;
async function startStaticServer(rootDir) {
  return new Promise((resolve, reject) => {
    const appServer = express();
    appServer.use(compression());
    appServer.use(serveStatic(rootDir, { index: false }));
    // SPA 回退到 index.html
    appServer.get('*', (req, res) => {
      res.sendFile(path.join(rootDir, 'index.html'));
    });

    // 监听 localhost 上的随机可用端口
    const server = appServer.listen(0, '127.0.0.1', () => {
      const port = server.address().port;
      console.log('🚀 - startStaticServer - port:', port);
      staticServer = server;
      resolve(`http://127.0.0.1:${port}`);
    });
    server.on('error', (err) => reject(err));
  });
}

const createWindow = (urlToLoad) => {
  const win = new BrowserWindow({
    width: 800,
    height: 600,
    webPreferences: {
      contextIsolation: true,
      nodeIntegration: false,
      devTools: true,
    },
  });

  if (urlToLoad) {
    win.loadURL(urlToLoad).catch((err) => {
      console.error('loadURL failed:', err);
    });
  } else {
    const indexPath = path.join(__dirname, 'index.html');
    win.loadFile(indexPath).catch((err) => {
      console.error('loadFile failed:', err);
    });
  }

  if (!app.isPackaged) {
    win.webContents.openDevTools({ mode: 'detach' });
  }

  win.webContents.on(
    'console-message',
    (event, level, message, line, sourceId) => {
      console.log(`Renderer console [${level}] ${sourceId}:${line} - ${message}`);
    }
  );

  win.webContents.on(
    'did-fail-load',
    (event, errorCode, errorDescription, validatedURL) => {
      console.error('did-fail-load', { errorCode, errorDescription, validatedURL });
    }
  );
  win.webContents.on('crashed', () => {
    console.error('Renderer process crashed');
  });
  win.webContents.on('render-process-gone', (event, details) => {
    console.error('Render process gone:', details);
  });
};

app.whenReady().then(async () => {
  try {
    // 如果你把 Vue build 的产物放在项目根的 dist 目录
    const distDir = path.join(__dirname, 'dist');

    // 在打包或调试中都可以用内部静态服务器；开发时也可改为加载 dev server（如 http://localhost:5173）
    const baseUrl = await startStaticServer(distDir);
    console.log('Static server started at', baseUrl);
    createWindow(baseUrl);

    app.on('activate', () => {
      if (BrowserWindow.getAllWindows().length === 0) createWindow(baseUrl);
    });
  } catch (err) {
    console.error('Failed to start static server:', err);
    // 回退到直接 loadFile（可能仍然无法加载所有资源）
    createWindow();
  }
});

// 退出时关闭内置服务器
app.on('window-all-closed', () => {
  if (staticServer && staticServer.close) staticServer.close();
  if (process.platform !== 'darwin') app.quit();
});

// 捕获主进程未处理错误，打印到终端
process.on('uncaughtException', (err) => {
  console.error('Uncaught Exception in main process:', err)
})
process.on('unhandledRejection', (reason) => {
  console.error('Unhandled Rejection in main process:', reason)
})
// ...existing code...
