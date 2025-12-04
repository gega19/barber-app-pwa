# Bartop PWA

Aplicación web progresiva (PWA) para reservar citas en barberías, desarrollada con Next.js 16, React 19 y TypeScript.

## 🚀 Características

- ✅ **PWA Completa** - Instalable, funciona offline
- ✅ **Next.js 16** - App Router con React 19
- ✅ **TypeScript** - Tipado estático
- ✅ **Tailwind CSS** - Estilos consistentes
- ✅ **React Query** - Gestión de estado del servidor
- ✅ **Zustand** - Gestión de estado del cliente
- ✅ **Autenticación** - Login y registro
- ✅ **Responsive** - Diseño adaptativo

## 📁 Estructura del Proyecto

```
barber-app-pwa/
├── app/                    # App Router (Next.js 16)
│   ├── (app)/             # Rutas de la aplicación (requieren auth)
│   │   ├── home/         # Pantalla principal
│   │   ├── discover/     # Descubrir barberos/barberías
│   │   ├── map/          # Mapa de barberías
│   │   ├── appointments/ # Mis citas
│   │   └── profile/      # Perfil de usuario
│   ├── (auth)/           # Rutas de autenticación
│   │   ├── login/        # Login
│   │   └── register/     # Registro
│   ├── layout.tsx         # Layout principal
│   ├── page.tsx          # Página de inicio (redirect)
│   └── providers.tsx     # Providers (React Query, etc.)
├── components/            # Componentes React
│   ├── barber/          # Componentes de barberos
│   ├── workplace/        # Componentes de barberías
│   ├── appointment/      # Componentes de citas
│   └── common/           # Componentes comunes
├── lib/                  # Utilidades y lógica
│   ├── api/             # Cliente API y endpoints
│   ├── hooks/           # Custom hooks
│   ├── store/           # Zustand stores
│   └── utils/           # Utilidades
├── public/              # Archivos estáticos
│   ├── manifest.json    # Manifest PWA
│   └── icons/          # Iconos de la PWA
└── package.json
```

## 🛠️ Instalación

1. Instalar dependencias:
```bash
npm install
```

2. Configurar variables de entorno:
```bash
cp .env.example .env.local
```

Editar `.env.local`:
```env
NEXT_PUBLIC_API_URL=https://bartop-p.up.railway.app/api
```

3. Ejecutar en desarrollo:
```bash
npm run dev
```

La aplicación estará disponible en `http://localhost:3003`

## 📦 Scripts Disponibles

- `npm run dev` - Inicia el servidor de desarrollo
- `npm run build` - Construye la aplicación para producción
- `npm run start` - Inicia el servidor de producción
- `npm run lint` - Ejecuta el linter

## 🔧 Configuración PWA

La PWA está configurada con `next-pwa`. El manifest y service worker se generan automáticamente.

### Iconos

Necesitas agregar los iconos en `public/icons/`:
- icon-72x72.png
- icon-96x96.png
- icon-128x128.png
- icon-144x144.png
- icon-152x152.png
- icon-192x192.png
- icon-384x384.png
- icon-512x512.png

Puedes generar los iconos desde el logo de la app usando herramientas como [PWA Asset Generator](https://github.com/onderceylan/pwa-asset-generator).

## 🎨 Estilos

Los estilos están configurados con Tailwind CSS y siguen el mismo diseño que la app Flutter:

- **Color Primario**: `#C9A961` (Dorado)
- **Fondo**: `#121212` (Negro)
- **Tarjetas**: `#1A1A1A` (Gris oscuro)

## 📱 Funcionalidades

### Implementadas
- ✅ Autenticación (Login/Registro)
- ✅ Listado de barberos
- ✅ Listado de barberías
- ✅ Navegación inferior
- ✅ PWA básica

### Por Implementar
- ⏳ Búsqueda y filtros
- ⏳ Detalle de barbero/barbería
- ⏳ Mapa interactivo
- ⏳ Reserva de citas
- ⏳ Perfil completo
- ⏳ Notificaciones push
- ⏳ Modo offline completo

## 🔐 Autenticación

La autenticación se maneja con:
- **Zustand** para el estado del cliente
- **localStorage** para persistencia
- **Interceptores de Axios** para agregar el token a las peticiones

## 🌐 API

El cliente API está configurado para conectarse al backend existente. Todas las peticiones incluyen automáticamente el token de autenticación.

## 📝 Próximos Pasos

1. Generar iconos de la PWA
2. Implementar pantallas faltantes
3. Agregar funcionalidad de mapa con Leaflet
4. Implementar sistema de reservas
5. Agregar notificaciones push
6. Optimizar para offline

## 🚀 Despliegue

Para desplegar la PWA:

1. Construir la aplicación:
```bash
npm run build
```

2. Desplegar en Vercel, Netlify o cualquier plataforma que soporte Next.js.

**Nota**: Asegúrate de que el service worker esté habilitado en producción (se desactiva automáticamente en desarrollo).

## 📄 Licencia

Privado - Todos los derechos reservados

