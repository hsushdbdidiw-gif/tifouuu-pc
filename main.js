const { app, BrowserWindow, session, shell } = require('electron');
const path = require('path');

function createWindow() {
  const win = new BrowserWindow({
    width: 1280,
    height: 780,
    minWidth: 900,
    minHeight: 600,
    backgroundColor: '#07090e',
    title: "TifouUU -ipt'dz",
    icon: path.join(__dirname, 'icon.ico'),
    autoHideMenuBar: true,
    webPreferences: {
      contextIsolation: true,
      nodeIntegration: false,
      webSecurity: false, // Required for direct http:// & https:// IPTV streams
    },
  });

  // Allow cross-origin IPTV streams and logos to load smoothly on Windows
  session.defaultSession.webRequest.onHeadersReceived((details, callback) => {
    const responseHeaders = { ...details.responseHeaders };
    delete responseHeaders['x-frame-options'];
    delete responseHeaders['X-Frame-Options'];
    responseHeaders['access-control-allow-origin'] = ['*'];
    callback({ responseHeaders });
  });

  win.webContents.setWindowOpenHandler(({ url }) => {
    if (url.startsWith('http://') || url.startsWith('https://')) {
      shell.openExternal(url);
    }
    return { action: 'deny' };
  });

  const indexPath = path.join(__dirname, 'dist', 'index.html');
  win.loadFile(indexPath);
}

app.whenReady().then(() => {
  // Bypass ISP DNS blackholing of Cloudflare Pages/Workers IPs (e.g. 188.114.96.7 in Algeria)
  try {
    app.configureHostResolver({
      enableBuiltInDns: true,
      secureDnsMode: 'automatic',
      secureDnsServers: [
        'https://cloudflare-dns.com/dns-query',
        'https://dns.google/dns-query',
      ],
    });
  } catch {
    // Ignore on older Electron versions if unsupported
  }

  createWindow();

  app.on('activate', () => {
    if (BrowserWindow.getAllWindows().length === 0) createWindow();
  });
});

app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') app.quit();
});
