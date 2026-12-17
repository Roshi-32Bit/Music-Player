const { app, BrowserWindow } = require('electron');
const path = require('path');

const iconPath = path.join(__dirname, '../img/Icon.png');

function createWindow(){
  let win = new BrowserWindow({
    width: 400,
    height: 650,
    resizable: false,
    autoHideMenuBar: true,
    icon: iconPath,
    transparent: true,
    frame: false,
    webPreferences: {
      nodeIntegration: true,
      contextIsolation: false,
      webSecurity: false
    }
  })

  win.loadFile("./player.html");
}

app.whenReady().then(createWindow);