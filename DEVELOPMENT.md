# 💻 Guía de Desarrollo

Esta guía te ayudará a entender la arquitectura y cómo extender la aplicación con nuevas características.

## 📁 Estructura de Carpetas

```
src/
├── app/
│   ├── pages/                 # Páginas (componentes grandes)
│   │   ├── login/
│   │   ├── register/
│   │   ├── dashboard/
│   │   ├── match-detail/
│   │   ├── league/
│   │   ├── team-detail/
│   │   ├── ranking/
│   │   ├── profile/
│   │   ├── my-bets/
│   │   └── tabs/
│   ├── services/              # Servicios (lógica compartida)
│   │   ├── auth.service.ts
│   │   ├── soccer.service.ts
│   │   ├── bet.service.ts
│   │   └── chat.service.ts
│   ├── models/                # Interfaces y tipos
│   │   └── index.ts
│   ├── interceptors/          # Interceptores HTTP
│   │   └── jwt.interceptor.ts
│   ├── guards/                # Guards de rutas
│   │   └── auth.guard.ts
│   ├── components/            # Componentes reutilizables (opcional)
│   ├── app.module.ts
│   ├── app-routing.module.ts
│   ├── app.component.ts
│   ├── app.component.html
│   └── app.component.scss
├── assets/                    # Imágenes, iconos, escudos
├── environments/              # Configuración por entorno
├── theme/                     # Estilos globales
└── global.scss               # Estilos globales
```

## 🔄 Flujo de Datos

```
Component → Service → API → Backend
   ↓
Component ← Service Observable ← API Response
```

### Ejemplo: Obtener partidos

```typescript
// 1. Componente llama al servicio
this.soccerService.getMatches().subscribe(matches => {
  this.matches = matches;
});

// 2. Servicio hace la petición HTTP
getMatches(): Observable<Match[]> {
  return this.http.get<Match[]>(`${this.apiUrl}/matches`);
}

// 3. Interceptor añade el token JWT
// 4. Backend responde con los datos
// 5. Componente recibe y actualiza la vista
```

## 🔐 Autenticación

### Login Flow

```
1. Usuario introduce email y contraseña
   ↓
2. AuthService.login(email, password)
   ↓
3. Backend valida y devuelve JWT token
   ↓
4. AuthService.saveSession(token, user)
   ↓
5. Capacitor Preferences guarda el token
   ↓
6. Componente redirige a /dashboard
```

### Proteger Rutas

Las rutas protegidas usan `AuthGuard`:

```typescript
// En app-routing.module.ts
{
  path: 'dashboard',
  component: DashboardComponent,
  canActivate: [AuthGuard]  // ← Requiere autenticación
}
```

### Añadir Token a Peticiones

El `JwtInterceptor` lo hace automáticamente:

```typescript
// Antes
GET /api/matches

// Después (por el interceptor)
GET /api/matches
Authorization: Bearer eyJhbGciOiJIUzI1NiIs...
```

## 🎨 Crear una Nueva Página

### Paso 1: Crear la carpeta
```bash
mkdir src/app/pages/nueva-pagina
```

### Paso 2: Generar archivos con Ionic CLI (opcional)
```bash
ionic generate page pages/nueva-pagina
```

O crear manualmente estos archivos:

### Paso 3: Crear módulo

`nueva-pagina.module.ts`:
```typescript
import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { IonicModule } from '@ionic/angular';
import { NuevaPageRoutingModule } from './nueva-pagina-routing.module';
import { NuevaPage } from './nueva-pagina.page';

@NgModule({
  imports: [CommonModule, IonicModule, NuevaPageRoutingModule],
  declarations: [NuevaPage]
})
export class NuevaPageModule {}
```

### Paso 4: Crear componente

`nueva-pagina.page.ts`:
```typescript
import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-nueva-pagina',
  templateUrl: './nueva-pagina.page.html',
  styleUrls: ['./nueva-pagina.page.scss']
})
export class NuevaPage implements OnInit {
  constructor() {}

  ngOnInit() {
    console.log('Página iniciada');
  }
}
```

### Paso 5: Crear template

`nueva-pagina.page.html`:
```html
<ion-header>
  <ion-toolbar>
    <ion-title>Nueva Página</ion-title>
  </ion-toolbar>
</ion-header>

<ion-content>
  <ion-card>
    <ion-card-header>
      <ion-card-title>Contenido</ion-card-title>
    </ion-card-header>
    <ion-card-content>
      Aquí va tu contenido
    </ion-card-content>
  </ion-card>
</ion-content>
```

### Paso 6: Crear estilos

`nueva-pagina.page.scss`:
```scss
// Estilos específicos de la página
```

### Paso 7: Crear routing

`nueva-pagina-routing.module.ts`:
```typescript
import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { NuevaPage } from './nueva-pagina.page';

const routes: Routes = [{ path: '', component: NuevaPage }];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class NuevaPageRoutingModule {}
```

### Paso 8: Registrar ruta en app-routing.module.ts

```typescript
{
  path: 'nueva-pagina',
  loadChildren: () => import('./pages/nueva-pagina/nueva-pagina.module')
    .then(m => m.NuevaPageModule),
  canActivate: [AuthGuard]
}
```

## 🔧 Crear un Nuevo Servicio

```typescript
import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../environments/environment';

@Injectable({
  providedIn: 'root'
})
export class MiServicio {
  private apiUrl = environment.apiUrl;

  constructor(private http: HttpClient) {}

  obtenerDatos(): Observable<any> {
    return this.http.get<any>(`${this.apiUrl}/mi-endpoint`);
  }

  crearDatos(data: any): Observable<any> {
    return this.http.post<any>(`${this.apiUrl}/mi-endpoint`, data);
  }
}
```

## 🧪 Uso de Observables (RxJS)

```typescript
// Suscribirse a un Observable
this.miServicio.obtenerDatos().subscribe({
  next: (datos) => {
    console.log('Datos recibidos:', datos);
    this.datos = datos;
  },
  error: (error) => {
    console.error('Error:', error);
  },
  complete: () => {
    console.log('Completado');
  }
});

// Usar operadores RxJS
import { switchMap, map, catchError } from 'rxjs/operators';

this.datos$.pipe(
  switchMap(id => this.servicio.obtenerDetalles(id)),
  map(datos => datos.filter(d => d.activo)),
  catchError(error => {
    console.error('Error:', error);
    return [];
  })
).subscribe(resultado => {
  console.log('Resultado:', resultado);
});
```

## 💾 Almacenamiento Local (Capacitor Preferences)

```typescript
import { Preferences } from '@capacitor/preferences';

// Guardar datos
async guardarDatos() {
  await Preferences.set({
    key: 'mi-dato',
    value: JSON.stringify({ nombre: 'Juan' })
  });
}

// Obtener datos
async obtenerDatos() {
  const result = await Preferences.get({ key: 'mi-dato' });
  const datos = JSON.parse(result.value || '{}');
  console.log(datos);
}

// Eliminar datos
async eliminarDatos() {
  await Preferences.remove({ key: 'mi-dato' });
}
```

## 🎯 Validación de Formularios

```typescript
import { FormBuilder, FormGroup, Validators } from '@angular/forms';

export class MiComponente {
  miFormulario: FormGroup;

  constructor(private fb: FormBuilder) {
    this.miFormulario = this.fb.group({
      email: ['', [Validators.required, Validators.email]],
      telefono: ['', [Validators.required, Validators.pattern(/^\d{9}$/)]],
      nombre: ['', [Validators.required, Validators.minLength(3)]],
      edad: [18, [Validators.min(18), Validators.max(99)]]
    });
  }

  enviar() {
    if (this.miFormulario.invalid) {
      console.log('Formulario inválido');
      return;
    }
    console.log(this.miFormulario.value);
  }
}
```

En el template:
```html
<form [formGroup]="miFormulario" (ngSubmit)="enviar()">
  <ion-input formControlName="email" type="email"></ion-input>
  <ion-text color="danger" 
    *ngIf="miFormulario.get('email')?.invalid && miFormulario.get('email')?.touched">
    <p>Email inválido</p>
  </ion-text>
  <ion-button [disabled]="miFormulario.invalid">Enviar</ion-button>
</form>
```

## 🎨 Componentes de Ionic Útiles

```html
<!-- Botones -->
<ion-button expand="block" color="primary">Block Button</ion-button>
<ion-button fill="outline">Outline</ion-button>
<ion-button fill="clear">Clear</ion-button>

<!-- Cards -->
<ion-card>
  <ion-card-header>
    <ion-card-title>Título</ion-card-title>
  </ion-card-header>
  <ion-card-content>Contenido</ion-card-content>
</ion-card>

<!-- Badges -->
<ion-badge color="primary">5</ion-badge>

<!-- Skeletons (para carga) -->
<ion-skeleton-text animated></ion-skeleton-text>

<!-- Spinner -->
<ion-spinner></ion-spinner>

<!-- Toast (notificación) -->
const toast = await this.toastController.create({
  message: 'Mensaje de éxito',
  duration: 2000
});
await toast.present();

<!-- Alert (diálogo) -->
const alert = await this.alertController.create({
  header: 'Confirmar',
  message: '¿Estás seguro?',
  buttons: ['Cancelar', 'Aceptar']
});
await alert.present();
```

## 📡 Implementar Real-Time Updates

```typescript
// En el servicio
startPolling(id: string): Observable<any> {
  return interval(10000).pipe(  // Cada 10 segundos
    switchMap(() => this.http.get<any>(`${this.apiUrl}/datos/${id}`)),
    tap(datos => console.log('Datos actualizados:', datos))
  );
}

// En el componente
ngOnInit() {
  this.servicio.startPolling(this.id)
    .pipe(takeUntil(this.destroy$))
    .subscribe(datos => {
      this.datos = datos;
    });
}

ngOnDestroy() {
  this.destroy$.next();
  this.destroy$.complete();
}
```

## 🚀 Compilar para Diferentes Plataformas

### Web (PWA)
```bash
npm run build:prod
# Archivos en www/
```

### Android
```bash
npm run build:prod
npx cap sync android
# Abre en Android Studio
```

### iOS
```bash
npm run build:prod
npx cap sync ios
# Abre en Xcode
```

## 🔍 Debugging

### Console
```typescript
console.log('Mensaje', datos);
console.warn('Advertencia');
console.error('Error');
```

### Chrome DevTools
1. Abre la app: http://localhost:4200
2. Presiona F12 o Ctrl+Shift+I
3. Ve a Console, Network, Elements, etc.

### Angular DevTools Extension
Instala: https://angular.io/guide/devtools

## 📚 Recursos Útiles

- **Ionic Components**: https://ionicframework.com/docs/components
- **Angular Guide**: https://angular.io/guide/architecture
- **RxJS Documentation**: https://rxjs.dev/
- **TypeScript Handbook**: https://www.typescriptlang.org/docs/
- **Capacitor API**: https://capacitorjs.com/docs/apis

## ✅ Checklist para Nueva Característica

- [ ] Crear modelo/interfaz en `models/index.ts`
- [ ] Crear método en el servicio
- [ ] Crear página/componente
- [ ] Añadir ruta en routing
- [ ] Crear template HTML
- [ ] Añadir estilos SCSS
- [ ] Probar en navegador
- [ ] Verificar autenticación si es necesario
- [ ] Comprobar responsividad

---

¡Happy coding! 🎉
