const { app, BrowserWindow } = require('electron');
app.whenReady().then(() => { const w = new BrowserWindow({ width: 1440, height: 900 }); w.loadFile('bangladesh_sat_monitor.html'); });