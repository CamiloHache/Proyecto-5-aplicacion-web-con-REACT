# Proyecto 5 – Aplicación Web de Directorio Musical con React 🎵

## 📌 Descripción

Este proyecto corresponde al **Proyecto 5 del Bootcamp Full Stack / Cohort 20 – UDD** y consiste en una **aplicación web desarrollada con React**, cuyo objetivo principal es **consumir una API pública de música** y mostrar información de artistas de forma dinámica.

La aplicación permite:
- Consultar artistas musicales desde una API pública
- Visualizar información básica como nombre, género e imagen
- Buscar artistas mediante un input
- Renderizar contenido de forma condicional
- Manejar estados y datos asincrónicos usando hooks de React

El foco del proyecto está en aplicar conceptos fundamentales de **frontend moderno**, especialmente **React, consumo de APIs y manejo de estado**.

---

## 🎯 Objetivos del Proyecto

- Aplicar React utilizando componentes funcionales
- Utilizar hooks como useState y useEffect
- Consumir datos desde una API pública usando fetch
- Manejar estados de carga y errores
- Implementar renderizado condicional
- Pasar información entre componentes mediante props
- Organizar el proyecto con una estructura clara y mantenible
- Utilizar Git y GitHub como sistema de control de versiones

---

## 🛠️ Tecnologías Utilizadas

- React
- Vite
- JavaScript (ES6+)
- CSS
- API pública TheAudioDB
- Git & GitHub

---

## ⚙️ Funcionamiento de la Aplicación

Al iniciar la aplicación, el usuario visualiza la interfaz principal con un título y un contador de artistas.

El flujo general es el siguiente:

1. Al cargar el componente principal (App.jsx), se ejecuta un fetch a la API pública mediante useEffect.
2. Los datos obtenidos se almacenan en el estado de la aplicación.
3. Mientras los datos se están cargando, se muestra un mensaje de carga.
4. Una vez recibida la respuesta, los artistas se renderizan dinámicamente en pantalla.
5. El usuario puede utilizar un buscador para filtrar artistas por nombre.
6. El renderizado de la lista de artistas se controla mediante renderizado condicional.

La aplicación está construida de forma modular, separando responsabilidades en distintos componentes reutilizables.

---

## 🌐 API Utilizada

### TheAudioDB

Se utiliza la API pública **TheAudioDB**, la cual entrega información sobre artistas musicales a nivel internacional.

Ejemplo de endpoint utilizado:

https://www.theaudiodb.com/api/v1/json/2/search.php?s=Metallica

### Consideraciones

- La API no contiene información completa de todos los artistas, especialmente de música folclórica o artistas locales.
- Algunos nombres retornan valores null.
- Debido a estas limitaciones, el enfoque del proyecto se orienta a música en general.

Estas limitaciones forman parte del aprendizaje real al trabajar con APIs públicas.

---

## 📁 Estructura del Proyecto
```
proyecto-5-react-musica
├──node_modules
├──public
├──src
   ├─ components
   │ ├─ ArtistList.jsx
   │ ├─ ArtistCounter.jsx
   │ └─ Header.jsx
   ├─ data
   │ └─ artists.js
   ├─ App.jsx
   ├─ App.css
   └─ main.jsx
├──.gitignore
├──eslint.config.js
├──package-lock.json
├──package.json
├──README.md
├──vite.config.js   
└─ index.html
```

---

## 🚀 Instalación y Ejecución

1. Clonar el repositorio:

git clone <https://github.com/CamiloHache/Proyecto-5-aplicacion-web-con-REACT>

2. Instalar dependencias:

npm install

3. Ejecutar el proyecto en modo desarrollo:

npm run dev

La aplicación se ejecutará en:

http://localhost:5173

---

## ✅ Estado del Proyecto

- Consumo de API pública implementado
- Uso de hooks (useState, useEffect)
- Renderizado condicional
- Buscador funcional
- Manejo de estado de carga
- Arquitectura de componentes clara
- Proyecto completamente operativo

---

## 👤 Autor

Camilo Hache  
Proyecto desarrollado de manera individual como parte del **Bootcamp Full Stack – Universidad del Desarrollo (UDD)**