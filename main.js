// main.js

// Módulos para controlar el ciclo de vida de la aplicación y crear ventanas de navegador nativas.
const { app, BrowserWindow } = require('electron');
const path = require('path');

// Función para crear la ventana principal de la aplicación.
function createWindow() {
  // Crea la ventana del navegador.
  const mainWindow = new BrowserWindow({
    width: 1200, // Ancho inicial de la ventana
    height: 800, // Alto inicial de la ventana
    webPreferences: {
      // Es importante tener contextIsolation y nodeIntegration en sus valores predeterminados
      // por seguridad. No se necesitan para una app que se conecta a Firebase.
    },
    // Ícono de la aplicación (opcional, pero recomendado)
    // Descomenta la siguiente línea y asegúrate de tener un archivo 'icon.png' en la carpeta.
    // icon: path.join(__dirname, 'icon.png') 
  });

  // Carga el archivo sistema_pedidos.html en la ventana.
  mainWindow.loadFile('sistema_pedidos.html');

  // Para quitar el menú superior (Archivo, Editar, etc.) en la versión final.
  // mainWindow.setMenu(null);
}

// Este método se llamará cuando Electron haya terminado
// la inicialización y esté listo para crear ventanas de navegador.
app.whenReady().then(() => {
  createWindow();

  app.on('activate', function () {
    // En macOS, es común volver a crear una ventana.
    if (BrowserWindow.getAllWindows().length === 0) createWindow();
  });
});

// Sal de la aplicación cuando todas las ventanas estén cerradas (excepto en macOS).
app.on('window-all-closed', function () {
  if (process.platform !== 'darwin') {
    app.quit();
  }
});
