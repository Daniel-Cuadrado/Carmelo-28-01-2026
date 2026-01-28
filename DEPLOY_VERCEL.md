# Guía de Despliegue (Deploy) en Vercel

Sigue estos pasos para llevar tu aplicación a producción de forma gratuita usando Vercel.

## Prerrequisitos
1. Tener el código fuente comiteado en un repositorio de GitHub, GitLab o Bitbucket.

## Pasos

1. **Crear cuenta en Vercel:**
   Ve a [https://vercel.com/signup](https://vercel.com/signup) y regístrate (puedes usar tu cuenta de GitHub).

2. **Nuevo Proyecto:**
   En el dashboard de Vercel, haz clic en el botón "Add New..." y selecciona "Project".

3. **Importar Repositorio:**
   Selecciona el proveedor de Git donde tienes tu código (ej. GitHub). Busca el repositorio `react-api-dashboard` (o el nombre que le hayas dado) y haz clic en "Import".

4. **Configurar Proyecto:**
   Vercel detectará automáticamente que estás usando **Vite**.
   - **Framework Preset:** Vite
   - **Root Directory:** `./` (Déjalo como está)
   - **Build Command:** `vite build` (o `npm run build`)
   - **Output Directory:** `dist`
   - **Install Command:** `npm install`

5. **Deploy:**
   Haz clic en el botón azul "Deploy". Vercel comenzará a instalar las dependencias, construir tu proyecto y asignarle una URL pública (ej. `tu-proyecto.vercel.app`).

6. **Verificación:**
   Una vez termine (tarda unos segundos), verás una pantalla de felicitación con un screenshot de tu app. Haz clic en la imagen o en el enlace para visitar tu dashboard en vivo.
