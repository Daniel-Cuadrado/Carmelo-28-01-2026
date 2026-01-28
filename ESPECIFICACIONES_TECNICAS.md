# Documentación Técnica del Proyecto

## Descripción General
Esta es una aplicación Single Page Application (SPA) construida con React que consiste en un dashboard interactivo. La aplicación consume la API pública de "Rick and Morty" para mostrar una lista de personajes, permitiendo al usuario visualizar imágenes, nombres (texto) y estados/números asociados.

## Tecnologías Utilizadas
- **Framework:** React 18
- **Build Tool:** Vite
- **Lenguaje:** JavaScript (ESModules)
- **Estilos:** CSS Modules / CSS plano
- **API Externa:** Rick and Morty API (REST)

## Componentes Principales

### 1. `App.jsx`
El contenedor principal de la aplicación. Configura la estructura básica del layout.

### 2. `Dashboard.jsx`
Este es el componente "inteligente" o contenedor.
- **Responsabilidad:** Gestionar el estado de los datos y la lógica de filtrado.
- **Hooks usados:**
  - `useState`: Para mantener la lista de personajes (`characters`), el estado de carga (`loading`) y el filtro de búsqueda (`filter`).
  - `useEffect`: Para realizar la llamada asíncrona a la API (fetch) cuando el componente se monta.

### 3. `CharacterCard.jsx`
Un componente de presentación puro.
- **Responsabilidad:** Recibir un objeto de personaje via `props` y renderizar su tarjeta.
- **Datos mostrados:**
  - Imagen (Image)
  - Nombre (Text)
  - Estado/Especie (Text/Enum)
  - Indicador visual de estado (Alive/Dead/Unknown)

## Conceptos Teóricos Implementados

### Virtual DOM
React utiliza una representación virtual del DOM en memoria. Cuando el estado de la aplicación cambia (por ejemplo, al escribir en el buscador), React crea un nuevo árbol virtual, lo compara con el anterior (Diffing) y calcula la forma más eficiente de actualizar el DOM real del navegador. Esto minimiza las manipulaciones directas del DOM, que son costosas en términos de rendimiento.

### useState
Es un Hook fundamental de React que permite añadir estado local a los componentes funcionales.
- Sintaxis: `const [state, setState] = useState(initialValue);`
- En este proyecto, se usa para almacenar los datos crudos de la API y el texto que el usuario escribe en el input de búsqueda.

### Redux (Explicación Teórica)
Aunque este proyecto utiliza `useState` por simplicidad dado el alcance, Redux es una librería para la gestión del estado global.
- **Store:** Un único objeto que contiene todo el estado de la aplicación.
- **Actions:** Eventos que describen que algo pasó.
- **Reducers:** Funciones puras que toman el estado anterior y una acción, y devuelven el nuevo estado.
Permite un flujo de datos unidireccional y predecible, ideal para aplicaciones grandes donde muchos componentes necesitan compartir información.

## Despliegue en Vercel
1. Subir el código a un repositorio Git (GitHub/GitLab/Bitbucket).
2. Crear una cuenta en [Vercel](https://vercel.com).
3. Importar el proyecto desde el repositorio.
4. Vercel detectará automáticamente que es un proyecto Vite/React.
5. Configuración de Build:
   - Build Command: `npm run build`
   - Output Directory: `dist`
   - Install Command: `npm install`
6. Click en "Deploy".
