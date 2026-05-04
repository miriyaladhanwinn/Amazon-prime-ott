const { app, BrowserWindow, shell } = require("electron");
const path   = require("path");
const { spawn } = require("child_process");
const fs     = require("fs");

let mainWindow, backendProc, streamingProc;

function startServer(name, dir, port) {
    const pkgPath = path.join(__dirname, dir, "package.json");
    if (!fs.existsSync(pkgPath)) return null;
    const proc = spawn("node", ["server.js"], {
        cwd: path.join(__dirname, dir),
        stdio: "pipe", detached: false,
    });
    proc.stdout?.on("data", d => console.log(`[${name}]`, d.toString().trim()));
    proc.stderr?.on("data", d => console.error(`[${name}]`, d.toString().trim()));
    console.log(`✅ ${name} → http://localhost:${port}`);
    return proc;
}

function createWindow() {
    mainWindow = new BrowserWindow({
        width: 1400, height: 880, minWidth: 1100, minHeight: 700,
        webPreferences: { nodeIntegration: true, contextIsolation: false, webSecurity: false },
        backgroundColor: "#080e14",
        show: false,
        icon: path.join(__dirname, "Frontend", "assets", "logo.png"),
    });
    mainWindow.loadFile(path.join(__dirname, "Frontend", "login.html"));
    mainWindow.once("ready-to-show", () => mainWindow.show());
    mainWindow.webContents.setWindowOpenHandler(({ url }) => { shell.openExternal(url); return { action: "deny" }; });
}

app.whenReady().then(() => {
    backendProc   = startServer("API Backend",      "backend",   3000);
    streamingProc = startServer("Video Streaming",  "streaming", 3001);
    setTimeout(createWindow, 900);
});

app.on("window-all-closed", () => {
    [backendProc, streamingProc].forEach(p => { try { p?.kill(); } catch {} });
    if (process.platform !== "darwin") app.quit();
});

app.on("activate", () => { if (BrowserWindow.getAllWindows().length === 0) createWindow(); });
