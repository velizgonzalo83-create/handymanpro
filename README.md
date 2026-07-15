# NIVEL PRO - Sitio web estatico

Sitio base de handyman con formulario de cotizacion, soporte para envio de fotos y boton directo a WhatsApp.

## Estructura

- `index.html`: estructura del sitio
- `styles.css`: estilos y responsive
- `script.js`: animaciones y envio del formulario
- `assets/img/`: imagenes de ejemplo livianas

## 1) Conectar Formspree

1. Crea una cuenta en Formspree.
2. Crea un formulario nuevo.
3. Copia tu endpoint (ejemplo: `https://formspree.io/f/abcde123`).
4. Reemplaza `https://formspree.io/f/PENDIENTE` en `index.html`.
5. Haz una prueba real enviando el formulario desde tu sitio.

## 2) Probar localmente

Solo abre `index.html` en tu navegador.

## 3) Publicar con GitHub Pages (resumen)

1. Sube el repo a GitHub.
2. En GitHub, entra a Settings > Pages.
3. En "Build and deployment", elige:
   - Source: Deploy from a branch
   - Branch: `main`
   - Folder: `/ (root)`
4. Guarda y espera 1-3 minutos.

## 4) Recomendacion de optimizacion de imagenes reales

- Usa formato WEBP cuando sea posible.
- Objetivo por imagen: 200 KB a 700 KB para trabajos normales.
- Resolucion recomendada para galeria: 1600 px lado largo maximo.
- Nombres de archivo sin espacios, por ejemplo: `cocina-reparacion-01.webp`.

### Script rapido para optimizar por lote

1. Instala ImageMagick.
2. Copia tus fotos originales en `assets/raw/`.
3. Ejecuta este comando en PowerShell:

```powershell
Set-Location "c:\Users\william\handyman"
powershell -ExecutionPolicy Bypass -File .\tools\optimize-images.ps1
```

4. El script genera versiones optimizadas en `assets/img/` en formato WEBP.

