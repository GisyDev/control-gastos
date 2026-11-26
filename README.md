<div align="center">



# 💸 Control de Gastos

**Organiza tu presupuesto, registra tus gastos y filtra por categoría para tener tus finanzas bajo control.**

![Control de Gastos](./docs/banner-azul.png)

![React](https://img.shields.io/badge/React-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)
![Context](https://img.shields.io/badge/Context%20API-61DAFB?style=for-the-badge&logo=react&logoColor=black)
![useReducer](https://img.shields.io/badge/useReducer-7c3aed?style=for-the-badge&logo=react&logoColor=white)
![Proyecto](https://img.shields.io/badge/Proyecto-De%20aprendizaje-2563eb?style=for-the-badge)

</div>

---

## 📖 Acerca del proyecto

**Control de Gastos** es una aplicación web hecha con **ReactJS** que te permite llevar un registro sencillo de tus gastos personales. Defines un presupuesto, añades gastos por categoría y la aplicación te muestra en tiempo real cuánto llevas gastado, cuánto te queda disponible y cuál ha sido tu mayor gasto.

## 🎯 Propósito del proyecto

Este proyecto tiene un **objetivo puramente educativo**: aprender React de forma práctica. Está pensado para practicar la gestión del estado global de una aplicación usando:

- **Context API** para compartir el estado entre componentes sin pasar props manualmente (*prop drilling*).
- **`useReducer`** para manejar la lógica del estado mediante acciones y un *reducer*, en lugar de varios `useState`.

No pretende ser una aplicación de producción, sino un ejemplo para entender cómo funcionan estas herramientas y cómo se combinan.

## ✨ Características

- 💰 **Resumen del presupuesto** con cuatro indicadores: presupuesto, gastado, disponible y mayor gasto.
- ➕ **Añadir gastos** con un botón flotante, indicando categoría, descripción, cantidad y fecha.
- 🗂️ **Categorías con iconos y colores propios:**
  | Categoría | Uso |
  | --- | --- |
  | 🔵 Ahorro | Dinero apartado |
  | 🍎 Comida | Alimentación |
  | 🏠 Casa | Hipoteca, alquiler, hogar |
  | 🟢 Gastos Varios | Gastos que no encajan en otra categoría |
  | ☕ Ocio | Cine, restaurantes, salidas |
  | ➕ Salud | Gastos médicos |
  | ▶️ Suscripciones | Netflix, Amazon Prime, etc. |
- 🔍 **Filtro por categoría** para ver solo los gastos que te interesan.
- 📅 **Fechas legibles** en español y cantidades con formato de moneda.

## 🖼️ Vista previa

![Captura de la aplicación](./docs/screenshot.png)

## 🛠️ Tecnologías

- [React](https://react.dev/)
- [Context API](https://react.dev/learn/passing-data-deeply-with-context) para el estado global
- [`useReducer`](https://react.dev/reference/react/useReducer) para gestionar las acciones sobre el estado
- JavaScript (ES6+)
- CSS

> ℹ️ Añade aquí el resto de librerías que uses (bundler, estilos, iconos, manejo de fechas, etc.).

## 🚀 Instalación y uso

### Requisitos

- [Node.js](https://nodejs.org/) 18 o superior
- npm (incluido con Node.js)

### Pasos

```bash
# 1. Clona el repositorio
git clone https://github.com/GisyDev/control-gastos.git

# 2. Entra en la carpeta del proyecto
cd control-gastos

# 3. Instala las dependencias
npm install

# 4. Inicia el servidor de desarrollo
npm run dev
```

> Si tu proyecto usa Create React App, el último comando es `npm start`.

Después abre en el navegador la dirección que aparezca en la terminal (normalmente `http://localhost:5173` o `http://localhost:3000`).

### Generar la versión de producción

```bash
npm run build
```

## 🗺️ Próximas mejoras

- [ ] Editar y eliminar gastos
- [ ] Guardar los datos de forma persistente
- [ ] Gráficas de gasto por categoría
- [ ] Modo oscuro
- [ ] Exportar los gastos a CSV

## 🤝 Contribuir

Las contribuciones son bienvenidas:

1. Haz un fork del proyecto
2. Crea una rama para tu mejora (`git checkout -b mejora/nueva-funcionalidad`)
3. Haz commit de tus cambios (`git commit -m "Añade nueva funcionalidad"`)
4. Sube la rama (`git push origin mejora/nueva-funcionalidad`)
5. Abre un Pull Request

## 👤 Autor

**GisyDev** · [GitHub](https://github.com/GisyDev)

---

<div align="center">

⭐ Si te ha gustado el proyecto, ¡dale una estrella en GitHub!

</div>
