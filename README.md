# Crypto Video Store - Frontend

Frontend de la aplicación Crypto Video Store construido con React.js

## 🚀 Tecnologías

- **React.js** - Framework de JavaScript
- **React Router DOM** - Navegación
- **Axios** - Peticiones HTTP
- **React Icons** - Iconos
- **React Hot Toast** - Notificaciones

## 📦 Instalación

```bash
# Instalar dependencias
npm install

# Iniciar en modo desarrollo
npm start

# Construir para producción
npm run build
```

## 🎯 Funcionalidades

- ✅ Ver videos por categorías (Gratuitos, Premium, Exclusivos)
- ✅ Reproducir videos en modal
- ✅ Filtrado por planes de suscripción
- ✅ Login con username
- ✅ Interfaz responsive y moderna
- ✅ Sistema de autenticación JWT

## 👥 Usuarios de Prueba

- 🔑 **Usuario**: `123456` (Plan: basic)
- 🔑 **Usuario**: `admin` (Plan: exclusive)
- 🔑 **Usuario**: `sada` (Plan: guest)

## 🔗 URLs

- **Desarrollo**: http://localhost:3000
- **API Backend**: http://localhost:5000

## 📁 Estructura del Proyecto

```
src/
├── components/     # Componentes reutilizables
├── pages/         # Páginas principales
├── contexts/      # Contextos de React
├── App.js         # Componente principal
└── index.js       # Punto de entrada
```

## 🚀 Despliegue

Este frontend está diseñado para trabajar con el backend de Crypto Video Store.

Para desplegar en producción, considera usar:
- **Vercel**: `vercel --prod`
- **Netlify**: Arrastrar la carpeta `build/`
- **GitHub Pages**: Configurar en Settings > Pages 