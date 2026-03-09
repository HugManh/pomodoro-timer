// preload.js
// Runs in a privileged context before the renderer process.
// Use contextBridge to safely expose only what is needed to the renderer.
// No Node.js APIs are exposed since the web UI does not require them.
// In the future, use contextBridge to safely expose APIs.
// const { contextBridge } = require('electron')

// Example: expose app version if needed in the future
// contextBridge.exposeInMainWorld('electronAPI', {
//   getVersion: () => process.versions.electron,
// })
