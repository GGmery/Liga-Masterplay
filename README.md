# Bets Soccer PWA

Una aplicación progresiva (PWA) completa desarrollada con **Ionic** y **Angular** para hacer pronósticos de partidos de fútbol, competir en un ranking global y seguir partidos en tiempo real.

## 📋 Requisitos Previos

- **Node.js** (v16 o superior)
- **npm** o **yarn**
- **Ionic CLI** (`npm install -g @ionic/cli`)
- **Angular CLI** (opcional, para desarrollo avanzado)

## 🚀 Instalación

### 1. Clonar o descargar el proyecto

```bash
cd "path/to/Bets Soccer"
```

### 2. Instalar dependencias

```bash
npm install
```

O con yarn:

```bash
yarn install
```

### 3. Instalar dependencias de Capacitor (para PWA)

```bash
npm install @capacitor/core @capacitor/cli
```

## 💻 Desarrollo

### Ejecutar la aplicación en modo desarrollo

```bash
npm start
```

o

```bash
ionic serve
```

La aplicación estará disponible en `http://localhost:4200`

### Compilar para producción

```bash
npm run build:prod
```

o

```bash
ionic build --prod
```

## 🏗️ Estructura del Proyecto

```
src/
├── app/
│   ├── pages/              # Componentes de páginas
│   │   ├── login/
│   │   ├── register/
│   │   ├── dashboard/
│   │   ├── match-detail/
│   │   ├── league/
│   │   ├── team-detail/
│   │   ├── ranking/
│   │   ├── profile/
│   │   └── my-bets/
│   ├── services/           # Servicios (HTTP, Auth, etc.)
│   │   ├── auth.service.ts
│   │   ├── soccer.service.ts
│   │   ├── bet.service.ts
│   │   └── chat.service.ts
│   ├── models/            # Interfaces TypeScript
│   ├── interceptors/      # Interceptor JWT
│   ├── guards/            # Guards de autenticación
│   └── app.module.ts
├── assets/                # Recursos estáticos (imágenes, escudos)
├── theme/                 # Estilos globales
└── environments/          # Configuración por entorno
```

## 🔧 Configuración

### Variables de Entorno

Edita `src/environments/environment.ts` para cambiar la URL de la API:

```typescript
export const environment = {
  production: false,
  apiUrl: 'https://bets-soccer-backend.vercel.app/api'
};
```

## 📚 Características Implementadas

### Obligatorias ✅

- ✅ **Gestión de Sesión**: Login/Registro con JWT
- ✅ **Listado de Partidos**: Dashboard con partidos de la jornada
- ✅ **Detalle de Partido**: Información ampliada + Formulario de apuestas
- ✅ **La Liga**: Tabla de clasificación y listado de equipos
- ✅ **Plantillas**: Detalle de equipos con jugadores
- ✅ **Ranking**: Tabla de usuarios con más puntos

### Opcionales 🎁

- ✅ **Perfil de Usuario**: Avatar con DiceBear + Estadísticas
- ✅ **Historial de Apuestas**: Página con todas las apuestas
- ✅ **Chat de Partido**: Sistema de mensajería en directo
- ✅ **PWA**: Instalable en dispositivos + Service Worker

## 🔑 Endpoints de API

Base: `https://bets-soccer-backend.vercel.app/api`

| Método | Endpoint | Descripción |
|--------|----------|-------------|
| POST | `/register` | Registrar usuario |
| POST | `/login` | Login y obtener JWT |
| GET | `/matches` | Partidos de la jornada |
| GET | `/league/standings` | Tabla de clasificación |
| GET | `/leaderboard` | Ranking de usuarios |
| POST | `/bets` | Crear apuesta |
| GET | `/bets` | Mis apuestas |
| GET | `/teams/:name/players` | Jugadores de equipo |
| GET | `/messages/:matchId` | Chat de partido |
| POST | `/messages` | Enviar mensaje |

## 🎮 Cómo Usar

### 1. Crear cuenta

1. Abre la app
2. Haz clic en "Regístrate"
3. Completa el formulario con:
   - Nombre de usuario (mín. 3 caracteres)
   - Email válido
   - Contraseña (mín. 6 caracteres)

### 2. Iniciar sesión

1. Haz clic en "Iniciar Sesión"
2. Introduce tus credenciales
3. Se guardará automáticamente en Capacitor Preferences

### 3. Hacer un pronóstico

1. Desde el Dashboard, haz clic en un partido "Próximo"
2. Introduce los goles predichos para cada equipo
3. Haz clic en "Confirmar Apuesta"
4. Los puntos se acumularán cuando el partido termine

### 4. Ver tu progreso

- **Ranking**: Compite con otros usuarios
- **Mis Apuestas**: Visualiza el historial y puntos ganados
- **Perfil**: Ve tu avatar y estadísticas

## 🎯 Sistema de Puntuación

| Tipo de Acierto | Puntos |
|-----------------|--------|
| Resultado exacto (p.ej. 2-1) | 10 pts |
| Signo (solo ganador/empate) | 5 pts |
| Fallo | 0 pts |

## 🔐 Seguridad

- **JWT Token**: Se almacena de forma segura en Capacitor Preferences
- **Interceptor**: Añade automáticamente el token a todas las peticiones
- **AuthGuard**: Protege las rutas que requieren autenticación
- **HTTPS**: Todo el tráfico es encriptado

## 📱 PWA

La aplicación es totalmente funcional como PWA:

1. **Service Worker** registrado automáticamente
2. **Instalable** en teléfonos (Android) y escritorio
3. **Funciona offline** (con caché de recursos)
4. **Manifest.json** con metadatos

### Instalación en dispositivo

**Android:**
1. Abre la app en Chrome
2. Toca el menú (⋮) → "Instalar aplicación"

**iOS:**
1. Abre en Safari
2. Toca Compartir → "Agregar a la pantalla de inicio"

## 🐛 Troubleshooting

### El login no funciona
- Verifica que el email y contraseña sean correctos
- Comprueba que el backend esté activo
- Revisa la consola del navegador (F12) para errores

### No aparecen los partidos
- Asegúrate de que el API está disponible
- Recarga la página (Ctrl+R o Cmd+R)
- Comprueba que tu sesión es válida

### La PWA no instala
- Necesita HTTPS (funciona en localhost durante desarrollo)
- El manifest.webmanifest debe estar en la carpeta src/

## 🤝 Contribuciones

Este es un proyecto de prácticas educativas. Siéntete libre de mejorarlo.

## 📞 API Swagger

Documentación interactiva disponible en:
https://bets-soccer-backend.vercel.app/api-docs/

Repositorio del backend:
https://github.com/jgarciadeparedesh02/pr-final-bets-soccer

## 📄 Licencia

Este proyecto está bajo licencia educativa.

---

**¡Disfruta pronósticando!** ⚽🎯
