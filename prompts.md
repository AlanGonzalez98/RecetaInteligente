# Registro de Prompts de IA

## Prompt Inicial Utilizado

> "Actúa como un Desarrollador Frontend Senior experto en React. Necesito que estructures y desarrolles un proyecto desde cero basado en un "Recetario de Cocina Inteligente". La aplicación debe ser un SPA construida con componentes funcionales de React... (se incluye el resto de los requerimientos técnicos, de negocio, CRUD, diseño con Bootstrap 5 vibrante y persistencia en LocalStorage)".

## Mejoras Aplicadas Durante el Desarrollo

### 1. Optimizaciones en React Hooks (`useMemo` y `useEffect`)
- **Filtrado Eficiente con `useMemo`**: En el componente `RecipeList.jsx`, la lógica de filtrado por nombre, ingredientes y categoría fue optimizada mediante `useMemo`. Esto asegura que el costoso cálculo de recorrer y filtrar el arreglo de recetas sólo se ejecute cuando el estado del `searchTerm`, `categoryFilter` o la lista de `recipes` cambia, previniendo re-renders innecesarios en la interfaz.
- **Sincronización Transparente con `useEffect`**: Se implementaron dos `useEffect` separados. Uno se encarga exclusivamente de la carga inicial (ya sea desde el LocalStorage o mediante el Fetch a la API). El segundo se encarga estrictamente de escuchar cualquier cambio en el estado `recipes` (y no en estado de loading) para volcar esos datos en el `LocalStorage`. Esto desacopla las responsabilidades.

### 2. Mapeo Inteligente de Datos (API a UI)
- La API `dummyjson.com` entrega los datos en inglés y con ciertas propiedades específicas (ej: `mealType` como array, `prepTimeMinutes`). Se aplicó un mapeo de adaptación (Adapter Pattern) inmediatamente después del `fetch` para transformar el formato original a la estructura en español y plana solicitada (`nombre`, `ingredientes`, `tiempoPreparacion`, `categoria`), previniendo dolores de cabeza y errores de `undefined` al renderizar los componentes.

### 3. Manejo de Estados de Red Robusto
- Se incluyó un estado `loading` que muestra un `Spinner` centrado y adaptado a la paleta de colores durante la espera de la API.
- Se implementó un estado `error` que, en caso de fallar el fetch, atrapa la excepción y despliega una alerta roja (`Alert` de Bootstrap) en la interfaz para informar al usuario de manera controlada sin romper la aplicación.

### 4. Componentización y Experiencia de Usuario (UX)
- **Modales Desacoplados**: El formulario de creación/edición (`RecipeForm`) y la advertencia de eliminación (`ConfirmModal`) se extrajeron a sus propios componentes funcionales. Esto mantiene el `RecipeList` limpio y previene que un formulario complejo infle el archivo principal.
- **Validaciones Nativas Avanzadas**: En el `RecipeForm`, en lugar de manejar el estado de cada campo manualmente con miles de condicionales, se aprovechó la validación nativa de HTML5 combinada con la propiedad `validated` de React-Bootstrap para ofrecer feedback visual inmediato (bordes rojos, mensajes de "campo obligatorio") si el usuario intenta enviar un formulario vacío.
- **Diseño Responsivo y Paleta Vibrante**: Se declararon variables CSS nativas (`:root` en `index.css`) con los colores de marca (`--primary-orange`, `--primary-yellow`). Estos valores se usaron para crear clases personalizadas (ej. `.bg-primary-orange`) que sobrescriben o complementan Bootstrap, asegurando un diseño premium (Mobile-First) con transiciones suaves (hover en tarjetas y botones) que mejoran la interactividad.
